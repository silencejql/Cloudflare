---
title: CSharp读写Ini文件
comments: true
copyright: true
date: 2025-03-06 10:16:12
description: 
categories:
  - CSharp
tags:
  - CSharp
  - Ini
top:
---

自用
<!--more-->

## 代码

```csharp
public class IniFile
{
    [System.Runtime.InteropServices.DllImport("kernel32")]
    private static extern long WritePrivateProfileString(byte[] section, byte[] key, byte[] val, string filePath);

    [System.Runtime.InteropServices.DllImport("kernel32")]
    private static extern int GetPrivateProfileString(byte[] section, byte[] key, byte[] def, System.Text.StringBuilder retVal, int size, string filePath);

    [System.Runtime.InteropServices.DllImport("kernel32", EntryPoint = "GetPrivateProfileString")]
    private static extern uint GetPrivateProfileString2(byte[] section, byte[] key, byte[] def, byte[] retVal, int size, string filePath);

    private string sPath = null;

    public IniFile(string path)
    {
        this.sPath = path;
    }

    // section=配置节，key=键名，value=键值
    public void WriteIni(string section, string key, string value)
    {
        WritePrivateProfileString(GetBytes(section), GetBytes(key), GetBytes(value), sPath);
    }

    public void WriteIni(string section, string key, string value, string sPath)
    {
        WritePrivateProfileString(GetBytes(section), GetBytes(key), GetBytes(value), sPath);
    }

    // section=配置节，key=键名
    public string ReadIni(string section, string key, string sPath)
    {
        System.Text.StringBuilder temp = new System.Text.StringBuilder(255);
        GetPrivateProfileString(GetBytes(section), GetBytes(key), GetBytes(""), temp, 255, sPath);
        //return temp.ToString();
        return Encoding.UTF8.GetString(Encoding.Default.GetBytes(temp.ToString()));
    }

    public string ReadIni(string section, string key)
    {
        System.Text.StringBuilder temp = new System.Text.StringBuilder(255);
        GetPrivateProfileString(GetBytes(section), GetBytes(key), GetBytes(""), temp, 255, sPath);
        //return temp.ToString();
        return Encoding.UTF8.GetString(Encoding.Default.GetBytes(temp.ToString()));
    }

    public void GreatIni(string path)
    {
        if (!File.Exists(path))
        {
            FileStream FS = new FileStream(path, FileMode.CreateNew);
            FS.Close();
        }
    }

    private byte[] GetBytes(string str, string encodingName = "utf-8")
    {
        return str == null ? null : Encoding.GetEncoding(encodingName).GetBytes(str);
    }

    public List<string> ReadSections(string iniFilename)
    {
        List<string> result = new List<string>();
        Byte[] buf = new Byte[65536];
        uint len = GetPrivateProfileString2(null, null, null, buf, buf.Length, iniFilename);
        int j = 0;
        for (int i = 0; i < len; i++)
            if (buf[i] == 0)
            {
                result.Add(Encoding.UTF8.GetString(buf, j, i - j));
                j = i + 1;
            }
        return result;
    }

    public List<string> ReadKeys(string SectionName)
    {
        List<string> result = new List<string>();
        Byte[] buf = new Byte[65536];
        uint len = GetPrivateProfileString2(GetBytes(SectionName), null, null, buf, buf.Length, sPath);
        int j = 0;
        for (int i = 0; i < len; i++)
            if (buf[i] == 0)
            {
                result.Add(Encoding.UTF8.GetString(buf, j, i - j));
                j = i + 1;
            }
        return result;
    }

    public Dictionary<string, string> ReadKeyValues(string SectionName)
    {
        Dictionary<string, string> keyValues = new Dictionary<string, string>();
        List<string> keys = ReadKeys(SectionName);
        keys.ForEach((key) =>
        {
            keyValues.Add(key, ReadIni(SectionName, key));
        });
        return keyValues;
    }
}
```
