# 创建任务

## 接口地址

```
POST https://api.fastcaptcha.net/v1/solve
```

## 请求参数

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| clientKey | string | 是 | 你的 API Key，格式 `pk_xxxxxxxx` |
| developerKey | string | 否 | 开发者 Key，用于分成结算 |
| task | object | 是 | 任务对象，根据验证码类型不同而不同 |

## 通用响应字段

| 字段 | 类型 | 说明 |
|------|------|------|
| errorId | int | 0 表示成功，非 0 表示失败 |
| errorCode | string | 错误码，成功时为空 |
| errorDescription | string | 错误描述 |
| status | string | `ready` 表示已完成 |
| solution | object | 解题结果，内容因验证码类型而异 |
| taskId | string | 任务 ID |
| cost | string | 本次扣费点数 |

## 错误码列表

| errorCode | 说明 |
|-----------|------|
| ERROR_KEY_DOES_NOT_EXIST | API Key 无效 |
| ERROR_INVALID_PARAMETERS | 请求参数缺失或格式错误 |
| ERROR_API_NOT_FOUND | 不支持该验证码类型 |
| ERROR_API_DISABLED | 该验证码类型已禁用 |
| ERROR_ZERO_BALANCE | 账户余额不足 |
| ERROR_SOLVER_FAILED | 识别失败 |
| ERROR_BACKEND_DISPATCH_FAILED | 后端节点连接失败 |
