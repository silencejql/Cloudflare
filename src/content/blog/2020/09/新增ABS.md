---
title: 新增ABS
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-09-16 14:01:34
description:
categories:
tags:
- BBK
top:
password:
---
<center></center>
前面啥也没有
<!--more-->

## 准备文件

>1、RBABS_xxx.dll 其中包含ABS通讯指令

## 软件更改

0、备份程序
1、替换BBK\Bin文件夹下的 RBABS_xxx.dll 文件
2、新增车型信息
![车型信息](/images/2020%2F09%2F%E6%96%B0%E5%A2%9EABS%2Fcxxx.png)
如图新增该车型相关车型信息，复制其他车型更改即可
3、新增ABS标准
![ABS标准](/images/2020%2F09%2F%E6%96%B0%E5%A2%9EABS%2Fabsbz.png)
上图为DVT中动态ABS标准，制动台更改静态ABS标准
Identity为该ABS的标识
**ABS类型**内容咨询软件工程师
4、新增ZTS
![ZTS](/images/2020%2F09%2F%E6%96%B0%E5%A2%9EABS%2Fztspz.png)
复制其他车型后更改ZTS
更改车型参数
更改动态ABS标准
5、配置串口
![串口配置](/images/2020%2F09%2F%E6%96%B0%E5%A2%9EABS%2Fckpz.png)
复制其他CAN或K线配置，更改KeyName为3中的**ABS类型**
Param1为串口号、Param3为输出LOG的文件名
说明：该步骤若未提前更改，测试中会自动创建并使用默认串口号导致通讯失败，依据其他车型的配置更改串口号等即可。

6、更改Config\ABSValveTestConfig中当前ABS类型文件中的增减压时间等进行优化
