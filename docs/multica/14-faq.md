---
title: 常见问题与排障
---

# 常见问题与排障

读完这篇，你能先判断问题出在哪一层，再按症状对号入座，解决连不上、任务不开始、工具起不来、Windows 误报等常见问题。

## 先跑这几条命令

问题通常出在四层之一：Multica 服务、守护进程、运行时、AI 编程工具。下面几条命令一般就能暴露出第一个有意义的错误：

```bash
multica version
multica auth status
multica daemon status --output json
multica daemon logs --lines 100
```

自托管的话再查一下服务：

```bash
curl -i https://api.example.com/health
curl -i https://api.example.com/readyz
```

`/health` 只说明 API 进程在响应，`/readyz` 还会检查数据库和迁移。

::: tip 提交问题前
附上报错、相关日志、CLI 版本和操作系统，并删掉令牌、邮箱等敏感信息。
:::

## 守护进程连不上

常见原因：

- CLI 没登录，或这台机器上保存的令牌过期了。
- 守护进程连到了错误的 Multica 服务。
- 执行电脑访问不到 API，被 DNS、TLS 或防火墙拦住了。
- 当前账号已经不是目标工作区的成员。
- 这台机器上没有装任何支持的 AI 编程工具，守护进程无法启动。

先重新登录并重启守护进程：

```bash
multica login
multica daemon restart
```

自托管时，要在**执行电脑上**访问 API 的 `/health`，在服务器上测是发现不了执行电脑那边的 DNS、TLS 或防火墙问题的。要改地址就重新运行 `multica setup self-host`，用 `multica config show` 可以查看当前配置的 `server_url`。

## `multica setup self-host` 说服务器不可达

CLI 会给 `GET <server-url>/health` 两秒时间，最终必须是 HTTP 200，且返回包含 `"status":"ok"` 的 JSON。网关返回的登录页即使是 200 也通不过。在跑 CLI 的电脑上检查：

```bash
curl -iL --max-time 2 https://api.example.com/health
```

拿到的是 HTML 或 404，就检查反向代理有没有把 `/health` 转给 8080 端口的 backend，参见 [自托管并让桌面端连上](./13-self-host)。

## `multica login` 报 TLS 握手超时

浏览器里登录已经完成，CLI 却报 “Sign-in did not complete” 或 “TLS handshake timed out”，而 curl 或浏览器能正常连接。原因是 CLI 默认发出的 TLS 握手包较大，有些安全软件、VPN、路由器或防火墙会丢弃它。

用下面的方式重试确认（macOS / Linux）：

```bash
GODEBUG=tlsmlkem=0 multica --debug login
```

Windows PowerShell：

```powershell
$env:GODEBUG = 'tlsmlkem=0'
multica --debug login
```

如果这样能成功，运行 `multica config set disable_tls_mlkem true`，再重启守护进程或桌面端。桌面端内置的守护进程要加 `--profile desktop-<host>`（对应 `~/.multica/profiles/` 下它的文件夹）。根本解决办法是更新或调整那个丢包的网络设备或软件。

## 报 `x509: certificate signed by unknown authority`

curl、git、浏览器都正常，只有 `multica` 命令报证书错误。通常是中间有代理（公司代理，或某些 AI 编程工具自带的本地代理）用自己的 CA 重新签发了 HTTPS 流量。

解决：把该 CA 的 PEM 文件路径永久设置为运行 CLI 和守护进程那个用户的环境变量 `MULTICA_CA_BUNDLE`，然后重启守护进程或桌面端。Windows 上可以运行：

```powershell
[Environment]::SetEnvironmentVariable('MULTICA_CA_BUNDLE', 'C:\path\to\proxy-ca.pem', 'User')
```

再新开一个终端。证书校验仍然开启，这个文件是在系统证书之外额外信任的。在 Windows 和 macOS 上，如果工具已经把代理 CA 写进了 `SSL_CERT_FILE`，CLI 会自动信任，不用额外设置。

## Issue 一直不开始

打开 Issue 的**执行日志**，看运行当前状态。

如果是 `queued`（在等运行时领取），按顺序检查：

1. 智能体绑定的运行时在线吗？
2. 运行时检测到智能体配置的那款 AI 编程工具了吗？
3. 智能体还有并发余量吗？默认一个智能体最多同时跑 6 个运行。
4. 守护进程还有全局执行容量吗？单个守护进程最多同时执行 20 个。

到上限时新运行会排队，直到有运行结束。运行时离线期间运行也会继续排队，不会因为等待太久立刻失败。如果运行时属于同事，请对方把机器重新上线。

运行时列表里缺了预期的工具：先确认这款工具在**同一个系统账号和同样的 `PATH`** 下能运行且已登录，再执行 `multica daemon restart`。

如果是 `waiting_local_directory`，说明它在等本地目录或空闲执行槽位。先确认提示里占用目录的那个运行是否还在执行；确实卡住了，就从它的执行日志里停掉，或换一个本地目录。

## AI 编程工具起不来

守护进程在线不代表工具本身能用。打开运行的详细记录，重点看：

- 工具有没有完成登录；
- API key、额度或模型权限是否可用；
- 智能体选的模型和思考强度工具是否支持；
- 本地工作目录是否存在且可写；
- 智能体的自定义参数或环境变量是否有效。

