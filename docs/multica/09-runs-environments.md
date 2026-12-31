---
title: 查看、停止与重试运行，启动开发环境
---

# 查看、停止与重试运行，启动开发环境

读完这篇，你能看懂智能体每次干活的进度和记录，会停止、改派、重试运行，也能让智能体把开发服务器跑起来、在 Issue 侧栏里直接打开。

智能体每开始一次工作，Multica 就创建一条**运行**（Run）。一个 Issue 可以有很多次运行：换人做、失败后重跑，都会新增一条记录，旧记录不会被覆盖。

::: tip 运行完成 ≠ Issue 完成
运行显示 `completed` 只代表这一次执行正常结束，不代表目标已经达成。Issue 做没做完，看 Issue 的状态。
:::

## 1. 查看运行进度

1. 打开 Issue，看右侧栏的 **Execution log**。进行中的运行固定在最上面，下面 **Latest** 列出最近结束的 3 次；更早的点 **Open timeline**。
2. 没看到右侧栏？点 Issue 顶部的面板按钮（快捷键 `⌘/` / `Ctrl+/`）。窄窗口下它默认收起。
3. 在某一行点 **View transcript**，能看到智能体的消息、工具调用和报错。运行还在进行时，内容会实时追加；**Newest first** 可以切换顺序。

![运行记录（transcript）：状态时间线、智能体总结和每次工具调用](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/task-transcript.1gk_yfee67ln7.webp)

智能体工作时，Issue 顶部还会出现类似 “Engineer is working” 的状态条，悬停即可看到进行中的运行。**Open timeline** 打开的 **Runs** 对话框会汇总 **Spent**、**Tokens**、**Agent time**（费用是估算值）。

常见状态：

| 状态 | 含义 |
| --- | --- |
| `queued` | 等运行时领取 |
| `waiting_local_directory` | 启动前在等本地目录或执行槽位 |
| `running` | AI 编程工具正在执行 |
| `completed` / `failed` / `cancelled` | 正常结束 / 出错或中断 / 被手动停止 |

## 2. 停止或改派运行

- **停止**：在 **Execution log** 里停止排队中、启动中、等待本地目录或正在工作的运行。
- **改派**：运行还在 `queued` 时，点 **Switch agent** 直接交给另一个智能体，不用取消再重新 @。候选按 **Available now**、**Busy (will still queue)**、**Offline** 分组。已经开始的运行不能改派。

::: warning 注意
改 Issue 的负责人或状态，**不会**停止已经开始的运行，要中断请到 **Execution log** 里停止。删除 Issue 会取消它所有进行中的运行。
:::

## 3. 重试失败的运行

运行时短暂离线、守护进程重启、网络中断这类临时故障，Multica 会自动重试（普通运行默认最多跑 2 次，工具网络中断最多 3 次）。凭证过期、额度用完、配置错误这类问题不会自动重试，要先解决原因再手动重试。

手动重试：

1. 在 **Execution log** 里找到失败或已取消的那一行，点重试按钮。
2. 重试用的是**当时执行这次运行的智能体**，即使 Issue 后来换了负责人也一样。
3. 已经写入本地目录的文件会尽量保留；条件允许时还会接着原来的会话继续。

也可以用 CLI：

```bash
multica issue runs <issue-id> --full-id
multica issue rerun-task <run-id>
```

加 `--fresh` 会用全新会话重跑原请求（不带之前的对话）。重跑前，把进度和下一步写进 Issue 描述或评论，新会话才找得到。

看到失败原因时，可以先对照这几条：

| 原因 | 怎么办 |
| --- | --- |
| `runtime_offline` | 让运行时恢复在线后重试 |
| `local_directory_missing` | 项目关联的本地文件夹被删或被移走了，恢复到原路径后重试 |
| `timeout` / `iteration_limit` | 缩小 Issue 范围 |
| `agent_blocked` | 智能体说卡住了，按它评论里要的补充信息 |
| `agent_error.provider_auth_or_access` | 检查工具账号登录、API Key 和权限 |
| `agent_error.provider_quota_limit` | 充值或换账号 |
| `agent_error.model_not_found_or_unavailable` | 在智能体设置里换一个可用模型 |
| `agent_error.runtime_missing_executable` | 重新安装对应的 AI 编程工具 |

## 4. 运行一直在排队？

- **运行时离线**：排队的运行不会跑到别的电脑上，会一直等这台机器恢复。到 **Runtimes** 页面确认电脑和对应工具在线，或运行 `multica daemon status` 检查。
- **并发满了**：一个守护进程默认最多同时跑 20 次运行，每个智能体最多 6 次。单个智能体的并发在智能体设置里调；运行时的上限在它详情页的 **Concurrency** 里调。等得越久的运行优先级越高，不会被新来的一直插队。

## 5. 启动开发环境

智能体改 Web 应用时，Issue 侧栏的 **Environments** 区域会列出这条 Issue 的运行启动的服务，按机器分组，点 **Open** 就能打开，**Copy URL** 复制地址。

![Issue 侧栏：关联的 PR 卡片和正在运行的 Environments](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/multica/tutorial-issue-pr-and-env.1zaqgmqvk9q4t.webp)

### 不用配置：自动识别

在 macOS 和 Linux 上，守护进程会自动发现运行目录里正在监听端口的服务并列出来。但它会随运行结束一起停掉，也没有日志、不能重启。

### 想长期可用：在仓库里声明

1. 在仓库根目录新建 `.multica/environments.toml` 并提交到运行会检出的分支。以 Vite 为例：

   ```toml
   [environments.web]
   label = "Web app"
   start = "npm ci && npx vite --port $MULTICA_PORT --strictPort"
   ttl = "24h"
   ```

   端口一律用 `$MULTICA_PORT`，不要写死；运行的检出里没有装依赖，所以安装命令要写进 `start`。服务要留在前台运行，不要用 `docker compose up -d` 这类会脱离的写法。
2. 让智能体在运行里执行 `multica env start web`。命令会等服务就绪后打印地址；环境在运行结束后继续跑，直到 `ttl` 到期（默认 `24h`）。
3. 之后成员可以在侧栏点 **Environments** 旁的 **+** 启动；在环境的 **More actions** 菜单里 **Stop**、**Restart**、**View logs**。

不想自己写？直接在 Issue 里交代智能体：

> Add a `.multica/environments.toml` so this repository's web app can be started with `multica env start`. Start it once to check it works, then open a PR.

::: warning 注意
- `multica env` 命令只能在智能体运行里用，在你自己的终端执行会报 `MULTICA_DAEMON_PORT not set`。你自己启停请用侧栏。
- 环境暂不支持 Windows。
- 链接默认是 `localhost`，只能在跑环境的那台机器上打开。如需局域网访问，可用 `MULTICA_ENV_PUBLIC_HOST=devbox.lan multica daemon restart` 重启守护进程；但这样能访问到那台机器的人都能打开服务，只在可信网络里用。
:::

## 6. 释放磁盘空间

每次运行在工作目录根（默认 `~/multica_workspaces`）下有自己的目录，守护进程会定期按规则清理。想手动处理：

```bash
multica daemon disk-usage
multica daemon gc --dry-run
```

先用 `--dry-run` 预览，确认后去掉它执行。桌面端也可以在 **Settings → Storage** 里操作，见[桌面端技巧](./10-desktop)。

::: warning 注意
到期清理仍可能丢掉本地改动。想保留的提交请及时推送，其他文件复制到运行目录之外。
:::

更多细节见官方文档：[Runs](https://multica.ai/docs/tasks)、[Environments](https://multica.ai/docs/environments)
