---
title: SQLServer权限配置
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2021-10-08 17:19:53
description:
categories:
tags:
- SQLServer
top:
password:
---
<center></center>
前面啥也没有
<!--more-->

## 关键字

GRANT:赋予权限
REVOKE:收回已经授予的权限
DENY:禁掉某个权限

```sql
--赋予Jack用户对表student的SELECT,UPDATE,DELETE权限
​GRANT SELECT,UPDATE,DELETE ON TABLE student TO Jack

--收回Jack SELECT 权限
REVOKE SELECT FROM Jack

--拒绝Jack 的SELECT 权限
DENY SELECT TO Jack

```

```sql
create login test with password='test',default_database=JIAOGUAN  --此登录账户默认拥有数据库JIAOGUAN的权限

use JIAOGUAN
create user test for login test with default_schema=dbo --dbo为DataBaseOwner的简写，每个数据库都有一个dbo用户
exec sp_addrolemember 'db_owner', 'test'   --将test加入 db_owner角色

use JIAOGUAN
deny insert on Student to test --拒绝test用户对Student表执行insert

use JIAOGUAN
deny select on Student(gender,birth) to test --拒绝test用户访问Student表的gender和birth字段


```
