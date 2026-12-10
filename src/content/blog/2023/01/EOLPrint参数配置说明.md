---
title: EOLPrint参数配置说明
comments: true
copyright: true
date: 2023-01-30 15:57:54
description:
categories:
tags:
- BBK
top:
---
<center></center>
EOLPrint一般用于检测线打印工位
<!--more-->

## EOLPrint

该打印软件以EOLPrint\Report文件夹下的Excel为模板, 编辑中绑定单元格对应数据库字段

### 主界面

![打印主界面](/images/2023%2F01%2FEOLPrint%E5%8F%82%E6%95%B0%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E%2FPrint.jpg)

### 参数

用于编辑链接字符串

自动打印时需检查链接字符串的配置是否满足需求, 如下图只会打印"报告打印"字段为N且"全部合格"字段为Y的数据

![编辑](/images/2023%2F01%2FEOLPrint%E5%8F%82%E6%95%B0%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E%2FParamConfig.jpg)

### 编辑

用于绑定数据库中字段, 如需更改模板字体或格式, 需要直接更改Report文件夹中excel模板文件

### 管理模板

用于添加重载模板
<font color="#FF0000"> 请勿随便点击"删除选中模板" </font>  

点击 打开Excel文件 选中Report文件中的模板来更新或添加

![编辑](/images/2023%2F01%2FEOLPrint%E5%8F%82%E6%95%B0%E9%85%8D%E7%BD%AE%E8%AF%B4%E6%98%8E%2FTemp.jpg)
