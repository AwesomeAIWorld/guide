---
title: 自托管并让桌面端连上
---

# 自托管并让桌面端连上

读完这篇，你能用 Docker Compose 跑起自己的 Multica 服务、登录建好工作区、把干活的电脑接进来，并让桌面端改连你的实例。

自托管分两部分：**Multica 服务**（网页、API 和 PostgreSQL，跑在一台装了 Docker 的机器上）和**执行电脑**（跑守护进程和 AI 编程工具，也就是开发者实际工作的电脑）。两者可以是同一台机器，也可以分开。自托管只替代 Multica Cloud 那一部分。

## 1. 准备服务器

运行服务的机器需要：

- Docker Engine 或 Docker Desktop，并且 `docker compose` 可用（需要 Compose v2，不支持旧的 `docker-compose` v1）
- Git、Make、curl 和 OpenSSL
- 端口 `3000` 和 `8080` 空闲

先确认 Docker 正常：

```bash
docker info
docker compose version
```

执行电脑上要至少装好并登录一款 AI 编程工具，例如 Claude Code、Codex 或 Cursor。

## 2. 启动 Multica

```bash
git clone --depth 1 https://github.com/multica-ai/multica.git
cd multica
make selfhost
```

第一次运行会生成 `.env` 和随机密钥、拉取镜像、创建数据卷并启动三个容器，然后轮询健康检查约一分钟。以后再运行 `make selfhost` 会沿用已有的 `.env` 和数据卷，不会重新生成密钥。

## 3. 确认服务就绪

```bash
docker compose -f docker-compose.selfhost.yml ps --all
curl -fsS http://localhost:8080/readyz
```

`postgres` 应显示 `healthy`，`backend` 和 `frontend` 在运行。`/readyz` 应返回：

```json
{"status":"ok","checks":{"db":"ok","migrations":"ok"}}
```

数据库迁移由 backend 容器每次启动时自动执行，不需要手动跑。

## 4. 登录并创建工作区

本机访问直接打开 `http://localhost:3000`，输入邮箱请求验证码。

默认没有配置邮件服务，验证码要从 backend 日志里找：

```bash
docker compose -f docker-compose.selfhost.yml logs backend \
  | grep "Verification code"
```

日志里会有一行类似 `[DEV] Verification code for you@example.com: 123456`。填入验证码，创建第一个工作区。配好 Resend 或 SMTP 后，验证码会改为发邮件。

## 5. 想从外网访问

Docker Compose 只把 `3000` 和 `8080` 绑定到 `127.0.0.1`。

::: warning 注意
不要改成 `0.0.0.0` 直接暴露到公网，应该用带 HTTPS 的反向代理。
:::

以两个域名为例（`app.example.com` 放网页，`api.example.com` 放 API 和守护进程连接），先在 `.env` 里写上公开地址：

```bash
FRONTEND_ORIGIN=https://app.example.com
MULTICA_APP_URL=https://app.example.com
MULTICA_PUBLIC_URL=https://api.example.com
```

