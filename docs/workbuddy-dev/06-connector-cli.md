---
title: CLI + Skill 接入与发布
---

# CLI + Skill 接入与发布

读完这篇，你能把已有的命令行工具接成 WorkBuddy 连接器：写好 `cli.json`，让 `auth` / `status` / `unAuth` 符合 WorkBuddy 的调度规则，并按检查清单提交、按版本表声明兼容性。

用户安装 CLI 连接器后，WorkBuddy 自动安装 CLI、调度认证，AI 通过执行命令和你的应用交互。

## 1. CLI 工具要满足的条件

| 要求 | 说明 |
| --- | --- |
| 跨平台 | 至少支持 macOS（darwin）和 Linux，建议同时支持 Windows |
| 安装方式 | 标准包管理器或官方安装脚本；用 npm / pip 的建议声明 `runtime` |
| 认证 | 支持命令行认证（OAuth 浏览器跳转或 Token 输入），凭证由 CLI 自己持久化和管理 |
| 状态检测 | 提供无副作用的 `status` 命令，从 CLI 自己的持久化登录态判断 |
| 输出 | 建议结构化输出（JSON 优先），错误要有明确信息和退出码 |

## 2. 写 cli.json

以腾讯会议 `tmeet` 为例：

```
{
  "init": {
    "darwin": "npm install -g tmeet",
    "linux": "npm install -g tmeet",
    "win32": "npm install -g tmeet"
  },
  "auth": {
    "darwin": "tmeet auth login",
    "linux": "tmeet auth login",
    "win32": "tmeet.cmd auth login"
  },
  "unAuth": {
    "darwin": "tmeet auth logout",
    "linux": "tmeet auth logout",
    "win32": "tmeet.cmd auth logout"
  },
  "status": {
    "darwin": "tmeet auth status",
    "linux": "tmeet auth status",
    "win32": "tmeet.cmd auth status"
  },
  "statusMatch": "Logged in as",
  "authUrlDomain": "meeting.tencent.com"
}
```

| 字段 | 必填 | 最低版本 | 说明 |
| --- | --- | --- | --- |
| `init.{platform}` | 是 | 基础 | 各平台安装命令，`platform` 取 `darwin` / `linux` / `win32` |
| `auth` | 可选 | 基础 | 认证命令；单步为平台命令对象，多步为数组（v4.24.0） |
| `unAuth.{platform}` | 是 | 基础 | 登出命令 |
| `status.{platform}` | 是 | 基础 | 认证状态检测命令 |
| `statusMatch` | 可选 | 基础 | 已认证时 `status` 输出应包含的文本（正则），与 `statusMatchJson` 互斥 |
| `statusMatchJson` | 可选 | v4.24.0 | 对 `status` 输出做 JSON 匹配，优先级更高 |
| `authUrlDomain` | 可选 | 基础 | 只提取该域名下的认证 URL |
| `env` | 可选 | v4.22.0 | 执行命令时注入的环境变量，支持 `$HOME` / `${HOME}` |
| `runtime` | 可选 | Node v4.22.0；Python v5.0.0 | `{ "type": ..., "version"?: string }`，`type` 取 `"node"` 或 `"python"` |
| `npmRegistry` / `npmRegistries` | 可选 | v4.22.0 / v4.24.0 | npm 镜像，仅 node 运行时生效 |
| `versionCheck` | 可选 | v4.24.0 | 版本低于 `minVersion` 时自动重跑 `init` 升级 |
| `authWaitForExit` / `authQrModal` | 可选 | v4.22.0 | 见下方 auth 行为变体 |
| `authSuppressBrowser` | 可选 | v4.22.8 | WorkBuddy 不开浏览器，交给 CLI |
| `authDeviceFlow` | 可选 | v5.0.0 | OAuth 2.0 Device Flow（RFC 8628），与 `authQrModal` 互斥 |

### 运行时与凭证归属

声明 `runtime` 后，WorkBuddy 会准备托管的 Node.js 或 Python，并把 npm 全局安装目录、pip 虚拟环境放在 WorkBuddy 自管的目录下，后续 `auth` / `status` / `unAuth` 会拿到配置好的 `PATH` / `VIRTUAL_ENV`。

- Node：`init` 可以直接 `npm install -g`，但不要假设写入用户系统的全局 npm 目录，也不要依赖用户的 `~/.npmrc`。
- Python：建议用 `python -m pip install`，不要用 `pip install --user`。
- 不要在命令或 `env` 里写死任何 WorkBuddy 客户端目录路径，它们会随版本调整。

