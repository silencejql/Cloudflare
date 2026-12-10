---
title: BBK检测线通讯相关介绍
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-11-17 13:24:25
description:
categories: 工作
tags:
- BBK
top:
password:
---
<center></center>
前面啥也没有
<!--more-->

## TCP

客户端配置
GeneralLib.xDvConfigClient.init(GeneralLib.xRemoterClientConfig)
服务端配置
GeneralLib.GenO.InitRemoterTcpServer()

```xml
<?xml version="1.0" encoding="utf-8" standalone="yes"?>
<Root>
  <xDevice updateRate="50">
    <Item ip="10.18.13.50:10240">
      <__COUNTER_OUT value="None" WriteEnable="false" Reversion="false" />
      <__COUNTER_IN value="None" WriteEnable="false" Reversion="false" />
      <Communication_ZTS value="CarParam_ZTS" WriteEnable="true" Reversion="false" />
      <Communication_VIN value="CarParam_VIN" WriteEnable="true" Reversion="false" />
    </Item>
    <DeviceDescribe>
      <!--用于与具有远程功能的平台程序通讯(@开头为PubObject对象,#开头为组合控制),默认端口10240,ip格式:127.0.0.1:10240-->
    </DeviceDescribe>
    <Alarms>
      <AlarmItem value="None">
        <Alarm Index="0" Name="告警信息格式模板" />
      </AlarmItem>
    </Alarms>
  </xDevice>
</Root>
```

配置完成后，相当于客户端的Communication_VIN与服务端的CarParam_VIN进行了绑定

## UDP

客户端配置
SocketOpraLib.UDPClientOpra.SetDestInfoConfig(ConfigSend)
SocketOpraLib.UDPClientOpra.SendTo("{VIN};{ZTS}")
服务端配置
SocketOpraLib.UDPServerOpra.SetLocalInfoConfig(ConfigRecv)
