---
title: BBK启用CAN通讯超时时间配置
comments: true
copyright: true
date: 2023-01-30 13:48:26
description:
categories:
tags:
- BBK
top:
---
<center></center>
像ABS测试默认通讯超时时间为100ms配置中的Time并未使用,可在代码中启用也可在Always中启用
<!--more-->

## 启用超时配置

1. 找到Always文件中CAN通讯对象, ABS可在初始化通讯中看到
2. 执行EnableUserTimeout方法

![启用超时配置](/images/2023%2F01%2FBBK%E5%90%AF%E7%94%A8CAN%E9%80%9A%E8%AE%AF%E8%B6%85%E6%97%B6%E6%97%B6%E9%97%B4%E9%85%8D%E7%BD%AE%2FEnableUserTimeout.png)
