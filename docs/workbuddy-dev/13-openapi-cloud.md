---
title: Open API：云端任务、产物与兑换码
---

# Open API：云端任务、产物与兑换码

读完这篇，你能用 Open API 创建云端任务，通过 ACP 通道和云端会话实时对话、接收流式回答和产物，用 REST 拉取历史产物，调用兑换码核销接口，并按返回码排查问题。

授权与 `access_token` 的获取见 [上一篇](./12-openapi)。

## 1. 创建云端任务

`POST https://www.workbuddy.cn/openapi/v2/tasks`，需要 `user.task.invokable`。可与 WorkBuddy 移动端或小程序会话打通，返回 `task_id`、ACP `link` 和 `token`。

```
POST /openapi/v2/tasks HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "prompt": "帮我看下明天的天气如何",
  "name": "明天天气"
}
```

请求体：`prompt`（必填，任务初始指令）、`name`（可选，不传由服务端按 prompt 生成）。

```
HTTP/1.1 201 Created
Content-Type: application/json

{
  "task_id": "2076261663968759808",
  "status": "working",
  "name": "明天天气",
  "link": "https://acp.workbuddy.cn/sessions/2076261663968759808",
  "token": "sk-sandbox-xxxxxxxxxxxxxxxxxxxx",
  "expire_at": 1786087200,
  "sandboxLink": "https://sandbox.example.com/e2b/abc123",
  "sandboxDataLink": "https://sandbox-data.example.com/e2b/abc123"
}
```

| 字段 | 说明 |
| --- | --- |
| `task_id` | 任务 ID，对应云端会话 ID（必返） |
| `status` | 任务 / 会话状态（必返） |
| `link` | ACP 连接地址 |
| `token` | ACP 网关鉴权凭据 |
| `expire_at` | token 过期时间，Unix 秒级时间戳 |
| `sandboxLink` / `sandboxDataLink` | 沙箱控制面 / 数据面访问地址 |

`status` 取值：`CREATING`（创建中）、`idle`、`planning`、`working`、`pending`（暂停或等待外部输入）、`completed`、`failed`、`archived`、`deleted`。

## 2. 查询任务

**任务列表**：`GET /openapi/v2/tasks`，需要 `user.task.readable`。`page` 默认 1，`size` 默认 20、最大 100。列表**不返回** `token` 和 `expire_at`。

```
GET /openapi/v2/tasks?page=1&size=20 HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
```

```
HTTP/1.1 200 OK
Content-Type: application/json

{
  "tasks": [
    {
      "task_id": "2076261663968759808",
      "status": "working",
      "name": "明天天气",
      "link": "https://acp.workbuddy.cn/sessions/2076261663968759808",
      "created_at": "2026-08-04T10:30:00Z",
      "updated_at": "2026-08-04T10:35:00Z"
    },
    {
      "task_id": "2076261663968759809",
      "status": "completed",
      "name": "日程整理",
      "link": "https://acp.workbuddy.cn/sessions/2076261663968759809",
      "created_at": "2026-08-03T08:00:00Z",
      "updated_at": "2026-08-03T09:00:00Z"
    }
  ],
  "total": 2,
  "pagination": {
    "page": 1,
    "size": 20,
    "total": 2
  }
}
```

**单个任务**：`GET /openapi/v2/tasks/{task_id}`，需要 `user.task.readable`，返回状态和新的 ACP `link` / `token`。创建任务后如果暂时没拿到 `link` 或 `token`，轮询这个接口直到补齐。

```
GET /openapi/v2/tasks/2076261663968759808 HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
```

## 3. 通过 ACP 通道对话

ACP（Agent Client Protocol）基于 SSE 长连接 + JSON-RPC 2.0，双通道：

1. **接收通道**：`GET {link}`，请求头带 `Authorization: Bearer {token}` 和 `Accept: text/event-stream`，建立 SSE 长连接。响应头里的 `Acp-Connection-Id` 是本次连接标识。
2. **发送通道**：`POST {link}`，请求头带 `Authorization: Bearer {token}`、`Content-Type: application/json`，并回传 `Acp-Connection-Id`；Body 是 JSON-RPC 请求，结果（含流式回答）通过 SSE 通道异步推回。
3. **token**：只用于 ACP 鉴权，有效期通常 3 天，但也可能很短。遇到 401 就调 `GET /tasks/{task_id}` 换新 token。