::: warning 凭证归 CLI 自己管
WorkBuddy 只执行 `auth` / `status` / `unAuth`，不规定、不迁移、不清理 CLI 的凭证文件。`auth` 成功后要自己持久化登录态；`status` 读自己的持久化状态；`unAuth` 自己撤销或删除 Token 和授权文件。不要把凭证放在 npm / pip 安装目录里。CLI 方案本身**不提供**用户表单，需要用户手填 Token 的，改用 MCP 方案的 `token-schema.json`，或在 `auth` 里完成交互/浏览器认证。
:::

### 多步认证与行为变体

认证要依次执行多个命令时（如飞书 lark-cli 先 `config init` 再 `auth login`），`auth` 写成数组，每步可带 `skipIf`（先跑它，exit 0 则跳过本步）：

```
{
  "auth": [
    {
      "command": {
        "darwin": "lark-cli config init --new",
        "linux": "lark-cli config init --new",
        "win32": "lark-cli.exe config init --new"
      },
      "skipIf": {
        "darwin": "lark-cli config check",
        "linux": "lark-cli config check",
        "win32": "lark-cli.exe config check"
      }
    },
    {
      "command": {
        "darwin": "lark-cli auth login",
        "linux": "lark-cli auth login",
        "win32": "lark-cli.exe auth login"
      },
      "authWaitForExit": true
    }
  ]
}
```

多步模式不支持 `authQrModal`。`auth` 检测到 URL 后默认「打开系统浏览器 + 立即 kill 子进程」，可用以下字段改变：

| 字段 | 行为 | 适用场景 |
| --- | --- | --- |
| `authWaitForExit: true` | 不 kill 子进程，等 CLI 自行退出（超时延长到 5 分钟） | CLI 输出 URL 后阻塞等扫码结果（如 wecom-cli） |
| `authQrModal: true` | 用 WorkBuddy 内嵌弹窗展示 URL | URL 本身是二维码授权页（如企业微信 QR） |
| `authSuppressBrowser: true` | WorkBuddy 不开浏览器 | CLI 会自己调系统 `open`（如 notion CLI） |

Device Flow 示例（CLI 在 stdout 输出 verification URL，WorkBuddy 弹出 Device Code 弹窗，CLI 自己轮询 token）：

```
{
  "auth": {
    "darwin": "cnb login --woa",
    "linux": "cnb login --woa",
    "win32": "cnb.exe login --woa"
  },
  "authDeviceFlow": {
    "uriPattern": "(https?://[^\\s]*/oauth2/device[^\\s]*)",
    "defaultExpiresInSeconds": 600,
    "codeEmbeddedInUri": true
  }
}
```

## 3. 让 auth / status / unAuth 符合调度规则

调度流程：`init` 安装 → `auth` 输出认证 URL（WorkBuddy 打开浏览器并 kill 子进程）→ 每 3 秒轮询 `status` → `unAuth` 登出。WorkBuddy 重启后只检查 `status`，不会执行 `auth`，所以 token 持久化必须跨重启有效。

| 命令 | 要求 | 超时 |
| --- | --- | --- |
| `init` | 安装 CLI | 5 分钟 |
| `auth` | 10 秒内输出完整 `https://` URL，前后用空白分隔，不能被引号或尖括号包住；不能只自己开浏览器不输出 URL；不能进入交互式输入（无 TTY 会卡死）；不能依赖子进程保持运行接收回调 | 10 秒 |
| `status` | 已认证返回 `0`，未认证非零；配置了 `statusMatch` 时 stdout + stderr 还需匹配；无副作用，可每 3 秒调用，读持久化 token | 10 秒 |
| `unAuth` | 清理本地 token 与远端会话，成功返回 `0`，幂等（未登录也正常返回） | 30 秒 |
| 认证轮询 | 等待用户完成浏览器授权的总时长 | 5 分钟 |

因为 `auth` 子进程会被 kill，它不能自己接 OAuth 回调。三选一：

| 方案 | 做法 |
| --- | --- |
| A 后台 Daemon | `auth` 拉起常驻进程监听回调，自身立即退出 |
| B Device Code Flow（推荐） | 走 RFC 8628，CLI 自行轮询 token endpoint；配置 `authDeviceFlow`（v5.0.0+）可让 WorkBuddy 不 kill 子进程 |
| C 服务端存储 | 回调打到你的服务端，CLI 轮询服务端取 token |

## 4. 写 Skill 和元信息

`connector-meta.json` 里 CLI 方案必须设 `"type": "cli"`：

