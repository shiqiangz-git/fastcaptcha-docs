# 简介

FastCaptcha 是一个工业级验证码识别 API，支持 RecaptchaV2、RecaptchaV3、Cloudflare Turnstile 等主流验证码类型。

## 支持的验证码类型

| 类型 | 说明 | 基础单价 |
|------|------|---------|
| RecaptchaV2 | Google reCAPTCHA v2（图形勾选） | 0.007 元/次 |
| RecaptchaV3 | Google reCAPTCHA v3（无感评分） | 0.02 元/次 |
| Turnstile | Cloudflare Turnstile | 0.007 元/次 |
| PopularCaptcha | 通用图形验证码 | 0.035 元/次 |

## 协议兼容性

FastCaptcha 兼容 **2Captcha** 和 **AntiCaptcha** 协议格式，使用这两种协议的存量代码只需修改 API 地址和 Key，无需改动任何业务逻辑。

## 联系与支持

- Telegram：[@fastcaptc](https://t.me/fastcaptc)
- QQ 群：1128843462
- 邮箱：fastcaptchaserver@gmail.com