建连后依次调用 `initialize` → `session/load`（`sessionId` 传 `task_id`）→ `session/prompt`（追问时复用同一 `sessionId` 再次调用）：

```
// 1) initialize — 协商协议版本与客户端能力，建连后先调用一次
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "initialize",
  "params": {
    "protocolVersion": 1,
    "clientCapabilities": {
      "fs": { "readTextFile": false, "writeTextFile": false }
    }
  }
}

// 2) session/load — 加载已创建的会话，sessionId 传创建任务返回的 task_id
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "session/load",
  "params": {
    "sessionId": "2076261663968759808",
    "cwd": "/workspace",
    "mcpServers": []
  }
}

// 3) session/prompt — 发送提问，prompt 为 ContentBlock 数组；追问时复用同一 sessionId 再次调用
{
  "jsonrpc": "2.0",
  "id": 3,
  "method": "session/prompt",
  "params": {
    "sessionId": "2076261663968759808",
    "prompt": [{ "type": "text", "text": "帮我看下明天的天气如何" }]
  }
}
```

服务端通过 SSE 推回的消息：

| 类型 | 方法 | 用途 |
| --- | --- | --- |
| Notification（无 id） | `session/update` | 流式增量：对话内容、工具调用、任务规划、会话状态 |
| Request（有 id，需应答） | `session/request_permission` | 需要用户确认的交互：工具执行授权、AskUserQuestion，要在超时前回一条 response |
| Response（对 `session/prompt`） | — | 本轮结束标记：`stopReason` + `usage` |

判断任务完成以 `session/prompt` 的 response 为准，`result.stopReason` 取值：`end_turn` / `max_tokens` / `max_turn_requests` / `refusal` / `cancelled`。

## 4. 接收产物

服务端还会推送以 `_codebuddy.ai/` 为前缀的扩展通知（WorkBuddy 私有扩展，不识别可安全忽略）。最需要关注的是 `_codebuddy.ai/artifact`，推送计划、任务清单、媒体、总结等产物：

```
{
  "jsonrpc": "2.0",
  "method": "_codebuddy.ai/artifact",
  "params": {
    "sessionId": "2076261663968759808",
    "event": "created",
    "artifact": {
      "type": "media",
      "uri": "agent:///artifacts/output.png",
      "mimeType": "image/png",
      "size": 102400
    }
  }
}
```

`event` 有三种：`created`（新增，完整对象）、`updated`（整体覆盖，非 diff）、`deleted`（只保证 `type` 与 `uri`）。客户端以 `artifact.uri` 为主键做本地 upsert / delete，重复收到 `created` 等同于 `updated`。

## 5. 用 REST 拉取全部产物

首屏渲染或状态恢复时，用 `GET {sandbox_url}/api/session/artifacts` 一次性拉全量，之后靠 SSE 增量更新。`sandbox_url` 由任务返回的 `link` 去掉末尾 `/acp` 路径段得到；鉴权 `Authorization: Bearer {task_ticket}`，与 ACP 通道共用同一份凭证，过期返回 401 时调「查询云端任务」换新。

```
# 拉取当前会话的全部产物
curl -H "Authorization: Bearer {task_ticket}" \
     "{sandbox_url}/api/session/artifacts"

# 仅拉取媒体类产物，分页
curl -H "Authorization: Bearer {task_ticket}" \
     "{sandbox_url}/api/session/artifacts?type=media&limit=50&offset=0"

# 增量拉取（配合本地记录的 lastUpdatedAt）
curl -H "Authorization: Bearer {task_ticket}" \
     "{sandbox_url}/api/session/artifacts?startMs=1730000000000"
```

| 查询参数 | 说明 |
| --- | --- |
| `sessionId` | 目标会话 ID；单 session 沙箱可省略，多 session 必填 |
| `type` | `plan` / `tasks` / `media` / `overview`，省略返回全部 |
| `startMs` / `endMs` | 按 `updatedAt`（epoch 毫秒）过滤 |
| `limit` / `offset` | 分页，`limit` 取值 [1, 500]，省略或 0 表示不分页 |

```
HTTP/1.1 200 OK
Content-Type: application/json

{
  "code": 0,
  "msg": "success",
  "data": {
    "sessionId": "2076261663968759808",
    "artifacts": [
      {
        "sessionId": "2076261663968759808",
        "event": "created",
        "artifact": { /* Artifact 对象，见下方字段说明 */ },
        "md5": "3f2a...",
        "url": "https://.../artifacts/output.png"
      }
    ],
    "pagination": {
      "total": 123,
      "returned": 50,
      "limit": 50,
      "offset": 0,
      "hasMore": true
    },
    "filter": { "type": "media", "startMs": 0, "endMs": 0 }
  }
}
```

