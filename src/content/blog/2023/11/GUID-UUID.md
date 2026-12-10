---
title: GUID/UUID
comments: true
copyright: true
date: 2023-11-14 15:23:02
description:
categories:
tags:
- CSharp
top:
---

## 示例

```csharp
string uuid = Guid.NewGuid().ToString();//带-
uuid = Guid.NewGuid().ToString("N");//纯数字
```