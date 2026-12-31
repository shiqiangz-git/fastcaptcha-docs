# Turnstile

## 请求信息

| 项目 | 值 |
|------|-----|
| 请求地址 | `https://api.fastcaptcha.net/v1/solve` |
| 请求方式 | `POST` |
| Content-Type | `application/json` |

## 请求头

```http
POST /v1/solve HTTP/1.1
Host: api.fastcaptcha.net
Content-Type: application/json
```

## 请求示例

```json
{
  "clientKey": "pk_your_api_key",
  "developerKey": "sk_your_developer_key",  // 可选
  "task": {
    "type": "Turnstile",
    "websiteURL": "https://example.com",
    "websiteKey": "0x4AAAAAAAxxxx",
    "metadata": {               // 可选
      "action": "login",        // 可选
      "cdata": "example"        // 可选
    }
  }
}
```

## Task 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | ✅ | 固定值 `Turnstile` |
| websiteURL | string | ✅ | 验证码所在的完整页面 URL |
| websiteKey | string | ✅ | 页面上的 siteKey 值 |
| metadata.action | string | ❌ | 页面 action 值 |
| metadata.cdata | string | ❌ | 页面 cdata 值 |

顶层字段：

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| clientKey | string | ✅ | 你的 API Key（`pk_xxx`） |
| developerKey | string | ❌ | 开发者 Key，用于分成结算 |
| task | object | ✅ | 任务对象 |

## 响应 solution

```json
{
  "errorId": 0,
  "status": "ready",
  "solution": {
    "token": "0.example_turnstile_token..."
  },
  "cost": "10.00",
  "ip": "1.2.3.4"
}
```

## 单价

**0.01 元/次**
