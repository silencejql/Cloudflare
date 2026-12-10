---
title: BBK根据CAN通讯矩阵读取数据示例
comments: true
copyright: true
date: 2025-08-06 16:17:43
description: 
categories:
  - BBK
  - CSharp
tags:
  - BBK
  - CSharp
  - CAN
top: 
password: BBk
---
读取并解析应用报文
<!--more-->

## 示例

![CAN通讯矩阵](/images/2025%2F08%2FBBK%E6%A0%B9%E6%8D%AECAN%E9%80%9A%E8%AE%AF%E7%9F%A9%E9%98%B5%E8%AF%BB%E5%8F%96%E6%95%B0%E6%8D%AE%E7%A4%BA%E4%BE%8B%2FCAN%E9%80%9A%E8%AE%AF%E7%9F%A9%E9%98%B5.png)

```csharp
// 读取电流
public virtual xState ReadFeedbackCurrent(string sPara)
{
    try
    {
        byte[] data = OneFrameRecv(0xB2);
        if (data == null)
            throw new Exception("ReadCurrent Error");
        double current = Motorola_LSB_To(data, 39, 14) * 0.1 - 500;
        myOBD.Log("BMSCurrent :" + current);
        FeedbackCurrentCur.Value = current.ToString("#0.0");
        if (FeedbackCurrentCur.vDouble < FeedbackCurrent.vDouble)
        {
            FeedbackCurrentResult.Value = "Y";
            return xState.xTrue;
        }
        else
        {
            FeedbackCurrentResult.Value = "N";
            return xState.xFalse;
        }
    }
    catch (Exception e)
    {
        xErrorOutException(e, "");
        return xState.xFalse;
    }
}
ulong Motorola_LSB_To(byte[] data, int startbit, int bitlength)
{
    //处理格式转换
    ulong longData = 0;
    for (int i = 0; i < data.Length; i++)
    {
        longData <<= 8;
        longData += data[i];
    }
    //计算移位
    int move = (data.Length - 1 - (startbit / 8)) * 8 + startbit % 8;
    //计算屏蔽码
    ulong mask = (ulong)Math.Pow(2, bitlength) - 1;
    //
    longData >>= move;
    longData &= mask;
    //
    return longData;
}
byte[] OneFrameRecv(int id, int timeout = 200)
{
    if (lastID != id)
    {
        lastID = id;
        myOBD.SetID(0, lastID);
    }
    byte[] data = myOBD.OneFrameRecv(timeout);
    if (data != null)
        return data;
    data = myOBD.OneFrameRecv(timeout);
    if (data != null)
        return data;
    return myOBD.OneFrameRecv(timeout);
}
```

## 其他

```csharp
public class DBC
{
    public int startBit;
    public int dataLength;
    public bool isMSB;
    public bool isSigned;
    public double factor;
    public double offset;
    public double dValue;

    public DBC(List<DBC> dbcList, int startBit, int dataLength, double factor = 1, double offset = 0, bool isMSB = true)
    {
        this.startBit = startBit;
        this.dataLength = dataLength;
        this.factor = factor;
        this.offset = offset;
        this.isMSB = isMSB;
        dValue = 0;
        dbcList.Add(this);
    }

    public object GetValue(byte[] data, bool isSign = false)
    {
        return Motorola_MSB_Get(data, this, isSign);
    }

    public void SetUpdateBytes(byte[] data)
    {
        Motorola_MSB_Set(data, this);
    }

    public static object Motorola_MSB_Get(byte[] data, DBC dbc, bool isSign = false)
    {
        int startbit = dbc.startBit;
        int bitlength = dbc.dataLength;
        double factor = dbc.factor;
        double offset = dbc.offset;
        //处理格式转换
        ulong longData = 0;
        data.ToList().ForEach(b => longData = (longData << 8) + b);
        //计算移位
        int move = data.Length * 8 - (8 - startbit % 8 - 1 + (startbit / 8) * 8) - bitlength;
        //计算屏蔽码
        ulong mask = (ulong)Math.Pow(2, bitlength) - 1;
        //
        longData >>= move;
        longData &= mask;
        if(isSign)
            longData |= ~mask;
        //
        return longData * factor + offset;
    }

    public static void Motorola_MSB_Set(byte[] data, DBC dbc)
    {
        double values = dbc.dValue;
        int startbit = dbc.startBit;
        int bitlength = dbc.dataLength;
        double factor = dbc.factor;
        double offset = dbc.offset;
        //处理格式转换
        long dataSet = Convert.ToInt64((values - offset) / factor);
        long longData = 0;
        data.ToList().ForEach(b => longData = (longData << 8) + b);
        //计算移位
        int move = data.Length * 8 - (8 - startbit % 8 - 1 + (startbit / 8) * 8) - bitlength;
        //计算屏蔽码
        long mask = (long)Math.Pow(2, bitlength) - 1;
        longData = longData & ~(mask << move) | ((dataSet & mask) << move);
        for (int i = 0; i < data.Length; i++)
        {
            data[7 - i] = (byte)(longData >> i * 8);
        }
    }
}
```
