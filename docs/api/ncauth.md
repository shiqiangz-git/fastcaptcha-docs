# NCAuth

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
    "type": "NCAuth",
    "cookies": "your_cookies_string",
    "gameCode": "your_game_code"
  }
}
```

## Task 字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| type | string | ✅ | 固定值 `NCAuth` |
| cookies | string | ✅ | 目标页面的 Cookie 字符串 |
| gameCode | string | ✅ | 游戏/业务代码标识 |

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
    "token": "ncauth_token..."
  },
  "cost": "10.00",
  "ip": "1.2.3.4"
}
```

## 单价

**0.01 元/次**
