---
title: BBK-PostgreSQL添加字段
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2022-01-13 16:57:33
description:
categories:
tags:
- BBK
- PostgreSQL
top:
password:
---
<center></center>
本文以"已打印"字段为例
<!--more-->

## 说明

已打印字段格式可参考已上传字段: 不为空, 默认为'N'

![New](/images/2022%2F01%2FBBK-PostgreSQL%E6%B7%BB%E5%8A%A0%E5%AD%97%E6%AE%B5%2FCreatFieldScript.PNG)

在创建的脚本中更改字段名, 先屏蔽后面两条属性设置(若数据库中无历史数据可忽略),点击执行创建字段

![New](/images/2022%2F01%2FBBK-PostgreSQL%E6%B7%BB%E5%8A%A0%E5%AD%97%E6%AE%B5%2FExecute1.PNG)

由于数据库中存在历史数据, 新创建的字段默认为空, 因此后面设置不能为空会报错, 可先将数据库中的已打印字段赋值后再执行此查询设置属性.

如下图: 在表中创建Update脚本

![New](/images/2022%2F01%2FBBK-PostgreSQL%E6%B7%BB%E5%8A%A0%E5%AD%97%E6%AE%B5%2FCreatUpdateScript.PNG)

将表中的已打印字段设置成'Y',点击执行查询后判断下方结果无报错可退出不需保存

![New](/images/2022%2F01%2FBBK-PostgreSQL%E6%B7%BB%E5%8A%A0%E5%AD%97%E6%AE%B5%2FExecute2.PNG)

再返回到刚才创建的字段查询中进行后续操作即可

![New](/images/2022%2F01%2FBBK-PostgreSQL%E6%B7%BB%E5%8A%A0%E5%AD%97%E6%AE%B5%2FExecute3.PNG)
