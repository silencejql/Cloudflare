---
title: HUD标定
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2022-05-04 09:22:11
description:
categories:
tags:
- BBK
top:
password:
---
<center></center>
主要包括HUD机器人角度标定方式
<!--more-->

## 标定相机

### 添加标定界面

参考轮眉标定配置:
{% post_link 轮眉软件调试-棋盘格 %}

### 选择标定类型

![标定类型](/images/2022%2F05%2FHUD%E6%A0%87%E5%AE%9A%2F%E9%85%8D%E7%BD%AE%E6%A0%87%E5%AE%9A.PNG)

### 标定

![标定界面](/images/2022%2F05%2FHUD%E6%A0%87%E5%AE%9A%2F%E6%A0%87%E5%AE%9A.PNG)

### 说明

目前HUD测试中只用到了相机内参,所以标定板左上角十字坐标和棋盘格参数务必保持准确.

## 标定相机角度

当前版本机器人无法准确标定相机三个角度的零点, 且无法正确的通过上位机补偿角度.
可以采用上位机辅助机器人确定好角度零点后再进行机器人坐标系标定.

### 准备工作

#### 添加角度识别

![标定类型](/images/2022%2F05%2FHUD%E6%A0%87%E5%AE%9A%2F%E9%85%8D%E7%BD%AE%E8%A7%92%E5%BA%A6%E8%AF%86%E5%88%AB.PNG)

#### 移动机器人

将相机移动至于标靶中心平行的位置

#### 打开相机拍照

![标定类型](/images/2022%2F05%2FHUD%E6%A0%87%E5%AE%9A%2F%E8%B0%83%E6%95%B4%E8%A7%92%E5%BA%A6%E5%89%8D.PNG)

中心十字线为图像中心点,要求图像中心在标靶中心可保证Ry,Rz角度为零

#### 旋转相机角度

调整Ry,Rz使标靶中心位于图像中心

![标定类型](/images/2022%2F05%2FHUD%E6%A0%87%E5%AE%9A%2F%E8%B0%83%E6%95%B4%E8%A7%92%E5%BA%A6%E5%90%8E.PNG)

调整红色ROI区域使四个角点位于四个孔的中心(据版本算法而定),点击识别点(角度)

![标定类型](/images/2022%2F05%2FHUD%E6%A0%87%E5%AE%9A%2F%E8%AF%86%E5%88%AB%E8%A7%92%E5%BA%A6.PNG)

左上角为Rx旋转角, 调节相机Rx使其接近0即可找到三个角度的零点位置

### 机器人标定

保持角度不变的情况下对机器人进行坐标系0点的标定.
