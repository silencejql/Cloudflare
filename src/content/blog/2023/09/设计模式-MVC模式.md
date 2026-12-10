---
title: 设计模式-MVC模式
comments: true
copyright: true
date: 2023-09-06 16:50:50
description:
categories:
- 设计模式
tags:
- CSharp
- 设计模式
top:
---

Model（模型） - 模型代表一个存取数据的对象
View（视图） - 视图代表模型包含的数据的可视化
Controller（控制器） - 控制器作用于模型和视图上。它控制数据流向模型对象，并在数据变化时更新视图。它使视图与模型分离开
<!--more-->

## 示例

```csharp
//我们将创建一个作为模型的 Student 对象。StudentView 是一个把学生详细信息输出到控制台的视图类，StudentController 是负责存储数据到 Student 对象中的控制器类，并相应地更新视图 StudentView。
//Model
public class Student
{
    private string rollNo;
    private string name;
    public string RollNo()
    {
        get{return rollNo;}
        set{this.rollNo = value;}
    }
    public string Name
    {
        get{return name;}
        set{this.name = value;}
    }
}
//View
public class StudentView
{
    public void PrintStudentDetails(string name, string rollNo)
    {
        Console.WriteLine("Student Name: {0}, Roll No: {1}", name, rollNo);
    }
}
//Controller
public class StudentController
{
    private Strudent model;
    private StudentView view;
    public StudentController(Student model, StudentView view)
    {
        this.model = model;
        this.view = view;
    }
    public void SetStudentName(string name)
    {
        model.Name = name;
    }
    public void SetStudentRollNo(string rollNo)
    {
        model.rollNo = rollNo;
    }
    public void GetStudentName()
    {
        return model.Name;
    }
    public void GetStudentRollNo()
    {
        return model.rollNo;
    }
    public void UpdateView()
    {
        view.PrintStudentDetails(model.Name, model.RollNo);
    }
}
//Client
Student model = new Student();
StudentView view = new StudentView();
StudentController controller = new StudengController(model, view);
controller.SetStudentName("Xiaoming");
controller.SetStudentRollNo("10");
controller.UpdateView();

```
