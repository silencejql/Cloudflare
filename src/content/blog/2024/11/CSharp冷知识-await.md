---
title: CSharp冷知识-await
comments: true
copyright: true
date: 2024-11-20 11:46:24
description:
categories: CSharp
tags:
- CSharp
top:
---

await 可以作用于任何提供GetAwaiter方法的类
<!--more-->

## await

```CSharp
//常用
await FuncAsync();

async Task FuncAsync()
{
    await Task.Delay(1000);
}

//自定义
var myDelay = new MyDelay(2);
await myDelay;

class MyDelay
{
    int second;
    public MyDelay(int second)
    {
        this.second = second;
    }
    public TaskAwaiter GetAwaiter()
    {
        return Task.Delay(TimeSpan.FromSeconds(second)).GetAwaiter();
    }
}

//进阶
var myDelay = new MyDelay(2);
await myDelay;

class MyDelay
{
    public int second;
    public MyDelay(int second)
    {
        this.second = second;
    }
}
static class MyExtensions()
{
    public static TaskAwaiter GetAwaiter(this MyDelay md)
    {
        return Task.Delay(TimeSpan.FromSeconds(md.second)).GetAwaiter();
    }
}
//进进阶
await TimeSpan.FromSeconds(2);

static class MyExtensions()
{
    public static TaskAwaiter GetAwaiter(this MyDelay md)
    {
        return Task.Delay(TimeSpan.FromSeconds(md.second)).GetAwaiter();
    }
    public static TaskAwaiter GetAwaiter(this TimeSpan ts)
        =>Task.Delay(ts).GetAwaiter();
}
//进进进阶
await 2;

static class MyExtensions()
{
    public static TaskAwaiter GetAwaiter(this MyDelay md)
    {
        return Task.Delay(TimeSpan.FromSeconds(md.second)).GetAwaiter();
    }
    public static TaskAwaiter GetAwaiter(this TimeSpan ts)
        =>Task.Delay(ts).GetAwaiter();
    public static TaskAwaiter GetAwaiter(this int second)
        =>Task.Delay(TimeSpan.FromSeconds(second)).GetAwaiter();
}
```
