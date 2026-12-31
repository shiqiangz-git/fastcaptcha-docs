# PopularCaptcha

::: warning 暂停服务
PopularCaptcha 目前暂停服务，请暂时勿使用此类型。恢复时间待定，如有需求请联系 Telegram [@fastcaptc](https://t.me/fastcaptc)。
:::

```json
{
  "clientKey": "pk_your_api_key",
  "developerKey": "sk_your_developer_key",  // 可选
  "task": {
    "type": "PopularCaptcha",
    "websiteURL": "https://example.com",
    "websiteKey": "h-site-key-xxx",
    "enterprisePayload": {   // 可选
      "rqdata": "..."        // 可选
    }
  }
}
```

## Task 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | ✅ | 固定值 `PopularCaptcha` |
| websiteURL | string | ✅ | 验证码所在的完整页面 URL |
| websiteKey | string | ✅ | 页面上的 siteKey（HSiteKey）值 |
| enterprisePayload.rqdata | string | ❌ | Enterprise rqdata 值 |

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
    "token": "P0_eyJ0eXAiOiJKV1..."
  },
  "cost": "35.00",
  "ip": "1.2.3.4"
}
```

## 单价

**0.035 元/次**
