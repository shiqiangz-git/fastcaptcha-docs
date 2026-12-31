# API 总览

## 接口列表

| 接口 | 方法 | 状态 | 说明 |
|------|------|------|------|
| [创建任务](/api/create-task) | POST `/v1/solve` | ✅ 可用 | 提交验证码任务并获取结果 |

## 验证码类型

| 类型 | 状态 | 单价 | 文档 |
|------|------|------|------|
| [RecaptchaV2](/api/recaptcha-v2) | ✅ 可用 | 0.007 元/次 | Google reCAPTCHA v2 |
| [RecaptchaV3](/api/recaptcha-v3) | ✅ 可用 | 0.02 元/次 | Google reCAPTCHA v3 |
| [Turnstile](/api/turnstile) | ✅ 可用 | 0.01 元/次 | Cloudflare Turnstile |
| [NCAuth](/api/ncauth) | ✅ 可用 | 0.01 元/次 | NCAuth 验证码 |
| [PopularCaptcha](/api/popular-captcha) | 🔴 暂停服务 | 0.035 元/次 | 通用图形验证码 |

## 接口地址

```
https://api.fastcaptcha.net/v1/solve
```

## 认证方式

所有请求需在请求体中携带 `clientKey` 字段：

```json
{
  "clientKey": "pk_your_api_key",
  "task": { ... }
}
```

在控制台 [个人设置](https://fastcaptcha.net/dashboard) 页面获取你的 API Key。

## 请求限制

- 单次请求超时：120 秒
- 支持高并发，无并发数量限制
- 余额不足时返回 HTTP 402
