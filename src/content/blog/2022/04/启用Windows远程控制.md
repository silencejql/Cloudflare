---
title: 启用Windows远程控制
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2022-04-23 12:49:14
description:
categories:
tags:
top:
password:
---
<center></center>

配置开启远程桌面
<!--more-->

## 开启远程桌面

我的电脑--属性---高级系统设置

按照下图进行勾选

![Setting](/images/2022%2F04%2F%E5%90%AF%E7%94%A8Windows%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%2FSetting.png)

## 允许空密码登录

不做此设置需要在被远程电脑上设置密码后才可进行远程控制

Win+R 输入Gpedit.msc
如下图, 选择"已禁用"后点击确定

![NullKey](/images/2022%2F04%2F%E5%90%AF%E7%94%A8Windows%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%2FNullKey.png)

## CredSSP报错处理

Win+R 输入Gpedit.msc
路径为:计算机配置-管理模板-系统-凭据分配-加密数据库修正

如下图,选择"已启用"后保护级别选择"易受攻击"后点击确定

![CredSSP](/images/2022%2F04%2F%E5%90%AF%E7%94%A8Windows%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%2FCredSSP.jpg)

若找不到相应配置, 如Windows Server系统
解决方法为: 我的电脑-属性-远程设置 **取消勾选**下图中的进允许运行使用网络级别身份验证的远程桌面的计算机链接

![Setting](/images/2022%2F04%2F%E5%90%AF%E7%94%A8Windows%E8%BF%9C%E7%A8%8B%E6%8E%A7%E5%88%B6%2FSetting.png)
