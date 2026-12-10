---
title: CSharp bit循环移位
comments: true
copyright: true
date: 2023-07-31 15:38:23
description:
categories: CSharp
tags:
- CSharp
top:
---

## 示例

```csharp
/// <summary>
/// 循环移位
/// </summary>
/// <param name="val">输入的数字</param>
/// <param name="iShiftBit">要移几位</param>
/// <param name="isLeft">移位的方向</param>
/// <returns>移位后的数字</returns>
private static uint CycleShift(uint val, int iShiftBit, bool isLeft)
{
    uint temp = 0;
    uint result = 0;
    temp |= val;
    if (isLeft)
    {
        val <<= iShiftBit;
        temp >>= (32 - iShiftBit);
        result = val | temp;
    }
    else
    {
        val >>= iShiftBit;
        temp <<= (32 - iShiftBit);
        result = val | temp;
    }
    return result;
}
```