再配好 DNS，用 Caddy 等反向代理转发本地端口，记得要转发 WebSocket。完整的 Caddy 配置（包括单域名的写法）见官方的 [Self-host quickstart](https://multica.ai/docs/self-host-quickstart)。

改完 `.env` 后用 `up -d` 重建容器：

```bash
docker compose -f docker-compose.selfhost.yml up -d
```

::: warning 注意
`docker compose restart` 只是重启现有容器，不会重新读取 `.env`。改了配置一定要用 `up -d`。
:::

## 6. 接入执行电脑

以下命令在**跑 AI 编程工具的电脑**上执行，不一定是跑 Docker 的那台。

::: warning 注意
运行会以启动守护进程的那个系统用户的全部权限执行，能读写该用户能读写的一切。建议用专门的 Unix 用户、容器或虚拟机来跑守护进程，不要用你的个人账号。
:::

先安装 CLI（macOS / Linux）：

```bash
curl -fsSL https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.sh | bash
```

Windows 在 PowerShell 里：

```powershell
irm https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.ps1 | iex
```

服务就在这台电脑上：

```bash
multica setup self-host
```

服务在另一台机器上，填上一步配置的两个地址：

```bash
multica setup self-host \
  --server-url https://api.example.com \
  --app-url https://app.example.com
```

CLI 会先检查 `<server-url>/health`，通过了才保存地址；检查失败，原有配置不受影响。通过 SSH 操作时加 `--remote`，在能打开网页的设备上批准登录，再把代码粘回终端。

确认连接：

```bash
multica daemon status
```

应看到 `Daemon: running`、`Agents` 里列出这台电脑上的 AI 编程工具、`Workspaces` 大于 `0`。回到 Multica，运行时列表里出现在线的运行时后，就可以创建智能体并派出第一个 Issue，步骤同 [创建智能体，派出第一个任务](./03-first-task)。

## 7. 让桌面端连上自托管

桌面端默认连 Multica Cloud。要改连你的实例，在用户主目录的 `.multica` 文件夹里新建 `desktop.json`：

```json
{
  "schemaVersion": 1,
  "apiUrl": "https://api.example.com"
}
```

文件位置：

- macOS：`/Users/<you>/.multica/desktop.json`
- Linux：`/home/<you>/.multica/desktop.json`
- Windows：`C:\Users\<you>\.multica\desktop.json`

Windows 上用记事本容易存成 `desktop.json.txt`，PowerShell 重定向又可能写出读不了的编码，建议在 PowerShell 里一步生成：

```powershell
$dir = "$env:USERPROFILE\.multica"
New-Item -ItemType Directory -Force $dir | Out-Null
$json = @'
{
  "schemaVersion": 1,
  "apiUrl": "https://api.example.com"
}
'@
[System.IO.File]::WriteAllText("$dir\desktop.json", $json)
```

保存后**重启桌面端**，文件只在启动时读取一次。

::: tip 怎么判断有没有生效
- 桌面端还显示 Cloud 地址、也没有报配置错误：说明没找到文件，检查目录和文件名是否正好是 `desktop.json`。
- 桌面端报配置错误：找到了文件但内容不对（JSON、版本号或网址）。

删掉这个文件再重启，就回到默认的 Cloud。
:::

几点补充：

- 这**不是** CLI 的 `~/.multica/config.json`，键名也不同（CLI 用 `server_url`，桌面端用 `apiUrl`）。改 `config.json` 不会影响桌面端连哪里。
- 一般只写 `apiUrl` 就够了。网页和 API 不在同一域名、WebSocket 单独部署，或者主机名不是 `api.` 开头的三段式时，再额外写 `appUrl` 和 `wsUrl`。
- 远程实例没上 HTTPS 或没有转发 WebSocket，桌面端连不上。

## 8. 日常维护与升级

在 `multica` 仓库目录里：

```bash
docker compose -f docker-compose.selfhost.yml ps          # 查看状态
docker compose -f docker-compose.selfhost.yml logs -f backend   # 看日志
docker compose -f docker-compose.selfhost.yml down        # 停止，保留数据
```

::: warning 注意
`down` 会保留数据卷，加上 `-v` 会连数据库一起删掉。除非你想清空实例，否则不要运行 `docker compose down -v`。
:::

升级步骤：

1. 运行 `grep MULTICA_IMAGE_TAG .env`。如果钉死了某个版本号，先改成 `latest` 或你要的版本，否则后面的命令什么也升级不了，而且不会报错。
2. 备份数据库（迁移只能向前）：

   ```bash
   docker compose -f docker-compose.selfhost.yml exec -T postgres \
     pg_dump -U multica multica > multica-backup.sql && gzip multica-backup.sql
   ```

3. 拉新镜像并重建容器：

   ```bash
   cd multica
   git pull --ff-only
   make selfhost
   ```

4. 用 `curl -sS http://localhost:8080/readyz` 确认返回 HTTP 200 且两项检查都是 `ok`。要看 `/readyz`，不要只看 `/health`，后者不检查数据库和迁移。

更多细节见官方文档：[Self-host quickstart](https://multica.ai/docs/self-host-quickstart)
