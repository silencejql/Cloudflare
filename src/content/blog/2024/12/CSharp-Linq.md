---
title: CSharp Linq
comments: true
copyright: true
date: 2024-12-29 10:59:51
description:
categories: CSharp
tags:
- CSharp
top:
---
Linqpad8 linq
<!--more-->

##

```CSharp
//1.
var numbers = new List<int>();
numbers.Add (1);

IEnumerable<int> query = numbers.Select (n => n * 10);    // Build query

numbers.Add (2);                    // Sneak in an extra element

query.Dump ("Notice both elements are returned in the result set");

numbers.Add (3);

query.Dump();//10,20,30

//2. 
var numbers = new List<int>() { 1, 2 };

List<int> timesTen = numbers
 .Select (n => n * 10) 
 .ToList();                      // Executes immediately into a List<int>

numbers.Clear();
timesTen.Count.Dump ("Still two elements present");

//3.
int[] numbers = { 1, 2 };

int factor = 10;
IEnumerable<int> query = numbers.Select (n => n * factor);

factor = 20;

query.Dump ("Notice both numbers are multiplied by 20, not 10");
```
