---
title: BBK平台软件添加通讯点
comments: true
copyright: true
date: 2023-02-03 09:28:06
description:
categories:
tags:
- BBK
top:
---
<center></center>
Always中添加并使用通讯点, 如ADAS,侧滑等或需要在平台实现动作控制的工位
<!--more-->

## 示例

### 创建对象

![创建Client](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FClient.PNG)

![创建Base](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FBase.PNG)

### 初始化

![初始化](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FInit.png)

### 使用

![输入点](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FIn.png)

![输出点](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FOut.png)

### 状态显示

在菜单中添加状态显示

![显示](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FShow.png)

点击菜单中的 查看-设备状态

![显示](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FShowIO.jpg)

## 说明

### 配置文件

按示例添加完成后打开程序会自动在Config文件夹中生成对应名称的xml文件

![输出点](/images/2023%2F02%2FBBK%E5%B9%B3%E5%8F%B0%E8%BD%AF%E4%BB%B6%E6%B7%BB%E5%8A%A0%E9%80%9A%E8%AE%AF%E7%82%B9%2FConfig.jpg)

value需要手动配置绑定到对应IO点
WriteEnable输出点需配置为true
Reversion用于输入点位取反
AutoReset用于输出点位自动复位,-1为禁用,500为500ms后复位
ShowName为设备状态界面显示分类及名称

### 常用类型说明

1. AdvOpera4.AdvConfigEx : 研华板卡
2. EIPNetOperaLib.EIPABConfig : AB PLC
3. S7NetOperaLib.S7NetConfig : 西门子PLC
4. EtherCATOperaLib.EtherCATConfig : 倍福模块
5. GeneralLib.xRemoterClientConfig : TCP设备间软件对象绑定:{% post_link BBK检测线通讯相关介绍 %}
6. OPCOpraLib.OPCConfigEx : OPC

### 通讯点使用说明

#### 输入点

1. IsTrue
2. IsFalse

#### 输出点

1. SetTrue
2. SetFalse
3. SetTrueFalseTimer脉冲输出, 默认持续500ms, 可输入参数为脉冲时间(int)
