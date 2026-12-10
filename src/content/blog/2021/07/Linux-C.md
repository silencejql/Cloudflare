---
title: Linux C
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2021-07-17 14:23:31
description: 
categories: 
tags:
  - C
  - C++
  - Linux
top: 
password:
---
<center></center>
linux编译、调试c、c++
<!--more-->

## 安装g++/gcc

## 创建cpp文件

## 编译cpp文件生成可执行文件

`g++ *.cpp -o outfile`

编译*.cpp文件生成可执行文件outfile

### 拓展

1、没有任何选项：gcc  helloworld.c
结果会在与helloworld.c相同的目录下产生一个a.out的可执行文件。
2、-o选项，指定输出文件名：gcc -o helloworld helloworld.c
-o意思是Output即需要指定输出的可执行文件的名称。这里的名称为helloworld。
3、-c选项，只编译，不汇编连接：gcc -c helloworld.c
 -c意思就是Compile，产生一个叫helloworld.o的目标文件
4、-S选项，产生汇编源文件：gcc -s helloworld.c
-S意思就是assemble，产生一个叫helloworld.s的汇编源文件
5、-E选项，预处理C源文件：gcc -E helloworld.c
-E意思就是prEprocess。输出不是送到一个文件而是标准输出。当然可以对它进行重定向：
gcc -E helloworld.c > helloworld.txt
二、优化选项
7、-O选项，基本优化：gcc -O helloworld.c
-O意思就是Optimize，产生一个经过优化的叫作a.out的可执行文件。也可以同时使用-o选项，以指定输出文件名。如：
gcc -O -o test helloworld.c
即会产生一个叫test的经过优化的可执行文件。
8、-O2选项，最大优化：gcc -O2 helloworld.c
产生一个经过最大优化的叫作a.out的可执行文件。
三、调试选项
9、-g选项，产生供gdb调试用的可执行文件：gcc -g helloworld.c
产生一个叫作a.out的可执行文件，大小明显比只用-o选项编译汇编连接后的文件大。
10、-pg选项，产生供gprof剖析用的可执行文件：gcc -pg helloworld.c
产生一个叫作a.out的执行文件，大小明显比用-g选项后产生的文件还大。

## 执行

`./outfile`

## 调试

1.编译：gcc -o xxx xxx.c
2.生成可调试文件：gcc -o xxx -g xxx.c
3.调试程序：gdb xxx
4.执行程序：
start 从程序第一步开始执行
run 直接运行程序到结束或者断点处
5.设置断点：break line(行数）或函数名或者条件表达式
break 6 在第6行设置断点
break Swap 在Swap函数入口设置断点
break 6 if i == 10 在第6行设置断点，要求i == 10
6.删除断点：
clear 删除所有断点
clear 行号 : 删除这行的断点
clear 函数名 : 删除该函数的断点
7.info 查看断点
8.c 继续执行到下一个断点
9.print +变量 打印变量值
10.n 下一步
11.q 退出调试

## gcc与g++

gcc 和 g++ 的区别无非就是调用的编译器不同, 并且传递给链接器的参数不同.

g++ 会把 .c 文件当做是 C++ 语言 (在 .c 文件前后分别加上 -xc++ 和 -xnone, 强行变成 C++), 从而调用 cc1plus 进行编译.

g++ 遇到 .cpp 文件也会当做是 C++, 调用 cc1plus 进行编译.

g++ 还会默认告诉链接器, 让它链接上 C++ 标准库.

gcc 会把 .c 文件当做是 C 语言. 从而调用 cc1 进行编译.

gcc 遇到 .cpp 文件, 会处理成 C++ 语言. 调用 cc1plus 进行编译.

gcc 默认不会链接上 C++ 标准库.
