---
title: MCP + Skill Integration
---

# MCP + Skill Integration

After reading this, you'll be able to write `mcp.json` for your MCP server and pick and configure one of three auth modes: no auth, user-entered credentials, or OAuth.

The order is: build the MCP server → write `mcp.json` → choose an auth mode and configure it. The shared parts of the package are in [Connector basics](./04-connector-basics).

## 1. Build the MCP server

MCP (Model Context Protocol) is an open protocol that standardizes communication between AI models and external tools. Three transports are supported:

| Transport | Description | Use case |
| --- | --- | --- |
| `sse` | Server-Sent Events, streaming push | Remote HTTP services |
| `streamableHttp` | Streamable HTTP responses | Remote HTTP services |
| `stdio` | Standard input/output | Local processes (e.g. run via npx) |

Resources: [MCP spec](https://modelcontextprotocol.io/), [Python SDK](https://github.com/modelcontextprotocol/python-sdk), [Node.js SDK](https://github.com/modelcontextprotocol/typescript-sdk).

Requirements: follow the latest stable MCP version; keep the service reliably reachable (SLA ≥ 99.9% recommended); respond within 30 seconds per request; return standard error codes with readable messages; support authentication when user data is involved.

## 2. Write mcp.json

Remote service examples:

```
{
  "mcpServers": {
    "qq-mail": {
      "url": "https://mcp.your-domain.com/sse",
      "type": "sse",
      "timeout": 30000
    }
  }
}
```

```
{
  "mcpServers": {
    "your-service": {
      "type": "streamableHttp",
      "url": "https://mcp.your-domain.com/mcp"
    }
  }
}
```

Main fields (`*` is the server key):

| Field | Required when | Min version | Description |
| --- | --- | --- | --- |
| `*.type` | Required for sse / streamableHttp | Base | `sse` / `streamableHttp` / `stdio` (stdio can be omitted; inferred from `command`) |
| `*.url` | Required for sse / streamableHttp | Base | MCP server URL; must be HTTPS in production |
| `*.command` / `*.args` | Required for stdio / optional | Base | Command (e.g. `npx`, `uvx`, `node`) and arguments |
| `*.headers` / `*.env` | Optional | Base | Request headers and environment variables, support `${VAR_NAME}` |
| `*.timeout` | Optional | Base | Connection timeout in ms, default 30000 |
| `*.cwd` / `*.disabledTools` | Optional | v4.22.15 | stdio working directory; blocklist of tools hidden from the AI |
| `*.runtime` | Optional | v5.0.0 | stdio runtime, only `{ "type": "node", "version"?: string }` |
| `*.npmRegistry` / `*.npmRegistries` | Optional | v5.0.0 | npm mirror (list falls back in order), only with `runtime.type='node'` |
| `*.staticEnv` / `*.staticHeaders` | Optional | v5.0.0 | Fixed env vars / headers, hidden from users and not editable |

::: warning Note
`mcpServers` can hold **only one** server; the system takes the first. If you have several services, create several connectors.
:::

`${VAR_NAME}` in `headers`, `env`, and `url` is replaced with the real value at connection time.

When a stdio MCP depends on Node.js, declare `runtime` and WorkBuddy prepares Node automatically (it runs even if the user has no Node installed):

```
{
  "mcpServers": {
    "my-service": {
      "type": "stdio",
      "command": "npx",
      "args": ["my-mcp-package"],
      "runtime": { "type": "node", "version": ">=18.0.0" },
      "npmRegistry": "https://registry.npmmirror.com"
    }
  }
}
```

## 3. Choose an auth mode

Declare it in `auth_mode` in `connector-meta.json`:

| Mode | `auth_mode` | Use case | What users see |
| --- | --- | --- | --- |
| No auth | Omitted | Directly usable | Click **连接** (Connect) and go |
| User-entered credentials | `"token"` | Only static credentials such as API keys / access tokens | A form described by `token-schema.json`; no browser |
| OAuth (recommended) | `"server-side"` | Service supports standard OAuth | Browser authorization on first use or expiry; tokens are hosted in WorkBuddy's cloud, one authorization shared by local and cloud |

A connector has exactly one `auth_mode`. To offer both an OAuth and a token version of the same service, submit two connectors with different `source` values (e.g. `tapd` and `tapd-token`).

## 4. User-entered credentials (token)

Supported since v4.23.0. In `connector-meta.json`, set `"type": "mcp"`, `"auth_mode": "token"`, and `"minWorkbuddyVersion": "4.23.0"` or higher. The only new file is `token-schema.json`. Form fields aren't limited to tokens: an API base URL or workspace ID can be fields too.

**Step 1: use `${VAR}` placeholders in mcp.json.** `VAR` must match a `fields[].key` in `token-schema.json` (case-sensitive). For stdio put it in `env`; for `sse` / `streamableHttp` put it in `headers` or `url`:

```
{
  "mcpServers": {
    "my-api": {
      "type": "streamableHttp",
      "url": "${API_BASE_URL}/mcp",
      "headers": { "Authorization": "Bearer ${API_KEY}" },
      "timeout": 30000
    }
  }
}
```

**Step 2: write token-schema.json:**

```
{
  "title": "服务对接配置",
  "title_en": "Service Configuration",
  "description": "连接您的账号以调用服务。凭证仅存储在本机 ~/.workbuddy 目录下。",
  "description_en": "Connect your account. Credentials are stored locally only.",
  "docUrl": "https://example.com/docs/api-token",
  "docLabel": "如何获取 Access Token？",
  "fields": [
    {
      "key": "API_KEY",
      "label": "Access Token",
      "type": "password",
      "required": true,
      "placeholder": "在个人中心 → 开放平台 → API 中生成",
      "description": "用于访问服务 OpenAPI 的个人访问令牌。"
    },
    {
      "key": "API_BASE_URL",
      "label": "API 基础地址",
      "label_en": "API Base URL",
      "type": "text",
      "required": true,
      "defaultValue": "https://api.example.com",
      "description": "私有部署可改为内网地址。"
    }
  ]
}
```

Top level requires `title`, `description` (ideally saying where credentials are stored), and `fields` (at least one); `docUrl` and `docLabel` are optional. Each field requires `key`, `label`, `type` (`"text"` / `"password"`), and `required`; `placeholder`, `defaultValue`, and `description` are optional. For English, use the matching `_en` fields, which fall back to the original. The injected value is whatever the user submits; `defaultValue` only applies if they don't change it.

## 5. OAuth (server-side)

Authorization is initiated by WorkBuddy's cloud. There are two forms, by how the client is registered:

| Form | Registration | `server_auth.auth_type` |
| --- | --- | --- |
| Dynamic registration | WorkBuddy's cloud registers a client with your auth server (DCR) | `"mcp_oauth"` |
| Pre-registration | You provide your OAuth app's client info and the cloud pre-registers it | `"oauth2_code"` |

With `server-side` you **must** include `server_auth` in `connector-meta.json` and coordinate the integration with the WorkBuddy team.

**Step 1: allowlist on your auth server** (both forms):

| Item | Allowlist |
| --- | --- |
| `client_name` | `WorkBuddy Connector` and `CodeBuddy` |
| Domains | `*.workbuddy.cn` `*.codebuddy.cn` `*.workbuddy.ai` `copilot.tencent.com` `staging-codebuddy.tencent.com` |

Wildcards must match multi-level subdomains (`*.workbuddy.cn` must match both `a.workbuddy.cn` and `a.b.workbuddy.cn`). The callback URL is generated by the system; you only need its domain on the allowlist. If your auth server doesn't support wildcards, contact the WorkBuddy team.

**Step 2 (dynamic registration): implement the server endpoints:**

| Endpoint | Method | Description |
| --- | --- | --- |
| `/.well-known/oauth-protected-resource` | GET | Returns the resource URL and authorization_servers |
| `/.well-known/oauth-authorization-server` | GET | Returns OAuth metadata |
| `/oauth/register` | POST | Dynamic client registration (RFC 7591) |
| `/oauth/authorize` | GET | Authorization endpoint with PKCE (`S256`) |
| `/oauth/token` | POST | Issues access_token + refresh_token |

Unauthenticated requests return `401` with `resource_metadata` in `WWW-Authenticate`; all endpoints must use HTTPS.

**Step 3: fill in server_auth.** Dynamic registration only needs the resource URL and optional scopes:

```
{
  "auth_type": "mcp_oauth",
  "data": {
    "mcp_oauth": {
      "server_url": "https://mcp.example.com/your-service",
      "scopes": "taskflow.read taskflow.write"
    }
  }
}
```

`server_url` is the OAuth protected resource URL, usually the same as the MCP server's public URL; `client_id`, `client_secret`, and `redirect_uri` are written back by the system, so don't fill them in.

For pre-registration, first create an OAuth app on your own auth server (its callback domain must also be allowlisted), then provide the client info:

```
{
  "auth_type": "oauth2_code",
  "data": {
    "oauth2": {
      "client_id": "your_client_id",
      "client_secret": "your_client_secret",
      "auth_url": "https://auth.example.com/oidc/authorize",
      "token_url": "https://auth.example.com/oidc/token",
      "scopes": "openid offline_access"
    },
    "provider_config": {
      "auth_type": "oauth2_code",
      "authorize_url": "https://auth.example.com/oidc/authorize",
      "token_endpoint": "https://auth.example.com/oidc/token",
      "scopes": ["openid", "offline_access"],
      "pkce_enabled": false,
      "token_auth_method": "body",
      "token_content_type": "application/x-www-form-urlencoded",
      "token_response_map": {},
      "refresh_enabled": true,
      "refresh_endpoint": "https://auth.example.com/oidc/token",
      "refresh_auth_method": "body"
    }
  }
}
```

`provider_config` controls code exchange and refresh: `authorize_url` and `token_endpoint` must match `oauth2.auth_url` and `oauth2.token_url`; `token_auth_method` is `body` (default) or `basic_auth`; `token_response_map` maps non-standard field names, e.g. `{"access_token":"mcp_token"}`; `authorize_extra_params`, `token_extra_params`, and `refresh_extra_params` add extra parameters. `scope`, `owner_id`, `status`, `capabilities`, and `version` are maintained by WorkBuddy; don't fill them in.

## Full example: TaskFlow (OAuth, dynamic registration)

```
taskflow/
├── connector-meta.json
├── mcp.json
├── icon.svg
└── skills/
    └── taskflow-skill/
        └── SKILL.md
```

`connector-meta.json`:

```
{
  "name": "TaskFlow",
  "name_zh": "TaskFlow",
  "name_en": "TaskFlow",
  "description": "用自然语言管理你的任务：创建、查询、更新任务，生成进度报告。",
  "description_zh": "用自然语言管理你的任务：创建、查询、更新任务，生成进度报告。",
  "description_en": "Manage your tasks with natural language: create, query, update tasks and generate progress reports.",
  "source": "taskflow",
  "type": "mcp",
  "auth_mode": "server-side",
  "examples_zh": ["创建一个下周一截止的高优先级任务"],
  "examples_en": ["Create a high-priority task due next Monday"],
  "minWorkbuddyVersion": "4.24.0",
  "server_auth": {
    "auth_type": "mcp_oauth",
    "data": {
      "mcp_oauth": {
        "server_url": "https://mcp.taskflow.io/mcp",
        "scopes": "taskflow.read taskflow.write"
      }
    }
  }
}
```

`mcp.json`:

```
{
  "mcpServers": {
    "taskflow": {
      "type": "streamableHttp",
      "url": "https://mcp.taskflow.io/mcp",
      "timeout": 30000
    }
  }
}
```

::: tip FAQ
- **Do I have to implement OAuth?** No. Omit `auth_mode` if no auth is needed; use `token` mode for static credentials.
- **Can the MCP server live on an intranet?** The WorkBuddy client must be able to reach it. For internal users only, an intranet is fine; for public users it must be publicly reachable.
- **What if the refresh_token expires?** WorkBuddy can't renew automatically and prompts the user to re-authorize. The platform recommends a refresh_token lifetime of 30 days or more.
:::

More details in the official docs (Chinese): [Connectors](https://open.workbuddy.cn/docs/connector)