产物类型：

| `type` | 内容 | 关键字段 |
| --- | --- | --- |
| `plan` | 计划文档（Markdown） | `text`、`version`、`previousText`、`enableEdit` |
| `tasks` | 任务清单 | `tasks`（含 `id` / `content` / `status` / `order`）、`enableEdit` |
| `media` | 媒体文件 | `mimeType`、`size`、`contentType`、`width`、`height` |
| `overview` | 任务总结（Markdown） | `text` |

所有产物都有 `type`、`uri`、`name`、`title`、`description`、`mimeType`、`createdAt`、`updatedAt`。媒体下载优先用 Entry 层的 `url`；没有时把 `uri` 中的 `agent:///` 换成 `{sandbox_url}/` 后请求（同一份 `task_ticket` 鉴权）。

错误：400（参数非法，如多 session 未传 `sessionId`、`type` 越界）、401（凭证无效或过期）、404（会话不存在）。

::: warning 注意
文档中 `sandbox_url` 的推导示例是形如 `https://65225-xxx.ap-guangzhou.agentos-run.net/acp` 的 `link`，而创建任务的响应示例里 `link` 是 `https://acp.workbuddy.cn/sessions/...`，末尾并没有 `/acp`。另外，REST 产物接口鉴权写的是 `task_ticket`，与 ACP 的 `token` 是同一份凭证。接入时以实际返回的 `link` 为准测试。
:::

## 6. 兑换码核销

`POST /openapi/v2/redemptions`，需要 `user.credit.exchange`，为当前授权用户发放积分。支持单码模式（兑换码）和双码模式（卡号 + 卡密）：

```
POST /openapi/v2/redemptions HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
Accept: application/json
Content-Length: 78

{"code":"CODE-OPER-8888","request_id":"550e8400-e29b-41d4-a716-446655440000"}
```

```
POST /openapi/v2/redemptions HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
Accept: application/json
Content-Length: 102

{"gift_key":"GK-000001","gift_code":"CODE-XXX","request_id":"550e8400-e29b-41d4-a716-446655440000"}
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `code` | 单码模式必填 | 运营平台兑换码，1–64 字符 |
| `gift_key` | 双码模式必填 | 云平台卡号，6–64 字符 |
| `gift_code` | 双码模式必填 | 云平台卡密，8–64 字符 |
| `request_id` | 是 | 幂等 / 防重请求号，8–64 字符 |

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 158

{"status":"success","flow_no":"flow-2026072912345","credits":100,"open_id":"pairwise-open-id-xxx"}
```

响应字段：`status`、`flow_no`（核销流水号）、`credits`（本次发放积分）、`open_id`（按应用维度隔离的用户 open_id）。

## 返回码

常用部分（完整表见官方文档）：

| HTTP | 业务码 | 含义与建议 |
| --- | --- | --- |
| 400 | `invalid_request` | 参数错误，检查必填和格式 |
| 400 | `invalid_grant` | 授权码 / refresh_token 失效或不匹配，重新走授权；核销码已用 / 过期 / 耗尽，视为终态勿重试 |
| 400 | `invalid_scope` | 应用未绑定该 scope 或请求越权 |
| 401 | `invalid_token` | 缺 Bearer、验签失败或 token 过期 |
| 401 | `invalid_client` | `client_id` / `client_secret` 无效或应用非 active |
| 403 | `access_denied` / `insufficient_scope` | 用户未授权该应用，或 token 的 scope 不满足端点要求 |
| 403 | `forbidden` | 本地助理身份缺失；确已授权仍 403 时带 `request_id` 反馈 |
| 404 | `not_found` | 资源（应用 / 会话 / 兑换码 / 消息等）不存在 |
| 412 | `invalid_request` | 前置条件不满足，如用户对应用无 active 授权 |
| 429 | `rate_limited` | 超频，按 1s → 2s → 4s 指数退避重试 |
| 500 / 502 / 503 | `server_error` 等 | 服务端或下游异常，带 `request_id` 联系平台 |

更多细节见官方文档：[Open API 接口](https://open.workbuddy.cn/docs/openapi)
