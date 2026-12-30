---
title: 用 CLI 管理工作区和 Issue
---

# 用 CLI 管理工作区和 Issue

读完这篇，你能在终端里装好 Multica CLI、登录、切换工作区，并完成查看、创建、指派 Issue，评论，以及停止或重试运行等日常操作。

::: tip 先说一句
CLI 既负责把本机接成运行时，也能管理工作区、Issue 和智能体。下面只讲常用命令，你装的版本具体支持哪些参数，以各命令的 `--help` 为准。
:::

## 1. 安装 CLI

macOS / Linux：

```bash
curl -fsSL https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.sh | bash
```

装了 Homebrew 也可以：

```bash
brew install multica-ai/tap/multica
```

Windows 在 PowerShell 里运行：

```powershell
irm https://raw.githubusercontent.com/multica-ai/multica/main/scripts/install.ps1 | iex
```

装完确认一下：

```bash
multica version
```

如果终端提示找不到 `multica`，执行安装脚本打印出来的那条 `export PATH` 命令，或者新开一个终端。以后再运行一次安装脚本就是原地升级。

::: tip 桌面端自带的 CLI 不能在终端里用
桌面端内置的 CLI 只服务于它自己管理的运行时。想在终端敲 `multica issue` 这类命令，需要按上面单独安装。
:::

## 2. 首次连接并登录

连 Multica Cloud：

```bash
multica setup
```

连自托管实例（地址换成你自己的）：

```bash
multica setup self-host \
  --server-url https://api.example.com \
  --app-url https://app.example.com
```

`setup` 会保存服务地址、打开浏览器让你登录，然后启动守护进程。完成后检查：

```bash
multica auth status
multica daemon status
```

几种常见情况：

- **只想重新登录**、不想覆盖其他配置：运行 `multica login`。
- **机器上没有浏览器**（SSH、容器、云服务器）：加 `--remote`，如 `multica login --remote`。CLI 会打印一个网址，在任意设备的浏览器里打开、登录并批准，页面会显示一次性代码，粘回终端即可。代码只能用一次，5 分钟内有效。
- **用个人访问令牌登录**：先在网页设置里创建令牌，再运行 `multica login --token`，按提示把令牌粘到终端，这样完整令牌不会留在 shell 历史里。

## 3. 选择工作区

```bash
multica workspace list
multica workspace switch <slug>
```

之后的命令都作用于这个工作区。单条命令想临时换一个，加 `--workspace-id`，或设置环境变量 `MULTICA_WORKSPACE_ID`。

邀请成员：

```bash
multica workspace member invite teammate@example.com
```

## 4. 日常 Issue 操作

查看和搜索：

```bash
multica issue list
multica issue get MUL-123
multica issue search "login failure"
```

创建、改状态、指派给智能体：

```bash
multica issue create --title "Fix login failure"
multica issue status MUL-123 in_progress
multica issue assign MUL-123 --to "Backend Agent"
```

`--to` 会按名称模糊匹配成员、智能体和小队。

评论：

```bash
multica issue comment list MUL-123
multica issue comment add MUL-123 --content "Check the regression tests first"
```

描述或评论比较长时，从文件读入，省去处理换行和引号的麻烦：

```bash
multica issue create --title "Upgrade notes" --description-stdin < notes.md
multica issue comment add MUL-123 --content-stdin < review.md
```

::: warning 注意
在评论里直接写 `@名称` 只是普通文本，不会提及任何人，CLI 只会在 stderr 给出警告。要提及智能体、成员或小队，得用带类型和 ID 的链接写法，例如 `[@Name](mention://agent/<id>)`。
:::

如果已经有一个同项目、同父 Issue 下标题相同的未关闭 Issue，`issue create` 会拒绝并指向那个 Issue；确实要再建一个，加 `--allow-duplicate`。

## 5. 查看、停止和重试运行

```bash
multica issue runs MUL-123
multica issue run-messages <task-id> --issue MUL-123
multica issue cancel-task <task-id> --issue MUL-123
multica issue rerun-task <run-id> --issue MUL-123
```

`rerun-task` 会用原来的智能体和触发上下文重复那次运行。用短任务 ID 时必须同时带 `--issue` 指明所属 Issue。

## 6. 批量修改

同一改动应用到多个 Issue，先加 `--dry-run` 预览：

```bash
multica issue batch update MUL-123 MUL-124 --priority high --add-label QA --dry-run
multica issue batch update MUL-123 MUL-124 --priority high --add-label QA
```

每个 Issue 会单独返回 `updated`、`unchanged` 或 `skipped`（附原因）。有被跳过的，命令以非零状态退出，但成功的改动会保留，只需修正后重试被跳过的那几个。加 `--no-start` 可以只改字段、不启动智能体运行。

::: warning 注意
`multica issue delete` 是永久删除，会一并删掉评论和附件，并取消进行中的运行。不确定时先用 `--dry-run` 看看会删什么。
:::

## 7. 智能体与技能

```bash
multica agent list
multica agent get <agent-id>
multica skill list
multica skill import --url <skill-url>
multica agent skills add <agent-id> --skill-ids <skill-id>
```

`agent list` 不显示智能体的指令和技能描述，要看用 `agent get`。注意 `agent skills set` 会用你给的 ID 整体替换技能列表，没列出的会被移除；只想追加就用 `add`。

## 8. 守护进程与运行时

```bash
multica daemon status
multica daemon restart
multica daemon logs --follow
multica daemon autostart enable

multica runtime list
multica runtime rename <runtime-id> "Office Mac"
multica runtime concurrency <runtime-id> 2
```

`daemon autostart enable` 让当前配置在登录系统时自动启动守护进程；`runtime concurrency` 给整台运行时设置并发上限（1–50，传 `none` 清除）。

## 9. 写脚本时的两个习惯

- **用 JSON 输出**，别去解析给人看的表格：`multica issue list --output json`。
- **Issue 用 `MUL-123` 这样的编号或完整 UUID**，不接受 UUID 短前缀。其他资源的 `list` 一般打印可复制的短 ID，加 `--full-id` 可显示完整 UUID。

## 10. 同时连多个服务：profile

默认配置在 `~/.multica/config.json`。用 `--profile` 可以单独保存另一套服务地址、令牌、默认工作区和守护进程状态：

```bash
multica setup self-host --profile staging \
  --server-url https://api.staging.example.com \
  --app-url https://app.staging.example.com

multica issue list --profile staging
multica config show --profile staging
```

::: warning 注意
CLI 配置文件里存着能以你身份访问 Multica 的令牌，不要提交到代码仓库、贴进日志或发给别人。
:::

更多细节见官方文档：[Using the CLI](https://multica.ai/docs/cli)
