---
title: BBK检测线联网
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-05-24 09:50:22
description:
categories: 工作
tags:
- BBK
top:
password:
---
<center></center>
检测线联网相关的基本配置说明
<!--more-->

## 设备设置

1、设备及服务器安装好运行环境
2、关闭防火墙
3、分配IP
4、保证工位与服务器相互可以Ping通

## 工位配置

### PostgreSQL配置

打开PostgreSQL菜单：工具-服务器配置-pg_hba.conf
新增如图配置后保存
![Config](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FPostgreconfi.png)

### BBK软件配置

1、确认流程中有初始化联网步骤，一般在Init_InitConst中一般命名为InitNet
![InitNet](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FInitNet.png)

2、确认流程中有上图中的红框中的设备号、线号的步骤
若没有可参考带有初始化联网的程序进行添加
3、打开BBK软件在菜单中配置*线号、设备号、服务器IP*
![BBKConfig](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FBBKConfig.png)

## 服务器软件配置

打开服务软件所在文件夹中Set.mdb数据库进行服务器联网配置

### StationConfig

![StationConfig](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FStationConfig.png)

该表中每一行代表一个工位
**字段说明：**
`DeviceID`：对应工位配置的设备号DeviceID
`Describe`：用于服务器显示的设备描述
`LineID`：对应工位配置的线号LineID
`IPAdsress`：工位IP
`StationNo`：用于服务器显示工位顺序
`StationUpload`：设置当前工位需要上传的表名 **逗号为英文字符**

### 车辆查看配置

![ViewConfig](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FViewConfig.png)

改表为显示测试数据页面的相关配置，根据需求进行相应配置即可

## 四轮与标定或侧滑通讯

### 四轮

四轮程序中创建GeneralLib.xDvConfigClient对象
并在该对象下创建需要共享的对象

![DvClient](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FxDvConfigClient.PNG)

![DvBase](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FxDvBaseClient.PNG)

调用该对象的Init函数，参数选GeneralLib.xRemoterClientConfig；

![Remote](/images/2020%2F05%2FBBK%E6%A3%80%E6%B5%8B%E7%BA%BF%E8%81%94%E7%BD%91%2FRemoteInit.PNG)

初始化后会自动生成创建

需要传值时直接给变量赋值即可

### 标定或侧滑

创建GeneralLib.GenO对象
调用该对象的InitRemoterTcpserver函数即可。

### 配置

打开四轮程序，配置文件中会自动生成相关配置，对对象进行绑定即可；
