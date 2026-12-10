---
title: ABS参数配置说明
comments: true
copyright: true
date: 2023-01-30 15:41:46
description:
categories:
tags:
- BBK
top:
---
<center></center>
ABS增减压参数配置文件路径在Config\ABSValveTestConfig中, 不同车型会自动生成相应配置文件
<!--more-->

## ABS参数配置说明

增减压时间参数说明如下, 因各现场及车型不同, 参数意义可能不同

```xml
<?xml version="1.0" standalone="yes"?>
<NewDataSet>
  <Table1>
    <!--0:增减压力值采集满设定时间后退出当前增减压步骤;1:增减压力值合格后立即退出当前增减压步骤-->
    <UseJump>0</UseJump>
    <!--脉冲增压次数,用于ESC或ESP-->
    <IncPulseN>5</IncPulseN>
    <!--增压力值采集时间,记录当前时间内的最大值-->
    <IncCollectT>1000</IncCollectT>
    <!--减压力值采集时间,记录当前时间内的最小值-->
    <DecCollectT>1000</DecCollectT>
    <!--左前增压输入时间参数-->
    <A1_IncT1>250</A1_IncT1>
    <!--左前脉冲增压输入时间参数-->
    <A1_IncT2>50</A1_IncT2>
    <!--左前减压输入时间参数-->
    <A1_DecT>250</A1_DecT>
    <!--右前增压输入时间参数-->
    <A2_IncT1>150</A2_IncT1>
    <!--右前脉冲增压输入时间参数-->
    <A2_IncT2>50</A2_IncT2>
    <!--右前减压输入时间参数-->
    <A2_DecT>250</A2_DecT>
    <!--预留-->
    <A3_IncT1>150</A3_IncT1>
    <A3_IncT2>50</A3_IncT2>
    <A3_DecT>250</A3_DecT>
    <A4_IncT1>150</A4_IncT1>
    <A4_IncT2>50</A4_IncT2>
    <A4_DecT>250</A4_DecT>
  </Table1>
</NewDataSet>
```
