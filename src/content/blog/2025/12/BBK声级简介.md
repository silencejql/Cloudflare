---
title: BBK声级简介
comments: true
copyright: true
date: 2025-12-03 14:37:41
description: 
categories: 
tags:
  - BBK
top:
---
声级计设置及使用简介
<!--more-->

## 国标

国标7258中要求声级标准范围为: A计权 90~115dB, 因此声级计选择A计权,高(70~130dB)

![7258.PNG](/images/2025%2F12%2FBBK%E5%A3%B0%E7%BA%A7%E7%AE%80%E4%BB%8B%2F7258.PNG)
![AC.png](/images/2025%2F12%2FBBK%E5%A3%B0%E7%BA%A7%E7%AE%80%E4%BB%8B%2FAC.PNG)

## 使用

现场声级计通过串口接入PC, 波特率默认为`300 Bd`, 1 位起始位, 8 位数据位, 1 位停止位，无奇偶校验

读取声级数值需通过串口发送十六进制 `B8` 到声级计后返回当前声级数值

![Protocol.png](/images/2025%2F12%2FBBK%E5%A3%B0%E7%BA%A7%E7%AE%80%E4%BB%8B%2FProtocol.PNG)

### 解析

![Recv.png](/images/2025%2F12%2FBBK%E5%A3%B0%E7%BA%A7%E7%AE%80%E4%BB%8B%2FRecv.png)
如接收到`{0x013036332E3700FEFF}` 解析为063.7

由于各种因素会导致串口接收到异常数据从而解析出错, 频繁输出错误日志, 在转换声级数据前可对接收到的数据进行过滤, 如判断数据长度必须大于6, 第5位必须是小数点或者`2E`等
