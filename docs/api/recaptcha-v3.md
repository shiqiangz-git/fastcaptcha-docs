# RecaptchaV3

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
    "type": "RecaptchaV3",
    "websiteURL": "https://example.com",
    "websiteKey": "6LcR_okUAAAAAPYpCZnIWDgoK-ZQiU4mwaIPxumN",
    "pageAction": "login",
    "apiDomain": "www.recaptcha.net",  // 可选
    "proxy": "http://user:pass@ip:port",  // 可选，使用后单价 5折
    "anchor": "...",                      // 可选，提升高分成功率
    "reload": "..."                       // 可选，提升高分成功率
  }
}
```

## Task 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | ✅ | 固定值 `RecaptchaV3` |
| websiteURL | string | ✅ | 验证码所在的完整页面 URL |
| websiteKey | string | ✅ | 页面上的 siteKey 值 |
| pageAction | string | ✅ | 页面 action 值，从 JS 源码中找 `grecaptcha.execute('KEY', {action:'...'})` |
| apiDomain | string | ❌ | Google API 域名 |
| proxy | string | ❌ | 代理地址，**使用后单价 5折（0.01 元/次）** |
| anchor | string | ❌ | 协议参数，显著提升高分成功率 |
| reload | string | ❌ | 协议参数，显著提升高分成功率 |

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
    "gRecaptchaResponse": "03AGdBq26P..."
  },
  "cost": "20.00",
  "ip": "1.2.3.4"
}
```

::: tip anchor 和 reload 参数
对于需要高分的站点，传入 `anchor` 和 `reload` 参数可显著提升成功率。如不确定如何获取，请联系 Telegram [@fastcaptc](https://t.me/fastcaptc) 协助提取。
:::

## 单价

- 不带 proxy：**0.02 元/次**
- 带 proxy：**0.01 元/次**
