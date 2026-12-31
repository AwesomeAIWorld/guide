---
title: CLI + Skill Integration and Release
---

# CLI + Skill Integration and Release

After reading this, you'll be able to turn an existing command-line tool into a WorkBuddy connector: write `cli.json`, make `auth` / `status` / `unAuth` follow WorkBuddy's scheduling rules, submit against the checklist, and declare version compatibility.

Once users install a CLI connector, WorkBuddy installs the CLI, schedules authentication, and the AI interacts with your app by running commands.

## 1. What the CLI must support

| Requirement | Description |
| --- | --- |
| Cross-platform | At least macOS (darwin) and Linux; Windows recommended |
| Install | Standard package manager or official install script; declare `runtime` if you use npm / pip |
| Auth | Command-line auth (OAuth browser redirect or token input), with credentials persisted and managed by the CLI itself |
| Status check | A side-effect-free `status` command that reads the CLI's own persisted login state |
| Output | Structured output recommended (JSON first); clear error messages and exit codes |

## 2. Write cli.json

Using Tencent Meeting's `tmeet` as the example:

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

| Field | Required | Min version | Description |
| --- | --- | --- | --- |
| `init.{platform}` | Yes | Base | Install command per platform; `platform` is `darwin` / `linux` / `win32` |
| `auth` | Optional | Base | Auth command; an object of platform commands for one step, an array for multiple steps (v4.24.0) |
| `unAuth.{platform}` | Yes | Base | Logout command |
| `status.{platform}` | Yes | Base | Auth status command |
| `statusMatch` | Optional | Base | Text (regex) that `status` output contains when authenticated; mutually exclusive with `statusMatchJson` |
| `statusMatchJson` | Optional | v4.24.0 | JSON match on `status` output, higher priority |
| `authUrlDomain` | Optional | Base | Only extract auth URLs on this domain |
| `env` | Optional | v4.22.0 | Env vars injected when running commands; supports `$HOME` / `${HOME}` |
| `runtime` | Optional | Node v4.22.0; Python v5.0.0 | `{ "type": ..., "version"?: string }`, where `type` is `"node"` or `"python"` |
| `npmRegistry` / `npmRegistries` | Optional | v4.22.0 / v4.24.0 | npm mirrors, node runtime only |
| `versionCheck` | Optional | v4.24.0 | Re-run `init` to upgrade when below `minVersion` |
| `authWaitForExit` / `authQrModal` | Optional | v4.22.0 | See auth behavior variants below |
| `authSuppressBrowser` | Optional | v4.22.8 | WorkBuddy doesn't open the browser; the CLI does |
| `authDeviceFlow` | Optional | v5.0.0 | OAuth 2.0 Device Flow (RFC 8628); mutually exclusive with `authQrModal` |

### Runtime and credential ownership

With `runtime` declared, WorkBuddy prepares a managed Node.js or Python and keeps npm global installs and the pip virtual environment in directories it manages; later `auth` / `status` / `unAuth` commands get the configured `PATH` / `VIRTUAL_ENV`.

- Node: `init` can use `npm install -g`, but don't assume it writes to the user's system-wide npm directory or relies on their `~/.npmrc`.
- Python: prefer `python -m pip install`; don't use `pip install --user`.
- Never hard-code WorkBuddy client paths in commands or `env`; they change between versions.

::: warning The CLI owns its credentials
WorkBuddy only runs `auth` / `status` / `unAuth`; it doesn't define, migrate, or clean up CLI credential files. `auth` must persist the login state itself; `status` reads its own persisted state; `unAuth` revokes or deletes its own tokens and auth files. Don't store credentials in the npm / pip install directories. The CLI approach has **no** user form; if users must type a token, use the MCP approach's `token-schema.json`, or do interactive / browser auth inside `auth`.
:::

### Multi-step auth and behavior variants

When auth needs several commands in sequence (e.g. Feishu lark-cli runs `config init` before `auth login`), make `auth` an array; each step can have `skipIf` (run it first; exit 0 skips the step):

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

Multi-step mode doesn't support `authQrModal`. By default, once `auth` prints a URL WorkBuddy opens the system browser and immediately kills the child process. These fields change that:

| Field | Behavior | Use case |
| --- | --- | --- |
| `authWaitForExit: true` | Don't kill the child; wait for the CLI to exit (timeout extended to 5 minutes) | CLI blocks after printing the URL waiting for a scan (e.g. wecom-cli) |
| `authQrModal: true` | Show the URL in WorkBuddy's embedded modal | The URL is itself a QR authorization page (e.g. WeCom QR) |
| `authSuppressBrowser: true` | WorkBuddy doesn't open the browser | The CLI calls the system `open` itself (e.g. notion CLI) |

Device Flow example (the CLI prints a verification URL to stdout, WorkBuddy shows a device-code modal, and the CLI polls for the token itself):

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

## 3. Make auth / status / unAuth follow the rules

