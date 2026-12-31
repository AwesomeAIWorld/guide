---
title: MCP + Skill 接入
---

# MCP + Skill 接入

读完这篇，你能为自己的 MCP Server 写好 `mcp.json`，在「无需认证 / 用户自填凭证 / OAuth 授权」三种方式中选对一种并完成配置。

顺序是：开发 MCP Server → 写 `mcp.json` → 选认证方式并完成对应配置。连接器包的通用部分见 [连接器入门](./04-connector-basics)。

## 1. 开发 MCP Server

MCP（Model Context Protocol）是标准化 AI 模型与外部工具通信的开放协议。支持三种传输方式：

| 传输类型 | 说明 | 适用场景 |
| --- | --- | --- |
| `sse` | Server-Sent Events，流式推送 | 远程 HTTP 服务 |
| `streamableHttp` | 可流式的 HTTP 响应 | 远程 HTTP 服务 |
| `stdio` | 标准输入输出 | 本地进程（如通过 npx 运行） |

开发资源：[MCP 协议规范](https://modelcontextprotocol.io/)、[Python SDK](https://github.com/modelcontextprotocol/python-sdk)、[Node.js SDK](https://github.com/modelcontextprotocol/typescript-sdk)。

开发要求：遵循 MCP 最新稳定版本；服务稳定可达，建议 SLA ≥ 99.9%；单次请求建议 30 秒内响应；返回标准错误码和可读错误信息；涉及用户数据要支持认证鉴权。

## 2. 写 mcp.json

远程服务示例：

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

主要字段（`*` 代表 Server key）：

| 字段 | 必填条件 | 最低版本 | 说明 |
| --- | --- | --- | --- |
| `*.type` | sse / streamableHttp 必填 | 基础 | `sse` / `streamableHttp` / `stdio`（stdio 可省略，由 `command` 推断） |
| `*.url` | sse / streamableHttp 必填 | 基础 | MCP Server 地址，生产环境必须 HTTPS |
| `*.command` / `*.args` | stdio 必填 / 可选 | 基础 | 执行命令（如 `npx`、`uvx`、`node`）及参数 |
| `*.headers` / `*.env` | 可选 | 基础 | 请求头、环境变量，支持 `${VAR_NAME}` 引用 |
| `*.timeout` | 可选 | 基础 | 连接超时（毫秒），默认 30000 |
| `*.cwd` / `*.disabledTools` | 可选 | v4.22.15 | stdio 工作目录；不暴露给 AI 的工具黑名单 |
| `*.runtime` | 可选 | v5.0.0 | stdio 运行时声明，仅 `{ "type": "node", "version"?: string }` |
| `*.npmRegistry` / `*.npmRegistries` | 可选 | v5.0.0 | npm 镜像（列表按序 fallback），仅 `runtime.type='node'` 生效 |
| `*.staticEnv` / `*.staticHeaders` | 可选 | v5.0.0 | 固定环境变量 / 请求头，不展示给用户、不可编辑 |

::: warning 注意
`mcpServers` 里**只能配一个** Server，系统只取第一个。有多个服务就分别建多个连接器。
:::

`headers`、`env`、`url` 中的 `${VAR_NAME}` 会在连接时替换为实际值。

stdio MCP 依赖 Node.js 时，可声明 `runtime` 让 WorkBuddy 自动准备 Node（用户系统没有 Node 也能跑）：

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

## 3. 选认证方式

在 `connector-meta.json` 的 `auth_mode` 中声明：

| 方式 | `auth_mode` | 适用场景 | 用户连接时 |
| --- | --- | --- | --- |
| 无需认证 | 省略 | 可直连使用 | 点 **连接** 即可 |
| 用户自填凭证 | `"token"` | 只接受 API Key / Access Token 等静态凭证 | 弹出 `token-schema.json` 描述的表单，不开浏览器 |
| OAuth 授权（推荐） | `"server-side"` | 服务提供标准 OAuth | 首次或失效时打开浏览器授权；token 由 WorkBuddy 云端托管，本地与云端共用一份授权 |

一个连接器只有一个 `auth_mode`。同一服务要同时提供 OAuth 版和 Token 版，需用两个不同的 `source`（如 `tapd` 与 `tapd-token`）分别提交。

## 4. 用户自填凭证（token）

自 v4.23.0 起支持，`connector-meta.json` 中设 `"type": "mcp"`、`"auth_mode": "token"`、`"minWorkbuddyVersion": "4.23.0"` 或更高。新增文件只有 `token-schema.json`。表单项不限于 Token，API Base URL、工作区 ID 等都可以作为表单项。

**第一步：在 mcp.json 里用 `${VAR}` 占位**，`VAR` 必须和 `token-schema.json` 里某个 `fields[].key` 一致（区分大小写）。stdio 写在 `env`，`sse` / `streamableHttp` 写在 `headers` 或 `url`：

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

**第二步：写 token-schema.json**：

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

顶层必填 `title`、`description`（建议写明凭证存储位置）、`fields`（至少一项），可选 `docUrl`、`docLabel`。每个字段必填 `key`、`label`、`type`（`"text"` / `"password"`）、`required`，可选 `placeholder`、`defaultValue`、`description`。多语言用对应的 `_en` 字段，缺失时回退到原字段。最终注入值以用户提交为准，`defaultValue` 只在用户没改时生效。

## 5. OAuth 授权（server-side）

授权由 WorkBuddy 云端发起，按客户端注册方式分两种：

| 形式 | 注册方式 | `server_auth.auth_type` |
| --- | --- | --- |
| 动态注册 | WorkBuddy 云端向你的授权服务动态注册客户端（DCR） | `"mcp_oauth"` |
| 预注册 | 你先提供 OAuth 应用的 client 信息，由云端预注册 | `"oauth2_code"` |

使用 `server-side` 时**必须**在 `connector-meta.json` 中提供 `server_auth`，并需要与 WorkBuddy 团队配合接入。

**第一步：授权服务端加白**（两种形式都要做）：

| 项目 | 白名单内容 |
| --- | --- |
| `client_name` | `WorkBuddy Connector` 和 `CodeBuddy` |
| 域名 | `*.workbuddy.cn` `*.codebuddy.cn` `*.workbuddy.ai` `copilot.tencent.com` `staging-codebuddy.tencent.com` |

通配符要支持多级子域名（`*.workbuddy.cn` 要同时匹配 `a.workbuddy.cn` 和 `a.b.workbuddy.cn`）。回调地址由系统生成，你只需保证域名命中白名单；不支持通配符的请联系 WorkBuddy 团队。

**第二步（动态注册）：实现服务端端点**：

| 端点 | 方法 | 说明 |
| --- | --- | --- |
| `/.well-known/oauth-protected-resource` | GET | 返回 resource URL 和 authorization_servers |
| `/.well-known/oauth-authorization-server` | GET | 返回 OAuth 元数据 |
| `/oauth/register` | POST | 动态客户端注册（RFC 7591） |
| `/oauth/authorize` | GET | 授权端点，支持 PKCE（`S256`） |
| `/oauth/token` | POST | 签发 access_token + refresh_token |

未认证请求返回 `401`，且 `WWW-Authenticate` 带 `resource_metadata`；所有端点强制 HTTPS。

**第三步：填 server_auth**。动态注册只需资源地址和可选 scopes：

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

`server_url` 是 OAuth 受保护资源地址，一般与 MCP Server 对外 URL 相同；`client_id`、`client_secret`、`redirect_uri` 由系统回写，不要填。

预注册要先在自己的授权服务里创建 OAuth 应用（回调域名同样要命中白名单），再提供 client 信息：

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

`provider_config` 控制换票与刷新：`authorize_url`、`token_endpoint` 要分别与 `oauth2.auth_url`、`oauth2.token_url` 一致；`token_auth_method` 可选 `body`（默认）或 `basic_auth`；`token_response_map` 用于映射非标准字段名，如 `{"access_token":"mcp_token"}`；另有 `authorize_extra_params`、`token_extra_params`、`refresh_extra_params` 用于附加参数。`scope`、`owner_id`、`status`、`capabilities`、`version` 由 WorkBuddy 维护，不要填。

## 完整示例：TaskFlow（OAuth 动态注册）

```
taskflow/
├── connector-meta.json
├── mcp.json
├── icon.svg
└── skills/
    └── taskflow-skill/
        └── SKILL.md
```

`connector-meta.json`：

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

`mcp.json`：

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

::: tip 常见问题
- **必须实现 OAuth 吗？** 不是。无需认证就省略 `auth_mode`；只接受静态凭证就用 `token` 模式。
- **MCP Server 可以部署在内网吗？** 要保证 WorkBuddy 客户端能访问到；只面向企业内部用户可以部署在内网，面向公网用户则需公网可达。
- **refresh_token 过期怎么办？** WorkBuddy 无法自动续期，会提示用户重新授权。官方建议 refresh_token 有效期设为 30 天以上。
:::

更多细节见官方文档：[连接器](https://open.workbuddy.cn/docs/connector)