```
{
  "name": "腾讯会议",
  "description": "Manage Tencent Meeting via CLI.",
  "description_zh": "通过自然语言管理腾讯会议：创建会议、查看日程、邀请参会人、取消会议。",
  "description_en": "Manage Tencent Meeting with natural language: create meetings, view schedules, invite attendees, cancel meetings.",
  "source": "tmeet",
  "type": "cli",
  "examples_zh": [
    "帮我创建一个明天下午 3 点的项目评审会议",
    "查看我今天的会议安排",
    "取消会议 ID 为 123456 的会议"
  ],
  "examples_en": [
    "Create a project review meeting for 3 PM tomorrow",
    "Show my meeting schedule for today",
    "Cancel meeting with ID 123456"
  ]
}
```

`skills/tmeet-skill/SKILL.md` 描述命令用法：

````
---
name: tmeet-skill
description: 腾讯会议操作技能 - 通过 tmeet CLI 创建、查询、管理会议
---

# 腾讯会议 Skill

所有操作通过 `tmeet` 命令行工具执行：

## 可用命令

```bash
## 查看即将开始的会议列表
tmeet meeting list

## 创建会议（duration 单位为分钟）
tmeet meeting create --subject "周报评审" --start "2026-04-11 15:00" --duration 60

## 取消会议
tmeet meeting cancel --meeting-id <meeting_id>
```

## 使用说明

- tmeet CLI 已通过连接器安装和认证
- 所有命令通过 Bash 工具执行
````

## 5. 提交前自查

**通用**：`source` 为 kebab-case 且全局唯一；有中英文描述和示例；图标已提供；任何文件中都没有真实 Token、密钥；用到带版本标记的字段已声明 `minWorkbuddyVersion`。

**CLI 方案**：

- CLI 已发布，至少支持 macOS 和 Linux；用 npm / pip 的已声明 `runtime` 并验证不会写入用户系统全局环境。
- `cli.json` 的 `init` / `auth` / `unAuth` / `status` 在 darwin / linux / win32 上都测过；Skill 覆盖所有命令。
- 集成测试五项：全新环境 init → auth → 浏览器授权 → status 已认证（5 分钟内）；已认证时 status 直接通过、跳过 auth；unAuth 后 status 未认证；重启 WorkBuddy 后 status 仍已认证；token 过期后 status 未认证、重新 auth 可完成。

**MCP 方案**：MCP Server 已部署并稳定可达；`mcp.json` 只有一个 Server、远程用 HTTPS；`server-side` 已填 `server_auth` 并完成加白；`token` 模式的每个 `${VAR}` 都对应 `fields[].key`、敏感字段为 `password`、配了 `docUrl`、`minWorkbuddyVersion` 不低于 `4.23.0`。

## 6. 审核、发布与更新

自查完成后，把连接器目录打包提交审核。审核通过后转为待发布状态，点击发布即上架连接器市场。上线后要更新：修改文件、递增 `version`，重新提交审核。

## 版本兼容性

不同客户端版本支持的字段不同。用到较新字段时，用 `minWorkbuddyVersion` 声明最低版本：低于该版本的客户端，从未启用过的**不展示**，已启用过的**置灰**并提示升级。`maxWorkbuddyVersion` 用于运营侧紧急下架，高于它的客户端置灰提示「暂不可用」。

| 字段 / 能力 | 最低版本 |
| --- | --- |
| `type: "cli"`、`auth_mode: "server-side"`、`unAuth` / `statusMatch` / `authUrlDomain`、`description_zh` / `description_en` | 基础（≤4.20.0） |
| CLI `runtime` / `npmRegistry` / `env`、`authWaitForExit` / `authQrModal` | 4.22.0 |
| `authSuppressBrowser` | 4.22.8 |
| `minWorkbuddyVersion` / `maxWorkbuddyVersion` | 4.22.12 |
| `mcpServers[].cwd` / `disabledTools` | 4.22.15 |
| `auth_mode: "token"` + `token-schema.json` | 4.23.0 |
| `name_zh` / `name_en`、`examples_zh` / `examples_en`、`statusMatchJson` / `versionCheck` / `npmRegistries`、多步 `auth` + `skipIf`、`server_auth` | 4.24.0 |
| `authDeviceFlow`、CLI `runtime.type: "python"`、`mcpServers[].runtime` / `npmRegistry` / `npmRegistries` / `staticEnv` / `staticHeaders` | 5.0.0 |
| `name_map` / `description_map` | 5.2.0 |

多个特性取**最高**版本。例如同时用了 `token` 模式（4.23.0）和 `authDeviceFlow`（5.0.0），就声明 `"minWorkbuddyVersion": "5.0.0"`。

更多细节见官方文档：[连接器](https://open.workbuddy.cn/docs/connector)
