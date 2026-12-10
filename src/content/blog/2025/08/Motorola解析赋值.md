---
title: Motorola解析赋值
comments: true
copyright: true
date: 2025-08-06 16:33:59
description: 
categories:
  - CSharp
tags:
  - CSharp
top:
---
Motorola数据解析及赋值
<!--more-->

## Motorola格式转换

字节顺序: `Byte0, Byte1, … Byte7`
bit位顺序: `bit7, bit6, … bit0`

### **`Motorola LSB`**

![`LSB`](/images/2025%2F08%2FMotorola%E8%A7%A3%E6%9E%90%E8%B5%8B%E5%80%BC%2FLSB.png)

### **`Motorola MSB`**

![`MSB`](/images/2025%2F08%2FMotorola%E8%A7%A3%E6%9E%90%E8%B5%8B%E5%80%BC%2FMSB.png)

```csharp
ulong Motorola_Get(byte[] data, int startbit, int bitlength, bool msb = true)
{
    //处理格式转换
    ulong longData = 0;
    data.ToList().ForEach(b => longData = (longData << 8) + b);
    //计算移位
    int move = msb ? data.Length * 8 - (8 - startbit % 8 - 1 + (startbit / 8) * 8) - bitlength : (data.Length - 1 - (startbit / 8)) * 8 + startbit % 8;
    //计算屏蔽码
    ulong mask = (ulong)Math.Pow(2, bitlength) - 1;
    //
    longData >>= move;
    longData &= mask;
    //
    return longData;
}

void Motorola_Set(byte[] data, double values, int startbit, int bitlength, double factor, double offset, bool msb = true)
{
    //处理格式转换
    ulong dataSet = Convert.ToUInt64((values - offset) / factor);
    ulong longData = 0;
    data.ToList().ForEach(b => longData = (longData << 8) + b);
    //计算移位
    int move = msb ? data.Length * 8 - (8 - startbit % 8 - 1 + (startbit / 8) * 8) - bitlength : (data.Length - 1 - (startbit / 8)) * 8 + startbit % 8;
    //计算屏蔽码
    ulong mask = (ulong)Math.Pow(2, bitlength) - 1;
    longData = longData & ~(mask << move) | ((dataSet & mask) << move);
    for (int i = 0; i < data.Length; i++)
    {
        data[7 - i] = (byte)(longData >> i * 8);
    }
}
```
