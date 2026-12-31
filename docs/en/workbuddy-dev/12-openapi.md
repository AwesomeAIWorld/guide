---
title: "Open API: Auth, Profile, and Local Assistant"
---

# Open API: Auth, Profile, and Local Assistant

After reading this, you'll be able to complete WorkBuddy's OAuth 2.1 authorization code flow, get and refresh an `access_token`, and call the profile and local assistant endpoints to have the user's PC WorkBuddy run tasks for you.

## The API at a glance

| Category | What it does | Chapter |
| --- | --- | --- |
| Auth | Authorize users and exchange for access credentials | This one |
| Profile | Get the user's nickname and avatar, verify a phone number | This one |
| Local assistant | Check the PC local assistant's status, send messages, read message history | This one |
| Cloud tasks / ACP channel / session artifacts | Create and query cloud tasks, open a real-time channel, fetch plans / task lists / media / summaries | [Next chapter](./13-openapi-cloud) |
| Code redemption | Issue credits with redemption codes or vouchers | [Next chapter](./13-openapi-cloud) |

All endpoints are on `https://www.workbuddy.cn`; business endpoints authenticate with `Authorization: Bearer` plus the `access_token`.

## Prerequisites

Register a developer account on the Open Platform and have a third-party app (such as a hardware app or a Buddy app) with its `clientId` and `clientSecret`. See [Third-party apps](./11-third-party-apps) and [Buddy apps](./09-buddy-app).

## 1. Request user authorization

Send the user to the "third-party app authorization page" in a browser; after they confirm, it redirects to `redirect_uri` with the authorization code in the `code` parameter.

```
GET /openapi/v2/authorize?response_type=code&client_id=CLIENT_ID&redirect_uri=REDIRECT_URI&scope=SCOPE&state=STATE
HOST: https://www.workbuddy.cn
Accept: text/html
```

| Parameter | Required | Description |
| --- | --- | --- |
| `response_type` | Yes | Always `code` |
| `client_id` | Yes | App ID |
| `redirect_uri` | Yes | Must be one of the OAuth callback URLs configured in the hardware app or Buddy app |
| `scope` | No | Space-separated, must be within the app's authorization list; defaults to the full list |
| `state` | Recommended | Random string against CSRF, returned unchanged |
| `prompt` | No | Only `consent` for now: ask the user again even if a valid authorization exists |

Callback example:

```
GET https://example.com/callback?code=auth_c0d3_xyz789&state=a1b2c3_random_xyz
```

The `code` is single-use and valid for 10 minutes; check that `state` matches your request.

## 2. Exchange the code for an access_token

`POST https://www.workbuddy.cn/openapi/v2/token`, `Content-Type: application/x-www-form-urlencoded`, with the `client_secret` authenticating your app.

```
POST /openapi/v2/token HTTP/1.1
Host: www.workbuddy.cn
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=AUTH_CODE_xxx&redirect_uri=https%3A%2F%2Fpartner.example.com%2Fcallback&client_id=cb_abc123&client_secret=YOUR_APP_SECRET
```

| Parameter | Required | Description |
| --- | --- | --- |
| `grant_type` | Yes | Always `authorization_code` |
| `code` | Yes | The authorization code from the previous step |
| `client_id` / `client_secret` | Yes | App ID and secret; never expose `client_secret` in front-end or client code |
| `redirect_uri` | Yes | Must match the authorization request **byte for byte** |

Response:

```
{
  "access_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "scope": "user.profile.readable user.task.readable",
  "open_id": "op_9f8e7d6c5b4a"
}
```

`token_type` is always `Bearer`; `expires_in` is in seconds; `scope` is what was actually granted; `open_id` is the user's open_id.

## 3. Refresh the access_token

Same endpoint with `grant_type=refresh_token`:

```
POST /openapi/v2/token HTTP/1.1
Host: www.workbuddy.cn
Content-Type: application/x-www-form-urlencoded
Accept: application/json

grant_type=refresh_token&refresh_token=wbjt_xxxxxxxxxxxxx&client_id=cb_xxxxxxxxxxxxx&client_secret=xxxxxxxxxxxxx
```

Body: `grant_type` (always `refresh_token`), `refresh_token`, `client_id`, `client_secret`. The response has the same shape as the exchange.

