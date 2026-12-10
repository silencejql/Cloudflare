---
title: C# RESTful
comments: true
copyright: true
abstract: 交钱！
message: Enter password to read！
date: 2022-01-08 17:12:00
description:
categories: CSharp
tags:
- CSharp
top:
password:
---
<center></center>
Representational State Transfer
<!--more-->

## 理解

表现层状态转化
如果一个架构符合REST原则，就称它为RESTful架构

REST的名称"表现层状态转化"中, "表现层"指的是"资源"（Resources）的"表现层"。
URI（统一资源标识符）指向资源，每种资源对应一个特定的URI。要获取这个资源，访问它的URI就可以，因此URI就成了每一个资源的地址或独一无二的识别符。

### Representation

把"资源"具体呈现出来的形式，叫做它的"表现层"（Representation）
比如，文本可以用txt格式表现，也可以用HTML格式、XML格式、JSON格式表现

### State Transfer

访问一个网站，就代表了客户端和服务器的一个互动过程。在这个过程中，势必涉及到数据和状态的变化

互联网通信协议HTTP协议，是一个无状态协议。这意味着，所有的状态都保存在服务器端。因此，如果客户端想要操作服务器，必须通过某种手段，让服务器端发生"状态转化"（State Transfer）。而这种转化是建立在表现层之上的，所以就是"表现层状态转化"

客户端用到的手段，只能是HTTP协议。具体来说，就是HTTP协议里面，四个表示操作方式的动词：GET、POST、PUT、DELETE。它们分别对应四种基本操作：GET用来获取资源，POST用来新建资源（也可以用于更新资源），PUT用来更新资源，DELETE用来删除资源

## 实现

```csharp
static class RESTful
{
    public static bool CheckValidationResult(object sender, X509Certificate certificate, X509Chain chain, SslPolicyErrors errors)
    {
        return true;
    }
    public static WebResponse Post(string Url, string data)
    {
        //System.Net.WebException: 基础连接已经关闭: 未能为 SSL/TLS 安全通道建立信任关系
        ServicePointManager.ServerCertificateValidationCallback = new System.Net.Security.RemoteCertificateValidationCallback(CheckValidationResult);
        //System.Net.WebException: 请求被中止: 未能创建 SSL/TLS 安全通道
        ServicePointManager.SecurityProtocol = SecurityProtocolType.Ssl3 |
            SecurityProtocolType.Tls |
            (SecurityProtocolType)0x300 |
            (SecurityProtocolType)0xC00;
        string response;
        HttpWebRequest request = WebRequest.Create(Url) as HttpWebRequest;
        request.Method = "POST";
        byte[] bytes = Encoding.UTF8.GetBytes(data);
        //request.ContentType = "application/x-www-form-urlencoded";
        request.ContentType = "application/json";
        request.ContentLength = bytes.Length;
        //request.Headers.Add("X-Access-Token", httpToken);
        using (Stream responseStream = request.GetRequestStream())
        {
            responseStream.Write(bytes, 0, bytes.Length);
        }
        using (HttpWebResponse webResponse = request.GetResponse() as HttpWebResponse)
        {
            StreamReader streamReader = new StreamReader(webResponse.GetResponseStream(), Encoding.UTF8);
            response = streamReader.ReadToEnd();
        }
        if (request != null)
            request.Abort();
        WebResponse webRes = JsonConvert.DeserializeObject<WebResponse>(response);
        return webRes;
    }
    public static string Get(string Url)
    {
        string response;
        HttpWebRequest request = WebRequest.Create(Url) as HttpWebRequest;
        //request.Proxy = null;
        //request.KeepAlive = false;
        request.Method = "GET";
        request.ContentType = "application/json; charset=UTF-8";
        //request.AutomaticDecompression = DecompressionMethods.GZip;

        using (HttpWebResponse webResponse = request.GetResponse() as HttpWebResponse)
        {
            StreamReader myStreamReader = new StreamReader(webResponse.GetResponseStream(), Encoding.UTF8);
            response = myStreamReader.ReadToEnd();
        }
        if (request != null)
            request.Abort();

        return response;
    }
    public class WebResponse
    {
        public string status;//200
        public string message;
        public string data;
    }
}
```
