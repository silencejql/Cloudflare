---
title: Visual Studio Code配置记录
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-07-28 15:39:55
description:
categories:
tags:
top:
password:
---
<center></center>
前面啥也没有
<!--more-->

## 插件

已安装插件：
>Bracket Pair Colorizer \
Chinese (Simplified) Language \
compareit \
Dracula Official \
Git History \
GitLens \
Markdownlint \
Markdown All in One \
open in browser \
Python \
C# \
Vetur

## Python安装第三方库

进入Python安装路径下的Scripts，执行 .\pip install requests  
如果在安装时报错：
UnicodeDecodeError: 'ascii' codec can't decode byte 0xd7 in position 9: ordinal not in range(128)
修改位于Python的安装路径下的Lib\mimetypes.py文件,在import下添加如下几行代码：

```python
if sys.getdefaultencoding() != 'gbk':
    reload(sys)
sys.setdefaultencoding('gbk')
```

## 编写C#

### 创建控制台程序

dotnet -h 查看命令
dotnet new --help 查看帮助
定位文件夹后执行：
`dotnet new console`

### 程序运行

dotnet run 或 F5
