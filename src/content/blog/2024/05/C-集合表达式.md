---
title: C#集合表达式
comments: true
copyright: true
date: 2024-05-21 10:16:56
description:
categories: CSharp
tags:
- CSharp
top:
---

集合表达式是一种简洁的语法, 可用于创建常见的集合值, 在`[]`之间包含元素的序列. C# 12
<!--more-->

```csharp
List<String> list = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

```

## 分布元素

使用`..`在集合表达式中使用内联集合值

```csharp
string[] num1 = ["1", "2", "3", "4", "5"];
string[] num2 = ["6", "7", "8", "9"];
string[] num = [.. num1, .. num2, "0"];
```
