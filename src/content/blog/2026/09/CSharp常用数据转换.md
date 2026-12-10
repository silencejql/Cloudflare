---
title: CSharp常用数据转换
comments: true
copyright: true
date: 2026-09-01 14:06:44
description: 常用数据转换
categories:
  - CSharp
tags:
  - CSharp
top:
---

<!--more-->

## 示例

```csharp
//int转8字节有符号整型
int iValue = 254
int int8 = (sbyte)iValue;

//byte数组传输
byte[] sendBytes = new byte[]{0x01, 0x02, 0x03};
string base64String = Convert.ToBase64String(sendBytes);

byte[] recvBytes = Convert.FromBase64String(base64String);

//

```
