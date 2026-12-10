---
title: CSharp冷知识-特性
comments: true
copyright: true
date: 2024-11-20 14:37:26
description:
categories: CSharp
tags:
- 特性
- CSharp
top:
---

特性的一些特殊用法
<!--more-->

## Conditional

满足特定条件才会执行

```CSharp
#define ABC

using System;

public class Test()
{
    static void Main()
    {
        var test = new Test()
        test.Func1();
        test.Func2();//只有定义了ABC后才会执行
    }
    public void Func1()
    {
        
    }
    //只能用于void函数
    [Conditional("ABC")]
    public void Func2()
    {
        
    }
}
```
