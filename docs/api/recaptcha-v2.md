# RecaptchaV2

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
    "type": "RecaptchaV2",
    "websiteURL": "https://www.google.com/recaptcha/api2/demo",
    "websiteKey": "6Le-wvkSAAAAAPB94w9tS_TX9is_mIfIn997z9O3",
    "isInvisible": false,                    // 可选，默认 false
    "apiDomain": "www.recaptcha.net",        // 可选
    "proxy": "http://user:pass@127.0.0.1:8080",  // 可选
    "anchor": "...",                         // 可选
    "reload": "...",                         // 可选
    "enterprisePayload": { "s": "..." }      // 可选，企业版
  }
}
```

## Task 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | ✅ | 固定值 `RecaptchaV2` |
| websiteURL | string | ✅ | 验证码所在的完整页面 URL |
| websiteKey | string | ✅ | 页面上的 siteKey 值 |
| isInvisible | boolean | ❌ | 是否为隐形验证码，默认 `false` |
| apiDomain | string | ❌ | Google API 域名（如 `www.recaptcha.net`） |
| proxy | string | ❌ | 代理格式：`protocol://user:pass@ip:port` 或 `protocol://ip:port` |
| anchor | string | ❌ | 协议参数 anchor，可提升成功率 |
| reload | string | ❌ | 协议参数 reload，可提升成功率 |
| enterprisePayload.s | string | ❌ | 企业版令牌 s 值 |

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
    "gRecaptchaResponse": "03AGdBq25SxXT-pmSeBXjzScW..."
  },
  "cost": "7.00",
  "ip": "1.2.3.4"
}
```

## 单价

**0.007 元/次**
