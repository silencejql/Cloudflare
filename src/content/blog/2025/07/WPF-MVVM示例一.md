---
title: WPF MVVM示例一
comments: true
copyright: true
date: 2025-07-26 20:22:34
description: 
categories:
  - CSharp
  - WPF
tags:
  - CSharp
  - WPF
top:
---
深入浅出`WPF`示例, 理解Binding实现
<!--more-->

## 示例

功能: 实现按钮计算更新`TextBox`数据

![Cal](/images/2025%2F07%2FWPF-MVVM%E7%A4%BA%E4%BE%8B%E4%B8%80%2F20250726202642.png)

### 数据属性`NotificationObject`

当属性被赋值时调用`RaisePropertyChanged`触发`PropertyChanged`

```csharp
public class NotificationObject : INotifyPropertyChanged
{
    public event PropertyChangedEventHandler PropertyChanged;

    public void RaisePropertyChanged(string propertyName)
    {
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
    }
}
```

### 命令属性`DelegateCommand`

`View`中按钮按下等触发命令后执行`Execute`

```csharp
public class DelegateCommand : ICommand
{
    public event EventHandler CanExecuteChanged;

    public bool CanExecute(object parameter)
    {
        if(CanExcuteFunc == null)
            return true;
        return CanExcuteFunc(parameter);
    }

    public void Execute(object parameter)
    {
        if (ExecuteAction == null)
            return;
        ExecuteAction(parameter);
    }

    public Action<object> ExecuteAction { get; set; }

    public Func<object, bool> CanExcuteFunc { get; set; }
}
```

### `MainWindowViewModel`

示例中`Cal``Button`按下后触发执行`CanExecute`若返回`true`则执行`Execute`, 在构造中添加`ExecuteAction`执行方法

```csharp
public class MainWindowViewModel : NotificationObject
{
	private double num1;

	public double Num1
	{
		get { return num1; }
		set
		{
			num1 = value;
			RaisePropertyChanged(nameof(Num1));
		}
    }

    private double num2;

    public double Num2
    {
        get { return num2++; }
        set
        {
            num2 = value;
            RaisePropertyChanged(nameof(Num2));
        }
    }

    private double num3;

    public double Num3
    {
        get { return num3; }
        set
        {
            num3 = value;
            RaisePropertyChanged(nameof(Num3));
        }
    }

    public DelegateCommand AddCommand { get; set; }

    void Add(object param)
    {
        Num3 = Num1 + Num2;
    }
    public MainWindowViewModel()
    {
        AddCommand = new DelegateCommand
        {
            ExecuteAction = Add
        };
    }
}
```

### 数据层`DataContext`

`DataContext = new MainWindowViewModel();`

指定`Banding`上下文即业务逻辑

如上述示例 `Banding`绑定的是`MainWindowViewModel`类里的属性名

#### `DataContext`设置方法

##### 1. 初始化时添加

```csharp
public MainWindow()
{
    InitializeComponent();
    this.DataContext = new MainWindowViewModel();
}
```

##### 2. `xaml`中`d:DataContext`指定

```xaml
xmlns:viewmodel="clr-namespace:LearnWpf.ViewModel" 
d:DataContext="{d:DesignInstance Type=viewmodel:MainWindowViewModel}"
```

##### 3. `xaml`中添加

```xml
<Window.DataContext>
    <viewmodel:MainWindowViewModel/>
</Window.DataContext>
```

#### `Banding DataContext`说明

```xml
<!-- 注意此时我已经在初始化代码中设置DataContext 为 ClassA，DataContext = new ClassA -->
<Window x:Name="MyWindow">
	<!-- DataContext 没有被指定,所以继承自父类 的 DataContext,也就是 ClassA -->
	<StackPanel>
		<!-- DataContext 继承自父类,也就是 ClassA, 所以这里会显示 ClassA.Name -->
		<Label Content="{Binding Name}"/>
		<!-- DataContext 仍然是ClassA, 但是我们通过binding设置为ClassA.ClassB-->
		<StackPanel DataContext="{Binding ClassB}">
			<!-- DataContext 继承自父类，也就是ClassB，所以这里会显示 ClassB.Name -->
			<Label Content="{Binding Name}"/>
			<!-- DataContext i仍然是 ClassB, 但是我们binding 到了Window's DataContext.Name, 也就是 ClassA.Name -->
			<Label Content="{Binding ElementName=MyWindow, Path=DataContext.Name}"/>
		</StackPanel>
		<!-- We've left the StackPanel with its DataContext bound to ClassB, so this Label's DataContext is ClassA (inherited from parent StackPanel), and we are binding to ClassA.ClassB.Name -->
		<Label Content="{Binding ClassB.Name}"/>
	</StackPanel>
</Window>
```