Scheduling flow: `init` installs → `auth` prints the auth URL (WorkBuddy opens the browser and kills the child) → `status` is polled every 3 seconds → `unAuth` logs out. After a WorkBuddy restart only `status` is checked, never `auth`, so token persistence must survive restarts.

| Command | Requirement | Timeout |
| --- | --- | --- |
| `init` | Install the CLI | 5 minutes |
| `auth` | Print a full `https://` URL within 10 seconds, separated by whitespace and not wrapped in quotes or angle brackets; don't just open a browser without printing the URL; don't wait for interactive input (no TTY, it hangs); don't rely on the child staying alive to receive callbacks | 10 seconds |
| `status` | Return `0` when authenticated, non-zero otherwise; if `statusMatch` is set, stdout + stderr must also match; no side effects, callable every 3 seconds, reads the persisted token | 10 seconds |
| `unAuth` | Clear the local token and remote session, return `0` on success, idempotent (fine when not logged in) | 30 seconds |
| Auth polling | Total time to wait for the user to finish browser authorization | 5 minutes |

Because the `auth` child gets killed, it can't receive the OAuth callback itself. Pick one:

| Option | How |
| --- | --- |
| A Background daemon | `auth` starts a long-running process to listen for the callback and exits immediately |
| B Device Code Flow (recommended) | Use RFC 8628; the CLI polls the token endpoint itself. Configuring `authDeviceFlow` (v5.0.0+) keeps WorkBuddy from killing the child |
| C Server-side storage | The callback hits your server, and the CLI polls your server for the token |

## 4. Write the Skill and metadata

For CLI connectors, `connector-meta.json` must set `"type": "cli"`:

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

`skills/tmeet-skill/SKILL.md` describes command usage:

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

## 5. Self-check before submitting

**General**: `source` is kebab-case and globally unique; Chinese and English descriptions and examples present; icon provided; no real tokens or keys in any file; `minWorkbuddyVersion` declared if you use versioned fields.

**CLI connectors**:

- The CLI is released and supports at least macOS and Linux; if it uses npm / pip, `runtime` is declared and verified not to write to the user's global npm / Python environment.
- `init` / `auth` / `unAuth` / `status` in `cli.json` are tested on darwin / linux / win32; the Skill covers every command.
- Five integration tests: fresh environment init → auth → browser authorization → status authenticated (within 5 minutes); when already authenticated, status passes and auth is skipped; after unAuth, status is unauthenticated; after restarting WorkBuddy, status is still authenticated; after the token expires, status is unauthenticated and auth can be redone.

**MCP connectors**: the MCP server is deployed and reliably reachable; `mcp.json` has a single server and uses HTTPS remotely; `server-side` has `server_auth` filled in and the allowlist done; in `token` mode every `${VAR}` maps to a `fields[].key`, sensitive fields are `password`, `docUrl` is set, and `minWorkbuddyVersion` is at least `4.23.0`.

## 6. Review, release, and updates

After the self-check, zip the connector folder and submit it for review. Once approved it becomes "pending release"; click publish to list it in the connector market. To update after launch, change the files, bump `version`, and resubmit for review.

## Version compatibility

Client versions support different fields. When you use newer fields, declare the minimum version with `minWorkbuddyVersion`: older clients **won't show** the connector if it was never enabled, and **gray it out** with an upgrade prompt if it was. `maxWorkbuddyVersion` is for emergency takedowns by operations; clients above it gray it out as "temporarily unavailable".

| Field / capability | Min version |
| --- | --- |
| `type: "cli"`, `auth_mode: "server-side"`, `unAuth` / `statusMatch` / `authUrlDomain`, `description_zh` / `description_en` | Base (≤4.20.0) |
| CLI `runtime` / `npmRegistry` / `env`, `authWaitForExit` / `authQrModal` | 4.22.0 |
| `authSuppressBrowser` | 4.22.8 |
| `minWorkbuddyVersion` / `maxWorkbuddyVersion` | 4.22.12 |
| `mcpServers[].cwd` / `disabledTools` | 4.22.15 |
| `auth_mode: "token"` + `token-schema.json` | 4.23.0 |
| `name_zh` / `name_en`, `examples_zh` / `examples_en`, `statusMatchJson` / `versionCheck` / `npmRegistries`, multi-step `auth` + `skipIf`, `server_auth` | 4.24.0 |
| `authDeviceFlow`, CLI `runtime.type: "python"`, `mcpServers[].runtime` / `npmRegistry` / `npmRegistries` / `staticEnv` / `staticHeaders` | 5.0.0 |
| `name_map` / `description_map` | 5.2.0 |

With several features, use the **highest** version. For example, `token` mode (4.23.0) plus `authDeviceFlow` (5.0.0) means `"minWorkbuddyVersion": "5.0.0"`.

More details in the official docs (Chinese): [Connectors](https://open.workbuddy.cn/docs/connector)
