---
title: AlgorithmLearning-二分查找
comments: true
copyright: true
date: 2024-05-28 15:18:50
description: 
categories:
  - 算法
  - CSharp
tags:
  - 算法
  - CSharp
top:
---

二分查找法
<!--more-->

## 示例

```csharp
//返回一组数中某个数的索引
int BinarySearch(List<int> list, int target)
{
    int low = 0;
    int high = list.Count - 1;
    while (low <= high)
    {
        int mid = (low + high) / 2;
        int tmp = list[mid];
        if(tmp == target)
            return mid;
        if(tmp > target)
            high = mid - 1;
        else
            low = mid + 1;
    }
    return -1;
}

int pos = BinarySearch(new List<int>{1, 3, 5, 7, 9}, 3);//1
```
