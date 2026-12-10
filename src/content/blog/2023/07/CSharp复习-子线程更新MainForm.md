---
title: CSharp复习-子线程更新MainForm
comments: true
copyright: true
date: 2023-07-17 11:44:41
description:
categories: CSharp
tags:
- CSharp
top:
---

## 示例

```csharp

Thread update;
public Form1()
{
    InitializeComponent();
    update = new Thread(UpdateFunc);
}

//子线程更新主界面Label值
void UpdateFunc()
{
    while (true)
    {
        Invoke(()=> label1.Text = DateTime.Now.ToString("HH:mm:ss"));
        Invoke((string x)=> label1.Text = x + DateTime.Now.ToString("HH:mm:ss"),"时间:");
        Thread.Sleep(500);
    }
}

```