最直接的办法：在执行电脑的终端里直接运行同一款工具。它自己都起不来，就先修好登录或配置，再从执行日志里重试运行。

## macOS 上工具在终端能用，在桌面端却超时

多半是代理问题。从 Dock 启动桌面端时，不会加载你 shell 里 export 的代理变量。

给对应智能体加上它的工具需要的代理环境变量，例如 `HTTPS_PROXY=http://127.0.0.1:7897`（换成你实际的代理地址）。如果 Multica 本身也部署在本地，把 `localhost,127.0.0.1,::1` 加进 `NO_PROXY`。改完后新开一次运行生效。这些设置只作用于该智能体的工具进程，不影响守护进程本身。

## CLI 更新报 permission denied

`multica update`、**Runtimes** 页面上的 **Update** 或自动更新报 `permission denied`，是因为你的用户没有 CLI 所在目录的写权限（早期安装脚本用 `sudo` 装到了 `/usr/local/bin`）。

只有你自己用这个 CLI 的话，等运行中的任务结束后把它挪到主目录：

```bash
mkdir -p ~/.local/bin
sudo mv "$(command -v multica)" ~/.local/bin/multica
export PATH="$HOME/.local/bin:$PATH"
multica daemon restart
```

并把 `export` 那行加进 `~/.bashrc` 或 `~/.zshrc`。多个账号共用这个 CLI 的话，保持原位，请管理员重新运行安装脚本原地升级。

## 自托管：评论和状态不再实时刷新

运行照常进行，但评论和状态变化不再实时出现，通常是 WebSocket 没连上。在浏览器开发者工具的 **Network → WS** 里看 `/ws` 连接，并检查：

- `FRONTEND_ORIGIN` 是否和浏览器实际打开的地址一致；
- HTTPS 页面是否走 `wss://`；
- 反向代理是否转发了 WebSocket Upgrade 请求；
- 浏览器登录是否已过期。

另外，守护进程的长连接走的是 `/api/daemon/ws`，也要转给 backend。改了 `.env` 记得用 `docker compose -f docker-compose.selfhost.yml up -d` 重建容器。

## 自托管：收不到验证码

查 backend 启动日志，看用的是哪种邮件方式：

```bash
docker compose -f docker-compose.selfhost.yml logs backend \
  | grep "EmailService:"
```

- **DEV mode**：不发邮件，验证码和邀请链接写在 backend 日志里。
- **Resend**：确认 API key 有效、发件域名已验证。
- **SMTP**：确认主机、端口、账号和发件地址，看错误日志判断卡在连接、TLS、认证还是投递哪一步。

## Windows Defender 把 Multica 当成病毒

Windows 安全中心报 `Trojan:Script/Wacatac.B!ml` 之类的威胁并隔离了文件，通常是桌面端内置的 CLI（`multica.exe`）。这是误报：`!ml` 表示判定来自机器学习启发式，而 Multica 的 Windows 版本目前还没有代码签名。

想自己核实，可以把安装包的 SHA256 与 [GitHub 最新发布](https://github.com/multica-ai/multica/releases/latest) 里的 `checksums.txt` 对比：

```powershell
Get-FileHash .\multica-cli-<version>-windows-amd64.zip -Algorithm SHA256
```

处理步骤：

1. **恢复文件**：Windows 安全中心 → *病毒和威胁防护* → *保护历史记录* → 选中 Multica 那一条 → *操作* → *还原*。
2. **添加排除项**：*病毒和威胁防护* → *管理设置* → *排除项* → *添加排除项* → *文件夹*，两个都要加：
   - `%LOCALAPPDATA%\Programs\@multicadesktop`
   - `%APPDATA%\Multica`

   只排除安装目录不够：内置 CLI 丢失时，桌面端会下载替代文件到 `%APPDATA%\Multica\bin`，不排除的话它又会被隔离，陷入循环。
3. **向微软报告误报**：在 [Microsoft Security Intelligence](https://www.microsoft.com/en-us/wdsi/filesubmission) 提交，选择 *Software developer* 和 *Incorrectly detected as malware*。

::: warning 注意
只有当你是从 [官方下载页](https://multica.ai/download) 或 GitHub Releases 安装、且校验和一致时，才添加这些排除项。排除项会关闭该文件夹的实时保护。
:::

## 日志在哪里

| 组件 | 查看方式 |
| --- | --- |
| 守护进程 | `multica daemon logs --lines 100` |
| 实时跟踪守护进程日志 | `multica daemon logs --follow` |
| 默认配置的日志文件 | `~/.multica/daemon.log` |
| 启动或崩溃日志 | `~/.multica/daemon.err.log` |
| 自托管 backend | `docker compose -f docker-compose.selfhost.yml logs -f backend` |

别凭猜测打开日志文件，旧日志看起来也很正常。`multica daemon logs` 会先打印它实际读取的绝对路径。想直接观察启动过程，可以前台运行：

```bash
multica daemon stop
multica daemon start --foreground
```

还是解决不了，可以到 [GitHub Issues](https://github.com/multica-ai/multica/issues) 搜索或提交问题。

更多细节见官方文档：[Troubleshooting](https://multica.ai/docs/troubleshooting)
