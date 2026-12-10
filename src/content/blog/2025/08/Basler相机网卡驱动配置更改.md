---
title: Basler相机网卡驱动配置更改
comments: true
copyright: true
date: 2025-08-11 13:06:25
description: 
categories:
  - BBK
tags:
  - BBK
top:
---
解决程序拍照时软件**网络占比高**或相机拍照时偶发**丢帧**问题
<!--more-->

## 问题确认

打开网卡配置检查相机对应网卡是否为`Basler GigE Vision Adapter`驱动, 若不是则需要更改.
如下图中`PLC`网卡下方显示为`Intel`驱动, `WBH_LF`网卡为`Basler`驱动

![捕获1](/images/2025%2F08%2FBasler%E7%9B%B8%E6%9C%BA%E7%BD%91%E5%8D%A1%E9%A9%B1%E5%8A%A8%E9%85%8D%E7%BD%AE%E6%9B%B4%E6%94%B9%2F%E6%8D%95%E8%8E%B71.png)

## 更改驱动

选择对应网卡进入属性编辑界面: 属性->配置

![捕获2](/images/2025%2F08%2FBasler%E7%9B%B8%E6%9C%BA%E7%BD%91%E5%8D%A1%E9%A9%B1%E5%8A%A8%E9%85%8D%E7%BD%AE%E6%9B%B4%E6%94%B9%2F%E6%8D%95%E8%8E%B72.png)

属性->配置->驱动程序->更新驱动程序->**浏览我的电脑以查找驱动程序**

![捕获3](/images/2025%2F08%2FBasler%E7%9B%B8%E6%9C%BA%E7%BD%91%E5%8D%A1%E9%A9%B1%E5%8A%A8%E9%85%8D%E7%BD%AE%E6%9B%B4%E6%94%B9%2F%E6%8D%95%E8%8E%B73.png)

点击: **让我从计算机上的可用驱动程序列表中选取**

![捕获4](/images/2025%2F08%2FBasler%E7%9B%B8%E6%9C%BA%E7%BD%91%E5%8D%A1%E9%A9%B1%E5%8A%A8%E9%85%8D%E7%BD%AE%E6%9B%B4%E6%94%B9%2F%E6%8D%95%E8%8E%B74.png)

选择: `Basler GigE Vision Adapter` 后点击下一步即可

![捕获5](/images/2025%2F08%2FBasler%E7%9B%B8%E6%9C%BA%E7%BD%91%E5%8D%A1%E9%A9%B1%E5%8A%A8%E9%85%8D%E7%BD%AE%E6%9B%B4%E6%94%B9%2F%E6%8D%95%E8%8E%B75.png)

将所有相机网卡改完后验证问题是否解决
