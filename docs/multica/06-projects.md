---
title: 项目、Lead Agent 与工作流
---

# 项目、Lead Agent 与工作流

读完这篇，你能建一个项目、把目标交给自己的 Lead Agent 去拆分和派活，给项目挂上代码仓库，并用工作流让 Issue 按步骤自动交接。

## 什么时候需要项目

项目适合要好几个 Issue 才能完成的目标，比如分阶段交付的功能或一次迁移。一个 Issue 就能说清的活，不需要项目。

在项目里你只说目标和边界，**Lead Agent**（你在这个项目里对话的智能体）会提出方案、把 Issue 分给智能体和小队、跟进进度，需要你拍板或验收时再来找你。你和它的对话只有你能看到；**Overview**、**Issues**、**Activity** 和 **Resources** 对能访问项目的所有人共享。

## 1. 新建项目

1. 打开 **All projects**，点 **New project**。
2. 填标题，并在描述里写下每次运行都该知道的内容：目标、技术边界、交付约定。项目描述会进入项目内每次智能体运行的上下文；只属于某个 Issue 的要求写在那个 Issue 里。例如：

   ```text
   示例反馈应用。
   给反馈列表加上 CSV 导出，交付一个我能在本地运行的版本。
   不要部署或发布任何东西。
   ```

3. 挂上代码（见下面第 3 步），可以在 **Repos** 里粘贴仓库地址，或在桌面端用 **Local folder** 选本地文件夹。
4. 在 **Your Lead Agent** 里选你要对话的智能体。Multica 不会替你预选，这个选择只影响你自己。
5. 点 **Create project**。左侧是你的私聊 **Chat**，右侧是共享的 **Issues** 和 **Overview**。Lead Agent 在线的话会先开口；离线时你也可以先留言，运行时上线后它再回复。

::: tip Lead 和 Lead Agent 不是一回事
**Project lead** 是全队都能看到的项目负责人，可以是成员或智能体，设置它不会分配 Issue 也不会启动工作。**Your Lead Agent** 是你个人的对话对象，每个成员各选各的，随时可以在聊天头部切换并保留对话。
:::

## 2. 说目标，确认方案再开工

不用写任务清单，说清要什么、在哪停：

```text
给反馈列表加上 CSV 导出。
给我一个能试用的版本，先不要上线。
先建议怎么拆分工作，等我同意再创建 Issue。
```

同意前检查方案是否停在可试用的版本、没有部署步骤，以及每个 Issue 是否只有一个负责人、结果明确。确认后让它创建 Issue 并开始，新 Issue 会出现在右侧。

之后可以去忙别的，但要让执行工作的电脑保持在线。侧边栏项目上的蓝点表示有新回复，红点表示有运行失败。智能体在 Issue 里提的问题会进你的[收件箱](./05-chat-inbox)。

最后别只看总结，把代码拉下来亲自跑一遍。有问题就在对话里说出你期望的结果，Lead Agent 会把它打回去；没问题再合并 PR 或分支，并把 Issue 标为完成。

## 3. 挂上代码仓库或本地目录

在项目页 **Resources** 里点 **Add**：

- **GitHub repository**：搜索工作区已关联的仓库，或粘贴任意运行时能访问的 Git 地址。粘贴分支链接（如 `https://github.com/owner/repo/tree/branch`）会自动拆出仓库和起始分支。一个项目可以关联多个仓库。
- **Local folder...**（仅桌面端，需本机守护进程在线）：选文件夹后，再选 **Edit directly** 或 **Run in parallel**，点 **Add folder**。

| 模式 | 效果 |
|---|---|
| **Edit directly** | 智能体直接改你的目录，同一时间只跑一次运行 |
| **Run in parallel** | 每次运行在独立的 git worktree 里进行，可并发，不碰你的工作副本；结果是仓库里一个 `agent/…` 分支，由你自己审阅和合并 |

::: warning 注意
本地目录是为特殊情况准备的，比如几十 GB、不可能每次重新 clone 的仓库。能正常 clone 的普通仓库请用 GitHub 仓库。在 **Edit directly** 模式下，智能体会直接看到并修改你当前分支和未提交的文件，Multica 不会自动切分支、stash、commit 或 push。
:::

一个项目在每台电脑（守护进程）上最多关联一个本地目录，只有这台电脑上的智能体能用它。

## 4. 打开定期巡检（可选）

工作周期较长时，点聊天头部的 **Check-in**（时钟图标），打开 **Automatic check-ins**，选择频率：`30 min`、`1 hr`、`4 hr` 或 `Daily`（默认 `4 hr`）。Lead Agent 会按时检查项目，有事才在你的私聊里说话。

- 巡检默认对每个成员都是关闭的，你的设置不影响别人。**Run now** 可以立刻巡检一次。
- 巡检要新建 Issue 或修改 Overview 前会先问你。
- 连续 5 天没有活动会暂停，发一条消息即可恢复；项目完成、取消或归档后停止。

## 5. 用工作流让 Issue 自动交接

工作流规定项目里的 Issue 经过哪些步骤、每一步交给谁。例如：开发交给工程智能体，审阅交给审阅智能体，验收交给团队成员。没选工作流的项目使用 **Default**：所有状态都可用，不会自动交接。

**创建工作流**（需要工作区 `owner` 或 `admin`）：

1. 打开 **Settings → Workflows**，点 **New workflow**，从空白开始或用 **Delivery**、**Content**、**Community** 模板。
2. 命名并选择状态列，拖动中间的列调整顺序。
3. 选中一列，在 **On entering, hand to** 里选 Issue 进入时交给谁：保持当前负责人、某个智能体或小队、某个成员，或 **Project lead**。
4. 智能体步骤要在 **What this step does** 里写清这一步做什么；输入 `#` 可以引用其他步骤，比如"界面改动送到 #QA"。
5. 设置 **Next step**：**By instructions**（智能体按说明自行决定去向）或 **Set routes**（指定 **When done, move to** 和 **If rejected, send back to**）。
6. 预览智能体收到的说明，保存。

**在项目中使用**：打开项目，选择它的 **Workflow**。确认框会显示哪些 Issue 保留状态，新工作流没有的状态需要你指定去处。切换工作流本身不会交接 Issue，也不会启动智能体。

之后改 Issue 状态或把卡片拖到另一列，就会触发那一步的交接。注意：运行结束不会自动挪动 Issue，要由负责这一步的成员或智能体更新状态。

::: tip 改工作流会影响所有项目
一个工作流可以被多个项目共用，在 **Settings → Workflows** 里的修改对所有使用它的项目生效。只想改一个项目，先复制工作流，再让该项目选用副本。
:::

## 6. 邀请同事

把项目链接发给同事（私有项目要先在 **Access** 里加上对方）。他们能看到同样的 Overview、Issue 和资源，但看不到你的对话、草稿和巡检；想亲自推进，就选一个自己的 Lead Agent。

::: warning 注意
Lead Agent 写进 Issue、评论或 Overview 的内容，所有能访问项目的人都看得到，即使最初来自你的私聊。不要让它把个人笔记或凭据写到那里。
:::

更多细节见官方文档：[Projects](https://multica.ai/docs/projects)、[First project tutorial](https://multica.ai/docs/first-project-tutorial)、[Workflows](https://multica.ai/docs/workflows)
