# 错误码

| 错误码 | HTTP 状态 | 说明 | 处理建议 |
|--------|-----------|------|---------|
| ERROR_KEY_DOES_NOT_EXIST | 401 | API Key 无效或不存在，或账号被封禁 | 检查 clientKey 是否正确 |
| ERROR_INVALID_PARAMETERS | 400 | 请求参数缺失或格式错误 | 检查必填字段是否完整 |
| ERROR_API_NOT_FOUND | 404 | 不支持该验证码类型 | 检查 task.type 拼写 |
| ERROR_API_DISABLED | 403 | 该验证码类型已禁用 | 联系客服 |
| ERROR_ZERO_BALANCE | 402 | 账户余额不足 | 前往控制台充值 |
| ERROR_NO_SLOT_AVAILABLE | 402 | 系统繁忙，暂无可用节点 | 稍后重试 |
| ERROR_SOLVER_FAILED | 500 | 识别失败 | 重试，或检查 siteKey 是否正确 |
| ERROR_BACKEND_DISPATCH_FAILED | 500 | 后端节点连接失败 | 稍后重试 |
| ERROR_UNKNOWN | 402 | 未知错误 | 稍后重试 |

## 错误响应格式

```json
{
  "errorId": 1,
  "errorCode": "ERROR_ZERO_BALANCE",
  "errorDescription": "Account balance is zero or insufficient."
}
```

成功时 `errorId` 为 `0`，失败时为 `1`。
