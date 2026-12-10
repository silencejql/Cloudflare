---
title: AlgorithmLearning-D&C
comments: true
copyright: true
date: 2024-05-28 15:37:16
description:
categories: 算法
tags: 
- 算法
- CSharp
top:
---

Divide and Conquer分治
<!--more-->

## 快速排序

```csharp
static void QuickSort(int[] data, int left, int right)
{
    if(left > right)
        return;
    int i = left;
    int j = right;
    int mark = data[left];
    while (i != j)
    {
        while (data[j] >= mark && i < j)
            j--;
        while (data[i] <= mark && i < j)
            i++;
        if (i < j)
        {
            int temp = data[i];
            data[i] = data[j];
            data[j] = temp;
        }
    }
    data[left] = data[i];
    data[i] = mark;
    QuickSort(data, left, i - 1);
    QuickSort(data, i + 1, right);

}
```
