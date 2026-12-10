---
title: CSharp执行外部exe
comments: true
copyright: true
date: 2023-03-02 13:15:03
description:
categories: CSharp
tags:
- CSharp
top:
---
<center></center>
前面啥也没有
<!--more-->

## 示例

```csharp
public void ExecuteWithOutput(string path, string exeName)//执行外部exe文件；
{
    try
    {
        if (!System.IO.File.Exists(path + exeName + "\\" + exeName + ".exe"))
        {
            xErrorOutException(new Exception("请确认" + exeName + "文件路径配置是否正确"));
            return;
        }
        //Process ps = Process.Start(cmdExe);
        //ps.WaitForExit();
        using (System.Diagnostics.Process cmdProcess = new System.Diagnostics.Process())
        {
            System.Diagnostics.ProcessStartInfo psi = new System.Diagnostics.ProcessStartInfo();
            psi.UseShellExecute = false;
            psi.RedirectStandardInput = true;
            psi.RedirectStandardOutput = true;
            psi.RedirectStandardError = true;
            psi.CreateNoWindow = true;
            psi.FileName = path + exeName + "\\" + exeName + ".exe";
            psi.WorkingDirectory = path + exeName + "\\";
            cmdProcess.StartInfo = psi;
            cmdProcess.Start();
            //string output = cmdProcess.StandardOutput.ReadToEnd();
            cmdProcess.WaitForExit();
            cmdProcess.Dispose();
        }
    }
    catch(Exception ex)
    {
        xErrorOutException(ex);
    }
}
```
