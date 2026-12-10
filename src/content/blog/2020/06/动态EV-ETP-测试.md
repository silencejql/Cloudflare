---
title: 动态EV(ETP)测试
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-06-05 15:31:43
description:
categories: 工作
tags:
- BBK
top:
password:
---
<center>说明</center>
动态EV或ETP工位简单说明
<!--more-->

新版本ETP测试工况分四部分：加速、匀速、滑行、制动
测试内容除了基本电流电压等BMS数据读取还包括各阶段的效率及能量消耗率的计算等

## 程序配置

最新程序增加是否为同轴滚筒的配置：在EvDynamicTestCurve.xml中isCoaxial配置为true表示为同轴滚筒
非同轴滚筒计算时F为左右滚筒的合力

## 计算方法

加速、匀速过程中电能转化为动能，效率计算公式为 **Fvt/UIt**
滑行、制动过程中动能转化为电能，效率计算公式为 **UIt/Fvt**
其中F、v、U、I均为各阶段的平均值

### 能量消耗率

C = E/D 单位为(kW*h)/100km
程序中的计算公式为：整个过程中的平均100*UIt/d

## 说明

由于I为负数时表示放电加速所以计算时简单处理为
I为负：效率 = Fvt/UIt
I为正：效率 = UIt/Fvt
