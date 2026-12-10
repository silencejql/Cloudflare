---
title: SICK RFID RFU630读写标签
comments: true
copyright: true
date: 2025-07-21 10:56:50
description: 
categories:
  - CSharp
  - BBK
tags:
  - CSharp
  - RFID
  - BBK
top:
---
`SICK RFID RFU630`通电后默认启动`192.168.0.1 2112` `tcp`服务, 客户端可直接发送读写命令正常使用, 若需配置功率等则要安装`SOPAS_Engineering_Tool` 工具进行配置
<!--more-->

## 协议

### 存储结构

![Memory](/images/2025%2F07%2FSICK-RFID-RFU630%E8%AF%BB%E5%86%99%E6%A0%87%E7%AD%BE%2FMemory.png)

### 读写命令

![Read](/images/2025%2F07%2FSICK-RFID-RFU630%E8%AF%BB%E5%86%99%E6%A0%87%E7%AD%BE%2FRead.png)

![Write](/images/2025%2F07%2FSICK-RFID-RFU630%E8%AF%BB%E5%86%99%E6%A0%87%E7%AD%BE%2FWrite.png)

## 示例说明

读写`Bank=0b11=3` 用户存储区域数据

```
<STX>sMN TAreadTagData 0 3 0 9 32<ETX>
0: 从0位开始
9: 读取9word, 9*2=18byte, 9*2*2=36位字符. 即9*2个xx->18字节->36个字符

<STX>sMN TAwriteTagData 0 3 0 1 32 +4 0000<ETX>
1:1word->2个字节xx xx->->4位字符->+4
<STX>sMN TAwriteTagData 0 3 0 2 32 +8 0000<ETX>
2:2word->4字节xx xx xx xx->8位->+8

写入01234567891234567
<STX>sMN TAwriteTagData 0 3 0 9 32 +36 303132333435363738393132333435363700<ETX>
0: 从0位开始写入
9: 写入9word->18byte->36位字符
```

## 代码示例

```csharp
internal class RFID_SICK_RFU630 : xStringEx
{
    private xString Connected = new xString();
    private xString Enable = new xString();
    private xString SendString = new xString();
    private xString RecvString = new xString();
    private static TcpClient tcpClient = new TcpClient();

    private bool EnableLog = false;
    private string LogFile = "RFID_SICK_RFU630";
    private string remoteIP = string.Empty;
    private int remotePort = 2112;
    private int recvTimeout = 500;

    public RFID_SICK_RFU630()
    {
        Connected = TCreate(new xString(), "Connected");
        Enable = TCreate(new xString(), "Enable");
        SendString = TCreate(new xString(), "SendString");
        RecvString = TCreate(new xString(), "RecvString");
    }

    public xState Init(string sPara)
    {
        try
        {
            Dictionary<string, object> PortCif = new Dictionary<string, object>
            {
                { "IPAddr", "127.0.0.1" },
                { "PortNo", 2112 },
                { "RecvTimeout", 1000 },
                { "EnableLog", true },
                { "LogFileName", LogFile }
            };
            XmlFO.Configs.Get("TCPClient", sPara, PortCif);

            remoteIP = Convert.ToString(PortCif["IPAddr"]);
            remotePort = Convert.ToInt32(PortCif["PortNo"]);
            recvTimeout = Convert.ToInt32(PortCif["RecvTimeout"]);
            EnableLog = Convert.ToBoolean(PortCif["EnableLog"]);
            LogFile = Convert.ToString(PortCif["LogFileName"]);

            return xState.xTrue;
        }
        catch (Exception e)
        {
            xErrorOutException(e);
            return xState.xFalse;
        }
    }

    public xState RFIDRecv(string sPara)
    {
        try
        {
            if (!IsOnline())
                Connect();
            string sendData = "\u0002" + XmlFO.StringAnalysis(sPara) + "\u0003";
            string tcpRecvString = TCPSendRecv(sendData);
            if (tcpRecvString.Length < 40)
                return xState.xFalse;
            tcpRecvString = tcpRecvString.Substring(24, 40).Trim();

            int length = tcpRecvString.Length;
            byte[] bytes = new byte[length / 2];
            for (int i = 0; i < length; i += 2)
            {
                bytes[i / 2] = Convert.ToByte(tcpRecvString.Substring(i, 2), 16);
            }
            tcpRecvString = Encoding.ASCII.GetString(bytes).Trim('\0').Trim();
            RecvString.xValue = tcpRecvString;
            Logout("Recv -> VIN: " + tcpRecvString);

            return xState.xTrue;
        }
        catch (Exception ex)
        {
            Logout(ex.ToString());
            return xState.xFalse;
        }
    }

    public xState RFIDWriteVIN(string sPara)
    {
        try
        {
            if (!IsOnline())
                Connect();
            string vin = XmlFO.StringAnalysis(sPara.Trim());
            Logout("写入VIN: " + vin);
            string vinHexString = string.Empty;
            Encoding.ASCII.GetBytes(vin).ToList().ForEach(b => vinHexString += b.ToString("X2"));

            string sendString = "\u0002" + "sMN TAwriteTagData 0 3 0 9 32 +36 " + vinHexString.PadRight(36, '0') + "\u0003";
            string tcpRecvString = TCPSendRecv(sendString);
            RecvString.xValue = tcpRecvString;

            return xState.xTrue;
        }
        catch (Exception ex)
        {
            Logout(ex.ToString());
            return xState.xFalse;
        }
    }

    private string TCPSendRecv(string sendData)
    {
        Logout("Send -> " + sendData);
        tcpClient.Client.Send(Encoding.ASCII.GetBytes(sendData));

        byte[] tcpRecvByts = new byte[1024];
        int recvLength = tcpClient.Client.Receive(tcpRecvByts);
        if (recvLength < 2)
            return "";
        byte[] tmpRecvData = new byte[recvLength];
        Array.Copy(tcpRecvByts, tmpRecvData, recvLength);

        string tcpRecvString = Encoding.ASCII.GetString(tmpRecvData).Trim('\0').Trim();
        Logout("Recv -> " + tcpRecvString);
        return tcpRecvString;
    }

    private void Connect()
    {
        if (tcpClient == null)
            tcpClient = new TcpClient();
        if (tcpClient.Connected)
            return;
        tcpClient.Close();
        tcpClient = new TcpClient();
        tcpClient.Connect(IPAddress.Parse(remoteIP), remotePort);
        tcpClient.Client.ReceiveTimeout = recvTimeout;
    }

    public bool IsOnline()
    {
        if (tcpClient == null)
            return false;
        bool onLine = !((tcpClient.Client.Poll(100, SelectMode.SelectRead) && (tcpClient.Client.Available == 0)) || !tcpClient.Client.Connected);
        if (!onLine)
            tcpClient = null;
        Connected.xValue = onLine.ToString();
        return onLine;
    }

    private void Logout(string msg)
    {
        if(EnableLog)
            OnlyOneStartUp.Log(LogFile, msg);
    }
}
```
