---
title: "Open API: Cloud Tasks, Artifacts, and Redemption"
---

# Open API: Cloud Tasks, Artifacts, and Redemption

After reading this, you'll be able to create cloud tasks through the Open API, talk to the cloud session in real time over the ACP channel, receive streamed answers and artifacts, fetch past artifacts over REST, call the code redemption endpoint, and troubleshoot by error code.

For authorization and getting an `access_token`, see the [previous chapter](./12-openapi).

## 1. Create a cloud task

`POST https://www.workbuddy.cn/openapi/v2/tasks`, requires `user.task.invokable`. It can link to WorkBuddy mobile or mini program sessions and returns a `task_id`, an ACP `link`, and a `token`.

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

Body: `prompt` (required, the task's initial instruction) and `name` (optional; generated from the prompt if omitted).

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

| Field | Description |
| --- | --- |
| `task_id` | Task ID, the cloud session ID (always returned) |
| `status` | Task / session status (always returned) |
| `link` | ACP connection URL |
| `token` | ACP gateway credential |
| `expire_at` | Token expiry, Unix timestamp in seconds |
| `sandboxLink` / `sandboxDataLink` | Sandbox control-plane / data-plane URLs |

`status` values: `CREATING`, `idle`, `planning`, `working`, `pending` (paused or waiting for external input), `completed`, `failed`, `archived`, `deleted`.

## 2. Query tasks

**Task list**: `GET /openapi/v2/tasks`, requires `user.task.readable`. `page` defaults to 1, `size` to 20 (max 100). The list does **not** return `token` or `expire_at`.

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

**One task**: `GET /openapi/v2/tasks/{task_id}`, requires `user.task.readable`; returns the status and a fresh ACP `link` / `token`. If the create response didn't include `link` or `token` yet, poll this endpoint until they appear.

```
GET /openapi/v2/tasks/2076261663968759808 HTTP/1.1
Host: www.workbuddy.cn
Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...
Accept: application/json
```

## 3. Talk over the ACP channel

ACP (Agent Client Protocol) is SSE long-polling plus JSON-RPC 2.0, with two channels:

1. **Receive**: `GET {link}` with `Authorization: Bearer {token}` and `Accept: text/event-stream` opens the SSE connection. The `Acp-Connection-Id` response header identifies it.
2. **Send**: `POST {link}` with `Authorization: Bearer {token}`, `Content-Type: application/json`, and the `Acp-Connection-Id`; the body is a JSON-RPC request, and results (including streamed answers) come back asynchronously over SSE.
3. **Token**: only for ACP auth; usually valid for 3 days but possibly much shorter. On a 401, call `GET /tasks/{task_id}` for a new token.

After connecting, call `initialize` → `session/load` (`sessionId` is the `task_id`) → `session/prompt` (for follow-ups, call it again with the same `sessionId`):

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

Messages the server pushes over SSE:

| Type | Method | Purpose |
| --- | --- | --- |
| Notification (no id) | `session/update` | Streamed increments: conversation content, tool calls, task planning, session status |
| Request (has id, needs a reply) | `session/request_permission` | Interactions needing the user: tool approval, AskUserQuestion; reply before the timeout |
| Response (to `session/prompt`) | — | End-of-turn marker: `stopReason` + `usage` |

A turn is done when the `session/prompt` response arrives; `result.stopReason` is one of `end_turn` / `max_tokens` / `max_turn_requests` / `refusal` / `cancelled`.

## 4. Receive artifacts

The server also pushes extension notifications prefixed with `_codebuddy.ai/` (a private WorkBuddy extension; unknown ones can be safely ignored). The one to watch is `_codebuddy.ai/artifact`, which pushes plans, task lists, media, and summaries:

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

There are three `event` values: `created` (new, full object), `updated` (full overwrite, not a diff), and `deleted` (only `type` and `uri` guaranteed). Upsert / delete locally keyed on `artifact.uri`; a repeated `created` is equivalent to `updated`.

## 5. Fetch all artifacts over REST

For first render or state recovery, fetch everything with `GET {sandbox_url}/api/session/artifacts`, then keep up with SSE increments. `sandbox_url` is the task's `link` with the trailing `/acp` path segment removed; authenticate with `Authorization: Bearer {task_ticket}`, the same credential as the ACP channel. On a 401, call "query cloud task" for a new one.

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

| Query parameter | Description |
| --- | --- |
| `sessionId` | Target session ID; optional for single-session sandboxes, required for multiple |
| `type` | `plan` / `tasks` / `media` / `overview`; omit for all |
| `startMs` / `endMs` | Filter by `updatedAt` (epoch ms) |
| `limit` / `offset` | Paging; `limit` in [1, 500], omitted or 0 means no paging |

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

Artifact types:

| `type` | Content | Key fields |
| --- | --- | --- |
| `plan` | Plan document (Markdown) | `text`, `version`, `previousText`, `enableEdit` |
| `tasks` | Task list | `tasks` (with `id` / `content` / `status` / `order`), `enableEdit` |
| `media` | Media file | `mimeType`, `size`, `contentType`, `width`, `height` |
| `overview` | Task summary (Markdown) | `text` |

All artifacts have `type`, `uri`, `name`, `title`, `description`, `mimeType`, `createdAt`, and `updatedAt`. To download media, prefer the Entry-level `url`; otherwise replace `agent:///` in `uri` with `{sandbox_url}/` (same `task_ticket` auth).

Errors: 400 (invalid parameters, e.g. missing `sessionId` with multiple sessions or an invalid `type`), 401 (invalid or expired credential), 404 (session not found).

::: warning Note
The docs derive `sandbox_url` from a `link` like `https://65225-xxx.ap-guangzhou.agentos-run.net/acp`, but the create-task sample returns a `link` like `https://acp.workbuddy.cn/sessions/...` with no trailing `/acp`. Also, the REST artifacts endpoint calls the credential `task_ticket`, which is the same credential as the ACP `token`. Test against the `link` you actually receive.
:::

## 6. Code redemption

`POST /openapi/v2/redemptions`, requires `user.credit.exchange`; issues credits to the authorized user. Single-code mode (redemption code) and two-code mode (card number + card secret) are supported:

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

| Field | Required | Description |
| --- | --- | --- |
| `code` | Single-code mode | Operations platform redemption code, 1–64 characters |
| `gift_key` | Two-code mode | Cloud platform card number, 6–64 characters |
| `gift_code` | Two-code mode | Cloud platform card secret, 8–64 characters |
| `request_id` | Yes | Idempotency key, 8–64 characters |

```
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Content-Length: 158

{"status":"success","flow_no":"flow-2026072912345","credits":100,"open_id":"pairwise-open-id-xxx"}
```

Response fields: `status`, `flow_no` (redemption serial number), `credits` (credits issued), `open_id` (the user's open_id, isolated per app).

## Error codes

The common ones (full table in the official docs):

| HTTP | Code | Meaning and advice |
| --- | --- | --- |
| 400 | `invalid_request` | Bad parameters; check required fields and formats |
| 400 | `invalid_grant` | Authorization code / refresh_token invalid or mismatched: re-authorize; redemption code used / expired / exhausted: final, don't retry |
| 400 | `invalid_scope` | Scope not bound to the app, or the request exceeds it |
| 401 | `invalid_token` | Missing Bearer, failed signature check, or expired token |
| 401 | `invalid_client` | Invalid `client_id` / `client_secret`, or app not active |
| 403 | `access_denied` / `insufficient_scope` | User hasn't authorized the app, or the token's scope doesn't cover the endpoint |
| 403 | `forbidden` | Local assistant identity missing; if still 403 after authorizing, report with the `request_id` |
| 404 | `not_found` | Resource (app / session / code / message, etc.) doesn't exist |
| 412 | `invalid_request` | Precondition not met, e.g. the user has no active authorization for the app |
| 429 | `rate_limited` | Too many requests; retry with exponential backoff (1s → 2s → 4s) |
| 500 / 502 / 503 | `server_error` etc. | Server or downstream error; contact the platform with the `request_id` |

More details in the official docs (Chinese): [Open API](https://open.workbuddy.cn/docs/openapi)
