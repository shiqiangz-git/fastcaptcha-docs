# 开发者分成

FastCaptcha 提供开发者分成机制，允许开发者通过推广 API 使用获得收益。

## 分成说明

当用户在请求中携带你的 `developerKey` 时，平台会按照以下规则计算分成：

- **全局默认分成比例：15%**
- 平台可为特定开发者设置自定义分成比例
- 分成实时计入你的开发者余额，可在控制台查看

## 获取 Developer Key

登录控制台后，在个人设置页面可查看你的 **Developer Key**（格式：`sk_xxxxxxxx`）。

## 使用方式

用户发起请求时，在请求体中传入 `developerKey` 字段：

```json
{
  "clientKey": "pk_user_api_key",
  "developerKey": "sk_your_developer_key",
  "task": {
    "type": "RecaptchaV2",
    "websiteURL": "https://example.com",
    "websiteKey": "6Le-wvkSAAAAAPBMRTvw0Q4Muexq9bi0DJwx_mJ-"
  }
}
```

## 分成计算规则

| 场景 | 开发者分成 | 邀请人分成 |
|------|-----------|-----------|
| 只有 developerKey | 15%（或自定义比例） | — |
| 只有邀请关系 | — | 15%（或自定义比例） |
| 两者都有 | 7.5% | 7.5% |

::: info 说明
当一笔请求同时触发开发者分成和邀请人分成时，两者各自减半，合计仍为 15%，不会超出平台预算。
:::

## 提现

开发者余额可在控制台发起转入，转入后可用于消费或提现。

## 联系我们

如需申请自定义分成比例或了解合作详情，请联系：

- Telegram：[@fastcaptc](https://t.me/fastcaptc)
- QQ 群：1128843462
- 邮箱：fastcaptchaserver@gmail.com
