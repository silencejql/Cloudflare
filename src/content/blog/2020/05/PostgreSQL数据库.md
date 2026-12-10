---
title: PostgreSQL数据库
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-05-27 14:53:36
description:
categories: Postgre
tags:
- BBK
- PostgreSQL
top:
password:
---
<center></center>
BBK设备数据库常用操作说明
<!--more-->

## 新增数据表

创建脚本修改字段和表名
打开数据表所在路径：
![1](/images/2020%2F05%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%2FTablePath.png)

更改图中相应字段表名后点击黑色方框中的执行按钮并确认输出窗口为成功即可
![2](/images/2020%2F05%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%2FCreatTableScript.png)

![3](/images/2020%2F05%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%2FTableScript.png)

## 新增字段

当保存数据时Systemerror.log中存在警告缺少字段是可在数据库中新增缺少的字段
![4](/images/2020%2F05%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%2FMissField.png)

图中Miss Field List:后面就是数据库中缺少的字段名

### 创建脚本新增字段

![5](/images/2020%2F05%2FPostgreSQL%E6%95%B0%E6%8D%AE%E5%BA%93%2FCreatFieldScript.png)

如下所示，新增字段并根据需要更改字段长度即可

```sql
-- Column: "前轮侧滑"

-- ALTER TABLE public."侧滑表" DROP COLUMN "前轮侧滑";

ALTER TABLE public."侧滑表" ADD COLUMN "新增字段1" character varying(10);
ALTER TABLE public."侧滑表" ADD COLUMN "新增字段2" character varying(10);
ALTER TABLE public."侧滑表" ADD COLUMN "新增字段3" character varying(10);
```
