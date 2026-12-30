---
title: 用好 worktree
---

# 用好 worktree

Orca 里每个任务都有自己的 worktree：一份独立放在磁盘上的仓库副本，有自己的分支、文件和智能体终端。多个智能体同时干活也不会互相踩文件。这篇讲日常最常用的几件事：新建、整理、删除，让新 worktree 自动装好依赖、带上 `.env`，以及退出 Orca 后怎么恢复。

## 1. 新建 worktree

1. 点击侧边栏里仓库名称旁边的 **+**。
2. 输入任务名称，例如 `fix-login-race`。留空的话 Orca 会自动起名。也可以在名称框里粘贴 GitHub PR、Linear、Jira 或 GitLab 的链接，把任务关联到这个 worktree。
3. 在 **Branch from** 里选起点：
   - 仓库的 base ref（默认，通常是 `origin/main`）；
   - 另一个本地分支，适合在还在审阅的 PR 上继续叠加工作；
   - 某个 commit SHA；
   - 一个已有的远程分支，Orca 会自动 fetch 并检出。
4. 选择启动后打开的内容：某个智能体，或 **Blank Terminal**（普通 shell）。
5. 提交。

提交后对话框立刻关闭，`git fetch` 和 `git worktree add` 在后台进行。新 worktree 会带着进度条出现在侧边栏里，这期间你可以切到别的 worktree 继续干活，也可以在它的标签页里取消。创建失败时会显示错误和 **Retry** 按钮。

::: tip 想自己指定分支名
默认分支名由任务名生成。要自定义，展开对话框里的 **Advanced**，在 **Branch name** 里填写，例如 `feature/my-branch`。
:::

## 2. 整理侧边栏

worktree 多了以后，下面这些操作最常用：

- **重命名**：双击侧边栏里的 worktree 标题，直接改名。
- **置顶**：把长期进行的 worktree 固定在所属项目的顶部。
- **筛选**：用侧边栏顶部的筛选菜单，隐藏休眠的（**Sleeping**）、默认分支的、命令行创建的等 worktree。
- **快速跳转**：点击侧边栏顶部的 **Search**，或按 `Cmd-K`（macOS）/ `Ctrl-K`（Windows / Linux）打开 Jump Palette，输入名称跳过去。
- **批量操作**：按住 `Cmd`（Windows / Linux 上为 `Ctrl`）点击可多选，按住 `Shift` 可连续选中；在任一选中项上右键，操作会作用于全部选中项。
- **右键菜单**：提供归档（archive）、休眠（sleep）、删除（delete）等操作。

每个 Orca worktree 都是真正的 git worktree，你可以在它的终端里照常使用 `git status`、`git rebase` 等命令。

## 3. 删除 worktree

1. 先确认里面没有想保留的未提交改动。
2. 右键 worktree，选择删除；也可以把鼠标悬停在 worktree 上，按 `Cmd-Shift-Backspace`（macOS）/ `Ctrl-Shift-Backspace`（Windows / Linux）。
3. 在确认对话框里确认。

删除会移除 worktree 的文件夹和它的分支。如果分支可能还有未合并的提交，git 会拒绝删除，Orca 会保留这些分支并弹出 **Review N Branches** 提示，点开后可以逐个决定是否强制删除。如果 git 没能删掉文件夹，worktree 会留在列表里方便重试，情况允许时 Orca 会提供 **Force Delete**。

想一次清理一大批：

- **Resource Manager → Clean up workspaces**：列出所有 worktree 的状态、最近活动、占用空间和 Git 状态，筛选、排序后再勾选删除。
- **Settings → Workspace Cleanup**：设置自动清理规则。规则默认关闭。

::: warning 注意
开启自动清理规则前务必先看删除预览：符合规则的 worktree 可能几秒内就被删除。
:::

## 4. 用 orca.yaml 自动装依赖

新 worktree 是一份干净的检出，`node_modules` 这类被 gitignore 的依赖并不存在。在仓库根目录放一个 `orca.yaml`，每次新建 worktree 时 Orca 会自动执行安装：

```yaml
scripts:
  setup: |
    pnpm install
  archive: |
    echo Workspace archived
setupAgentStartupPolicy: wait-for-setup
defaultTabs:
  - title: Agent
  - title: Git status
    command: git status --short
```

各项的作用：

- `scripts.setup`：新 worktree 创建后，在它的目录里运行的脚本，会显示在一个 **Setup** 终端里。任何一行失败，脚本就会停下。
- `scripts.archive`：归档或删除 worktree 之前运行的脚本。
- `setupAgentStartupPolicy: wait-for-setup`：等 setup 成功后再启动智能体，免得智能体在依赖还没装好时就开工。默认值是 `start-immediately`。
- `defaultTabs`：新 worktree 默认打开的终端标签页。在桌面端创建对话框里选了智能体时，智能体会占用第一个标签页，第一个标签页配置的命令不会执行。所以像上例一样，把第一个留给智能体，其他命令放在后面。另外标签页里的命令不会等 setup 结束，依赖安装结果的命令不要放进去。

