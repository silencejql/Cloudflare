---
title: BBKTimeLock
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-05-11 16:04:37
description:
categories:
tags:
- BBK
top:
password: BBk
---
<center>2Bk</center>

<!--more-->

## 基本使用说明

将**WindowsServiceBBK.exe**和**WSClient.exe**软件放在BBK\Bin文件夹中(任意文件夹均可)，运行WSClient.exe安装服务
默认时限为60~90天(随机)，运行**regedit**打开注册表全字匹配搜索BBK项进行相关配置更改
LT为天数，PS为进程，各进程间用英文标点隔开如：NCA;FrontPanel

## 具体说明

### 说明

当前版本采用服务的形式后台监控系统时间，超出设定时间范围后自动关闭BBK软件。
目前没办法保证服务被删除后的监控功能，可以在BBK软件中增加服务依赖，考虑到需要更改BBK软件，驳回。
最新版本开放配置限制进程的名字，可在注册表中更改PS值
示例：notepsd;explorer为记事本和windows资源管理器，各进程名称之间英文分号隔开

### 准备

链接：<https://pan.baidu.com/s/1YSC_f2nf7050cwu68Xx3dA>
提取码：pnje

WindowsServiceBBK.exe
WSClient.exe

### 安装服务

将上述两个文件拷贝在Bin文件夹下，运行WinServiceClient程序后点击安装
服务会自动安装启动
![WinServiceClient](/images/2020%2F05%2FBBKTimeLock%2FWSClient.png)

### 更改使用时间

更新WindowsServiceBBK软件或设置注册表LD或用解锁软件重新写入注册表

### 软件解锁

WUlock.exe
直接点击默认更新63天
键盘输入大写 E 显示可输入天数的输入框(后续更改为直接显示)
![WULock](/images/2020%2F05%2FBBKTimeLock%2FWULock1.png)

该软件只能执行一次，再次打开会提示软件过期，同样键盘输入大写 E 可显示更新对话框
更新方式：随机给出六位数及当前时间(h)，随机数 * 时间 后取后六位输入即可返回前面对话框，更改天数后执行即可

![WULock](/images/2020%2F05%2FBBKTimeLock%2FWULock2.png)

### 卸载服务

若不需要软件锁可直接卸载服务
打开WinServiceClient程序，键盘输入大写U会显示卸载按钮，点击卸载即可

## 注册表参数说明

服务参数均在注册表BBK目录下
>LD：LimitDays 默认60~90天
IT：InstallTime 安装日期
LT：LastTime 自动刷新注册表时间
LUV：LastUnlockVersion 上次解锁软件版本
PS：Porcesses 进程
