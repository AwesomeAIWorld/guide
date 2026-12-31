---
title: Open API：授权、个人资料与本地助理
---

# Open API：授权、个人资料与本地助理

读完这篇，你能走通 WorkBuddy 的 OAuth 2.1 授权码流程，拿到并刷新 `access_token`，再调用个人资料接口和本地助理接口，让用户的 PC 端 WorkBuddy 替你执行任务。

## 接口全景

| 分类 | 能做什么 | 所在章节 |
| --- | --- | --- |
| 认证授权 | 完成用户授权并换取访问凭证 | 本篇 |
| 个人资料 | 获取用户昵称和头像、校验手机号 | 本篇 |
| 本地助理 | 查询 PC 端本地助理状态、发送消息、查询消息历史 | 本篇 |
| 云端任务 / ACP 通道 / 会话产物 | 创建查询云端任务、建立实时通道、拉取计划/任务/媒体/总结等产物 | [下一篇](./13-openapi-cloud) |
| 兑换码核销 | 用兑换码或卡券为用户发放积分 | [下一篇](./13-openapi-cloud) |

所有接口的域名都是 `https://www.workbuddy.cn`，业务接口用 `Authorization: Bearer` 加 `access_token` 鉴权。

## 准备工作

先在开放平台注册开发者账号，并有一个已创建的第三方应用（如硬件接入应用或 Buddy 应用），拿到 `clientId` 和 `clientSecret`。创建方式见 [第三方应用](./11-third-party-apps) 和 [Buddy 应用](./09-buddy-app)。

## 1. 请求用户授权

引导用户在浏览器访问「第三方应用授权页」，用户确认后重定向到 `redirect_uri`，`code` 参数里带授权码。

```
GET /openapi/v2/authorize?response_type=code&client_id=CLIENT_ID&redirect_uri=REDIRECT_URI&scope=SCOPE&state=STATE
HOST: https://www.workbuddy.cn
Accept: text/html
```

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `response_type` | 是 | 固定 `code` |
| `client_id` | 是 | 应用 ID |
| `redirect_uri` | 是 | 必须在「硬件接入」或「Buddy 应用」里配置的 OAuth 回调地址集合内 |
| `scope` | 否 | 多个用空格分隔，必须在应用配置的授权列表内；不传则为应用完整授权列表 |
| `state` | 建议 | 随机字符串，防 CSRF，回调时原样返回 |
| `prompt` | 否 | 目前只支持 `consent`：已有有效授权时仍要求用户授权 |

回调示例：

```
GET https://example.com/callback?code=auth_c0d3_xyz789&state=a1b2c3_random_xyz
```

`code` 一次性使用，有效期 10 分钟；收到后校验 `state` 是否与请求一致。

## 2. 用 code 换 access_token

`POST https://www.workbuddy.cn/openapi/v2/token`，`Content-Type: application/x-www-form-urlencoded`，用 `client_secret` 做应用身份验证。

```
POST /openapi/v2/token HTTP/1.1
Host: www.workbuddy.cn
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code&code=AUTH_CODE_xxx&redirect_uri=https%3A%2F%2Fpartner.example.com%2Fcallback&client_id=cb_abc123&client_secret=YOUR_APP_SECRET
```

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `grant_type` | 是 | 固定 `authorization_code` |
| `code` | 是 | 上一步的授权码 |
| `client_id` / `client_secret` | 是 | 应用 ID 和密钥，`client_secret` 严禁暴露在前端或客户端代码 |
| `redirect_uri` | 是 | 必须与授权阶段的值**字节级**完全一致 |

响应：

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

`token_type` 固定 `Bearer`；`expires_in` 单位为秒；`scope` 是实际授予的权限；`open_id` 是用户的 open_id。

## 3. 刷新 access_token

同一个接口，`grant_type=refresh_token`：

```
POST /openapi/v2/token HTTP/1.1
Host: www.workbuddy.cn
Content-Type: application/x-www-form-urlencoded
Accept: application/json

grant_type=refresh_token&refresh_token=wbjt_xxxxxxxxxxxxx&client_id=cb_xxxxxxxxxxxxx&client_secret=xxxxxxxxxxxxx
```

请求体：`grant_type`（固定 `refresh_token`）、`refresh_token`、`client_id`、`client_secret`。响应结构与换取时相同。

::: warning 注意
官方「第三方应用」页写 `access_token` 有效期 24 小时、`refresh_token` 60 天，而这里的响应示例 `expires_in` 是 3600 秒。按实际返回的 `expires_in` 安排刷新最稳妥。
:::

## 4. 个人资料接口

**获取用户资料**：`GET /openapi/v2/user/profile`，需要 `user.profile.readable`。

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

**验证用户手机号**：`POST /openapi/v2/user/phoneverification`，需要 `user.contact.readable`。只返回是否匹配，不返回真实或脱敏手机号。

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

## 5. 本地助理接口

本地助理接口用于和用户已连接 WorkBuddy 的 PC 端本地助理交互。

**查询是否在线**：`GET /openapi/v2/localassistant`，需要 `user.localassistant.readable`。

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

**发消息给本地助理**：`POST /openapi/v2/localassistant/message`，需要 `user.localassistant.invokable`，触发助理执行任务。

```
POST /openapi/v2/localassistant/message HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
Accept: application/json
Content-Length: 52

{"content":"帮我查一下今天的日程","msg_type":"text"}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `content` | 是 | 消息内容。`msg_type` 为 `text` 时是普通文本；为 `permission_response` 时是序列化后的 JSON 字符串 |
| `msg_type` | 是 | `text`（普通文本）或 `permission_response`（回答 AskQuestion / 工具审批） |

回答助理的提问（AskQuestion）时，`content` 仍是字符串，内部装 JSON：

```
POST /openapi/v2/localassistant/message HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
Accept: application/json

{"content":"{\"outcome\":\"selected\",\"requestId\":\"chatcmpl-tool-eaa8e54c031f49ebaa16708e74f487b8\",\"answers\":{\"q_0\":\"来道单选\"}}","msg_type":"permission_response"}
```

内部 JSON 字段：`outcome`（回答问卷时为 `selected`）、`requestId`（须与下行的 permission 请求一致）、`answers`（key 为 `q_0`、`q_1`…，单选值为字符串，多选值为字符串数组）。

成功响应返回新消息 ID：

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 87

{"code":0,"msg":"success","request_id":"a1b2c3d4e5","data":{"message_id":"msg-001"}}
```

**查询消息历史**：`GET /openapi/v2/localassistant/message`，需要 `user.localassistant.readable`。不传 `message_id` 是分页模式（`limit` 默认 20、上限 100，`offset` 默认 0）；传 `message_id` 是增量模式，只返回该消息之后的消息，用来轮询助理回复。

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

每条消息含 `message_id`、`role`（`user` / `assistant`）、`content`（恒为数组）、`msg_type`、`created_at`、`attachments`（恒为数组）、`metadata`（恒为对象）。

::: tip 一个典型的调用顺序
查在线状态 → 发 `text` 消息拿到 `message_id` → 带这个 `message_id` 轮询消息历史拿助理回复 → 如果助理发来提问，用 `permission_response` 回答。
:::

返回码规范见 [下一篇](./13-openapi-cloud#返回码)。

更多细节见官方文档：[Open API 接口](https://open.workbuddy.cn/docs/openapi)
