# Quick Start

## 1. Create an Account

Go to [fastcaptcha.net](https://fastcaptcha.net) to register and top up.

## 2. Get Your API Key

After logging in, copy your **ClientKey** (format: `pk_xxxxxxxx`) from the dashboard.

## 3. Send a Request

```
POST https://api.fastcaptcha.net/v1/solve
```

### Example (RecaptchaV2)

```json
{
  "clientKey": "pk_your_api_key",
  "developerKey": "sk_your_developer_key",  // optional
  "task": {
    "type": "RecaptchaV2",
    "websiteURL": "https://example.com",
    "websiteKey": "6Le-wvkSAAAAAPB94w9tS_TX9is_mIfIn997z9O3",
    "isInvisible": false,                    // optional
    "proxy": "http://user:pass@ip:port"      // optional
  }
}
```

### Success Response

```json
{
  "errorId": 0,
  "status": "ready",
  "solution": {
    "gRecaptchaResponse": "03AGdBq25..."
  },
  "taskId": "abc123",
  "cost": "7.00"
}
```

## 4. Python Example

```python
import requests

resp = requests.post("https://api.fastcaptcha.net/v1/solve", json={
    "clientKey": "pk_your_api_key",
    "task": {
        "type": "RecaptchaV2",
        "websiteURL": "https://example.com",
        "websiteKey": "6Le-wvkSAAAAAPB94w9tS_TX9is_mIfIn997z9O3"
    }
})
data = resp.json()
if data["errorId"] == 0:
    token = data["solution"]["gRecaptchaResponse"]
    print("Token:", token[:30], "...")
```
