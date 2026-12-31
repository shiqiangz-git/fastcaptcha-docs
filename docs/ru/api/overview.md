# API Overview

## Endpoint

```
POST https://api.fastcaptcha.net/v1/solve
```

## Captcha Types

| Type | Status | Price | Docs |
|------|--------|-------|------|
| [RecaptchaV2](/en/api/recaptcha-v2) | ✅ Available | $0.001/task | Google reCAPTCHA v2 |
| [RecaptchaV3](/en/api/recaptcha-v3) | ✅ Available | $0.003/task | Google reCAPTCHA v3 |
| [Turnstile](/en/api/turnstile) | ✅ Available | $0.0014/task | Cloudflare Turnstile |
| [PopularCaptcha](/en/api/popular-captcha) | ✅ Available | $0.005/task | General image captcha |

## Authentication

Include `clientKey` in every request body:

```json
{
  "clientKey": "pk_your_api_key",
  "task": { ... }
}
```

Get your API Key from the [Dashboard](https://fastcaptcha.net/dashboard).