::: warning Note
The "Third-party apps" page says `access_token` lasts 24 hours and `refresh_token` 60 days, while the sample response here has `expires_in` of 3600 seconds. Scheduling refreshes by the `expires_in` actually returned is the safest choice.
:::

## 4. Profile endpoints

**Get the user's profile**: `GET /openapi/v2/user/profile`, requires `user.profile.readable`.

```
GET /openapi/v2/user/profile HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer <access_token>
Accept: application/json
```

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: private, no-store

{
"nickname": "张三",
"avatar": "https://example.com/avatar.png"
}
```

**Verify the user's phone number**: `POST /openapi/v2/user/phoneverification`, requires `user.contact.readable`. It only returns whether it matches, never the real or masked number.

```
POST /openapi/v2/user/phoneverification HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer <access_token>
Content-Type: application/json
Accept: application/json

{
"phone_number": "+8613812345678"
}

手机号格式要求：
- 中国大陆手机号支持 13812345678 或 +8613812345678。
- 支持空格、短横线和括号等常见分隔形式。
- 香港、澳门手机号必须明确携带 +852 或 +853。
- 不接受未携带国家码的 8 位号码，避免地区歧义。
```

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{
"matched": true
}
```

## 5. Local assistant endpoints

These endpoints talk to the PC local assistant the user has connected to WorkBuddy.

**Check online status**: `GET /openapi/v2/localassistant`, requires `user.localassistant.readable`.

```
GET /openapi/v2/localassistant HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
```

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 74

{"code":0,"msg":"success","request_id":"a1b2c3d4e5","data":{"online":true}}
```

**Send a message to the local assistant**: `POST /openapi/v2/localassistant/message`, requires `user.localassistant.invokable`; it triggers the assistant to run a task.

```
POST /openapi/v2/localassistant/message HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
Accept: application/json
Content-Length: 52

{"content":"帮我查一下今天的日程","msg_type":"text"}
```

| Field | Required | Description |
| --- | --- | --- |
| `content` | Yes | Message content: plain text when `msg_type` is `text`; a serialized JSON string when it's `permission_response` |
| `msg_type` | Yes | `text` (plain text) or `permission_response` (answering an AskQuestion / tool approval) |

When answering the assistant's question (AskQuestion), `content` is still a string carrying JSON:

```
POST /openapi/v2/localassistant/message HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
Accept: application/json

{"content":"{\"outcome\":\"selected\",\"requestId\":\"chatcmpl-tool-eaa8e54c031f49ebaa16708e74f487b8\",\"answers\":{\"q_0\":\"来道单选\"}}","msg_type":"permission_response"}
```

Inner JSON fields: `outcome` (`selected` when answering a questionnaire), `requestId` (must match the downstream permission request), `answers` (keys `q_0`, `q_1`…; single choice is a string, multiple choice a string array).

A successful response returns the new message ID:

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 87

{"code":0,"msg":"success","request_id":"a1b2c3d4e5","data":{"message_id":"msg-001"}}
```

**Read message history**: `GET /openapi/v2/localassistant/message`, requires `user.localassistant.readable`. Without `message_id` it's paged (`limit` default 20, max 100; `offset` default 0); with `message_id` it's incremental, returning only messages after that one, which is how you poll for the assistant's reply.

```
GET /openapi/v2/localassistant/message?limit=20&offset=0 HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
```

```
GET /openapi/v2/localassistant/message?message_id=msg-001 HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
```

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 396

{"code":0,"msg":"success","request_id":"a1b2c3d4e5","data":{"messages":[{"message_id":"msg-001","role":"user","content":["帮我查一下今天的日程"],"msg_type":"text","created_at":"2026-07-30T10:00:00Z","attachments":[],"metadata":{"msgType":"text"}},{"message_id":"msg-002","role":"assistant","content":["你今天有3个日程..."],"msg_type":"text","created_at":"2026-07-30T10:00:05Z","attachments":[],"metadata":{"msgType":"text"}}]}}
```

Each message has `message_id`, `role` (`user` / `assistant`), `content` (always an array), `msg_type`, `created_at`, `attachments` (always an array), and `metadata` (always an object).

::: tip A typical call sequence
Check online status → send a `text` message and get its `message_id` → poll message history with that `message_id` for the reply → if the assistant asks a question, answer with `permission_response`.
:::

Error codes are in the [next chapter](./13-openapi-cloud#error-codes).

More details in the official docs (Chinese): [Open API](https://open.workbuddy.cn/docs/openapi)
