---
title: PostgreSQL数据库安装配置
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2021-12-04 15:19:10
description:
categories:
tags:
- PostgreSQL
top:
password:
---
<center></center>
Postgre数据库安装与配置
<!--more-->

## 安装

目前用的数据库版本为: postgresql-9.5.3-1-windows.exe
驱动安装包为: Setup_Npgsql-2.2.3.0-r2-net40.exe
安装包获取: 自己想办法

网盘路径:/BBK_File_Server/汽车测试事业部/17-转存（每月1日定期清理）/Justin/程序安装包

### 数据库安装

安装中需设置数据库密码,检测线密码设置为:123,其他自己看着办

![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FSetupPassword.jpg)

安装最后界面取消勾选后点击完成即可

![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FSetupDone.jpg)

### 驱动安装

双击安装包一切默认即可

## 配置

### 新建数据库

打开安装后的数据库软件:PostgreSQL 9.5 (x86)\pgAdmin III

![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FNewDatabase.jpg)

点击新建数据库,名称填LocalDB,其他默认点击确定

![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FNewDatabase1.jpg)

### 数据库恢复

![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FRestor.jpg)
![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FRestor-SelectFile.jpg)
![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FRestorDone.jpg)
![Setup](/images/2021%2F12%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%E5%AE%89%E8%A3%85%E9%85%8D%E7%BD%AE%2FReturn0.jpg)

## 检测线联网配置

{% post_link BBK检测线联网 PostgreSQL配置 %}
