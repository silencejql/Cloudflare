---
title: WebServices创建配置与调用
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2021-07-10 13:44:12
description:
categories:
tags:
- WebService
top:
password:
---
<center></center>

ASP.Net C# 创建WebService接口并发布
<!--more-->

## 启用Windows IIS功能

操作：控制面板-程序和功能-启用或关闭windows功能
安装Internet Information Services及可承载的Web核心

![启用Windows IIS功能](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E5%90%AF%E7%94%A8IIS.jpg)

## Webservice接口创建

新建项目

![新建项目](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%96%B0%E5%BB%BA%E9%A1%B9%E7%9B%AE.jpg)

新建文件

![新建文件](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%96%B0%E5%BB%BA%E6%96%87%E4%BB%B6.jpg)

创建文件后默认HelloWord接口

## Webservice发布

### Webservice接口发布到文件夹

项目右键发布选择发布到文件夹，配置好路径后点击发布即可

## IIS部署到默认网站

### 添加虚拟目录

![添加虚拟目录](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%B7%BB%E5%8A%A0%E8%99%9A%E6%8B%9F%E7%9B%AE%E5%BD%95.jpg)

### 转换为应用程序

![转换为应用程序](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E8%BD%AC%E6%8D%A2%E4%B8%BA%E5%BA%94%E7%94%A8%E7%A8%8B%E5%BA%8F.jpg)

### 添加默认文档

![默认文档](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E9%BB%98%E8%AE%A4%E6%96%87%E6%A1%A3.jpg)

默认文档名为项目中创建Webservice的类名.asmx

![添加默认文档](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%B7%BB%E5%8A%A0%E9%BB%98%E8%AE%A4%E6%96%87%E6%A1%A3.jpg)

## IIS部署自定义网站

右键网站，添加网站
![添加网站](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%B7%BB%E5%8A%A0%E7%BD%91%E7%AB%99.jpg)

### 避坑操作

![启用32位应用程序](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E5%90%AF%E7%94%A832%E4%BD%8D%E5%BA%94%E7%94%A8%E7%A8%8B%E5%BA%8F.jpg)

![浏览目录](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%B5%8F%E8%A7%88%E7%9B%AE%E5%BD%95.jpg)

![启用浏览目录](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E5%90%AF%E7%94%A8%E6%B5%8F%E8%A7%88%E7%9B%AE%E5%BD%95.jpg)

## 接口测试

点击IIS中的浏览*：80(http)或访问http://localhost/别名/默认文档名

![接口测试](/images/2021%2F07%2FWebServices%E5%88%9B%E5%BB%BA%E9%85%8D%E7%BD%AE%E4%B8%8E%E8%B0%83%E7%94%A8%2F%E6%8E%A5%E5%8F%A3%E6%B5%8B%E8%AF%95.jpg)
