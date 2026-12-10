---
title: OBDII参数配置说明
comments: true
copyright: true
date: 2023-01-30 15:20:46
description:
categories:
tags:
- BBK
top:
---
<center></center>
前面啥也没有
<!--more-->

## 参数配置

如下图:

1. KeyName: 通讯标识,不存在时程序自动创建
2. ClassName: BBKCAN驱动标识, 一般使用VCanCmdForBBKDrive
3. Time1: 单帧超时时间, 超过此时间报错Timeout
4. Time2: 收到78等待时间
5. Param1: OBD串口号
6. Param2: 波特率
7. Param3: 当前KeyName通讯生成的log名称(可不填)
8. Param4: 其他配置, 如250表示CAN通讯250K(默认500k); 250,1表示250k扩展帧; 500,1表示500k扩展帧;

![启用超时配置](/images/2023%2F01%2FOBDII%E5%8F%82%E6%95%B0%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E%2FConfig.jpg)