setup 是否自动运行，在 **Project Settings → Hooks & cleanup** 里设置：自动运行、每次询问，或默认跳过。新仓库默认自动运行。

::: tip 记得提交 orca.yaml
把 `orca.yaml` 提交进仓库，团队里其他人用 Orca 时也能用同一套规则。setup 脚本和默认标签页读取的是新 worktree 所在版本里的 `orca.yaml`。
:::

## 5. 用 .worktreeinclude 复制 .env 等文件

`.env`、本地编辑器配置这类文件通常被 gitignore，新 worktree 里没有。在仓库根目录建一个 `.worktreeinclude`，列出要复制过去的文件：

```text
# .worktreeinclude
.env
.env.local
.vscode/settings.json
**/.envrc
```

规则很简单：

1. 一行一个条目；空行和以 `#` 开头的行会被忽略，行内注释不会被去掉。
2. 不带 `*`、`?` 的行是从仓库根目录算起的路径，`.env` 只表示根目录下的 `.env`。
3. 其他行按 `.gitignore` 的规则匹配，例如 `**/.envrc` 匹配任意层级。
4. 只有**确实存在且被 gitignore** 的文件才会被复制。被 git 跟踪的、不存在的路径会被跳过。
5. 每个 worktree 拿到的是自己的一份副本，改了不会影响别的 worktree。

`.worktreeinclude` 读取的是**主检出**（你在 Orca 里添加的那个仓库目录）里的规则和文件。只在某个功能分支上改 `.worktreeinclude` 不会生效，要先保证主检出里有正确的规则和源文件。

如果某个大目录（比如 `.cache`）不需要每个 worktree 各复制一份，可以在 `orca.yaml` 里让所有 worktree 共享它，新 worktree 里会是一个指向主检出的链接：

```yaml
worktree:
  sharedDirectories:
    - .cache
```

这个目录同样必须在主检出里存在并且被 gitignore。注意它是共享的：在任何一个 worktree 里改动，都会改到主检出里的那份。

::: warning 配置好像没生效？
在主检出里运行 `git check-ignore -- 路径`，确认这个文件确实被 gitignore 了。另外，`orca.yaml` 只要有语法错误或重复的键，整个文件都会被拒绝，setup、标签页和共享目录会一起失效。依赖目录（如 `node_modules`）这类大东西适合交给 setup 安装，不要放进 `.worktreeinclude`。
:::

## 6. 退出后恢复

关掉 Orca 再打开，它会把工作区原样恢复：

- 侧边栏里打开过的所有 worktree；
- 每个 worktree 的标签页和分屏布局，以及当时聚焦的标签页；
- 每个终端的滚动记录，包括 Orca 关闭期间产生的输出；
- **正在运行的智能体**：智能体进程由一个后台守护进程托管，关掉窗口不会打断 Claude Code、Codex 等智能体，下次打开时 Orca 会重新连上它们。

不同的退出方式，结果不一样：

| 情况 | 智能体 | 布局和记录 |
| --- | --- | --- |
| `Cmd-Q` 正常退出、自动更新重启、Orca 崩溃 | 继续在后台运行 | 恢复 |
| 电脑重启、系统更新、断电 | 停止，需要在标签页里重新运行 | 恢复 |
| **Quit Completely** | 所有终端标签页被关闭，会话停止 | 项目和 worktree 保留，终端标签页不再恢复 |

**Quit Completely** 在 macOS 的 Orca 菜单里；在 Windows / Linux 上，它在标题栏 **···** 按钮里的 **File** 菜单下。

::: tip 想从头开始
Orca 总是会恢复上次的状态，没有「开一个全新会话」的模式。想要干净的开始，就在退出前手动关闭不需要的 worktree，关闭的 worktree 不会被重新打开。
:::

::: tip 一个任务要同时改多个仓库？
可以用「Multi-Repo Project」：添加一个包含多个仓库的父文件夹，之后每次新建任务时，Orca 会为选中的每个仓库各建一个同分支的 worktree，放在同一个任务文件夹里，智能体可以跨仓库读写。详见 [Multi-repo projects](https://orca.dev/docs/model/multi-repo-projects)。
:::

更多细节见官方文档：[Worktrees](https://orca.dev/docs/model/worktrees)、[orca.yaml & .worktreeinclude](https://orca.dev/docs/model/orca-yaml)、[Session restore](https://orca.dev/docs/model/session-restore)。
