---
title: BBK软件设置密码方法
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2020-05-09 10:15:29
description:
categories:
tags:
- BBK
top:
password:
---
<center></center>
BBK软件设置密码方法
<!--more-->

## 步骤一

在Bin文件夹中找到LoginLock.Lock文件，将其复制到C盘根目录下
若无此文件可新建文本文档后另存为此名称，内容为

```bash
SuperAccount = "BBKTSTSYS";
SuperPassword = "ZMY20140527";
```

均为英文字符

## 步骤二

编辑方式打开设备程序使用的always文件(桌面快捷方式对应文件)
1、双击打开组合列表中Always下的InitForm组合
2、双击打开Menu，点击HELP进入菜单编辑界面
3、选择需要设置密码的菜单项及子项后，选择右侧***需要权限*** 推荐选择9,权限0为不需要权限，不同应权限可设置相应密码
0~9为权限等级，高等级可访问低等级权限，比如权限9可访问所有内容
4、更改完成后依次点击保存后退出

## 步骤三

### 设置权限密码

#### 方式一

BBK\Bin\Login.dat文件中保存所有设置的账号密码, 内容如下
若不存在或内容为空，可按如下内容填写或通过方式二图形界面添加密码

```bash
<?xml version="1.0" standalone="yes"?>
<System>
  <Accounts>
    <Account>admin</Account>
    <Password>123</Password>
    <Level>9</Level>
  </Accounts>
  <Accounts>
    <Account>user</Account>
    <Password>123</Password>
    <Level>1</Level>
  </Accounts>
  <Accounts>
    <Account>repair</Account>
    <Password>123</Password>
    <Level>3</Level>
  </Accounts>
</System>
```

#### 方式二

双击打开always程序，点击左上角登录弹出如下界面

![1](/images/2020%2F05%2FBBK%E8%BD%AF%E4%BB%B6%E8%AE%BE%E7%BD%AE%E5%AF%86%E7%A0%81%E6%96%B9%E6%B3%95%2FLogin.png)

输入管理员账号后点击***设置***进行账户管理
SuperAccount = "BBKTSTSYS"
SuperPassword = "ZMY20140527"

![2](/images/2020%2F05%2FBBK%E8%BD%AF%E4%BB%B6%E8%AE%BE%E7%BD%AE%E5%AF%86%E7%A0%81%E6%96%B9%E6%B3%95%2FAccount.png)

设置完成后便可登录相应等级账户
