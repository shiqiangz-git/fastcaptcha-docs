# 快速开始

## 1. 注册账号

前往 [fastcaptcha.net](https://fastcaptcha.net) 注册账号并充值。

## 2. 获取 API Key

登录后进入控制台，复制你的 **ClientKey**（格式：`pk_xxxxxxxx`）。

## 3. 发送请求

向以下地址发送 POST 请求：

```
POST https://api.fastcaptcha.net/v1/solve
```

### 请求示例（RecaptchaV2）

```json
{
  "clientKey": "pk_your_api_key",
  "task": {
    "type": "RecaptchaV2",
    "websiteURL": "https://example.com",
    "websiteKey": "6Le-wvkSAAAAAPBMRTvw0Q4Muexq9bi0DJwx_mJ-"
  }
}
```

### 成功响应

```json
{
  "errorId": 0,
  "status": "ready",
  "solution": {
    "gRecaptchaResponse": "03AGdBq25..."
  },
  "taskId": "abc123",
  "cost": "7.00"
}
```

## 4. Python 示例

```python
import requests

API_KEY = "pk_your_api_key"

resp = requests.post("https://api.fastcaptcha.net/v1/solve", json={
    "clientKey": API_KEY,
    "task": {
        "type": "RecaptchaV2",
        "websiteURL": "https://example.com",
        "websiteKey": "6Le-wvkSAAAAAPBMRTvw0Q4Muexq9bi0DJwx_mJ-"
    }
})

data = resp.json()
if data["errorId"] == 0:
    token = data["solution"]["gRecaptchaResponse"]
    print("Token:", token[:30], "...")
```
