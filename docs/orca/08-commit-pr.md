---
title: 提交代码与发 PR
---

# 提交代码与发 PR

审阅完 diff，不用切回命令行或浏览器：暂存、提交、推送、创建 pull request、看 CI 结果，都可以在 Orca 的 **Source Control** 面板里完成。

## 1. 暂存并提交

1. 打开侧边栏的 **Source Control** 面板，暂存要提交的文件；想全部暂存就用 **Stage all**。
2. 在底部写提交信息。懒得写，点 **Generate with AI**，Orca 会根据已暂存的改动起草一条。
3. 点 **Commit**，或在焦点位于 Source Control 时按 `Cmd-Enter`（macOS）/ `Ctrl-Enter`（Windows / Linux）。

面板底部的主按钮会随状态变化：有未暂存改动时是 **Stage Files**，然后是 **Commit**，再根据分支和远端的关系变成 **Push**、**Pull** 或 **Sync**。照着点下去，基本就是正确的下一步。

::: tip 提交被 hook 拦住了？
仓库的 pre-commit hook 照常运行，失败时输出会直接显示在面板里。在失败详情里点 **Fix with AI**，Orca 会把 hook 输出、提交信息和暂存文件列表交给默认智能体去修。它只负责修问题，不会绕过 hook，也不会替你提交或推送。
:::

## 2. 推送分支

点 **Push**，把当前 worktree 的分支推到 `origin`，第一次推送会自动设置 upstream。

如果你 rebase、amend 或 squash 过，远端只有旧版本的提交，面板会单独出现 **Force push with lease** 按钮，并标出要替换几个提交、推到哪个 upstream 分支。它用的是 `--force-with-lease`：如果远端有你本地没见过的新提交，推送会中止，不会覆盖别人的代码。

::: warning 注意
普通 **Push** 永远不会悄悄强推。看到 **Force push with lease** 时，先确认确实是你自己改写了历史再点。
:::

## 3. 修改上一次提交

需要 amend 时，选 **Commit → Amend**。已经推送过的提交，Orca 会先让你确认才会 amend。

## 4. 连接 GitHub

Orca 通过你电脑上的 **GitHub CLI（`gh`）** 和 GitHub 通信，所以先确保 `gh` 已安装并登录：

```bash
gh auth status
gh auth login
```

然后在 **Settings → Integrations** 里连接 GitHub。用 GitLab、Bitbucket 等平台的仓库，也在这里连接，创建合并请求的流程基本相同。

## 5. 创建 pull request

1. 分支推送后，在 Source Control 面板顶部的分支行点 **Create PR**。这一行会显示 `当前分支 → 对比基准`，以及相对分叉点的增删行数。
2. 在弹出的对话框里点 **Generate pull request details with AI**，让 Orca 根据分支的 diff 和提交记录起草标题、描述和是否为草稿。
3. 逐项确认 **base 分支**、标题、描述和 **Draft** 状态，再提交。

如果分支已经推送，直接点 **Create PR** 也会先让 AI 起草标题和描述，不会发出一个空描述的 PR。创建过程中如果需要补一次提交而失败了，对话框会显示详细原因，同样可以点 **Fix with AI**。

::: tip 堆叠 PR
在 GitHub 上，如果你选的 base 分支已经有一个打开的 PR，对话框会提供 **Stack this PR above #N**，把新 PR 叠在它上面。
:::

## 6. 跟进 PR 和 CI

PR 创建后，它会和 worktree 绑在一起：

- 侧边栏里能看到这个 PR 是打开、已合并还是已关闭。
- 分支行有 **Open review page in browser** 链接，一键跳到 GitHub 上的 PR 页面。
- GitHub 的检查、评审和评论可以在 Orca 的 PR 标签页里直接看。
- **CI 失败**：GitHub Actions 检查失败时，worktree 上会出现红色标记，点进去能直接看失败任务的日志。在 PR 视图里点 **Fix broken checks**，把失败的检查名和链接交给智能体去修。
- 草稿 PR 改好后，在侧边栏的操作里点 **Mark ready for review**。
- 想等检查和评审通过后自动合并，在 PR 视图的合并按钮里选 **Enable auto-merge**；不想要了再点 **Disable auto-merge**。
- 用 PR 视图顶部的 **Review** 提交评审（**Comment**、**Approve** 或 **Request changes**）。在自己的 PR 上只能选 **Comment**，这是 GitHub 的限制。

## 7. 常见 GitHub 错误

PR 状态、检查结果刷新不出来，原因几乎都是 `gh` 的登录、权限或 API 限额，而不是 Orca 面板坏了。

| 看到的提示 | 可能原因 | 先试试 |
| --- | --- | --- |
| GitHub is rate-limiting requests / rate limit exceeded | 你账号的 GitHub API 每小时额度用完了 | 等额度重置；关掉多余的 Orca 窗口，暂停批量调用 `gh` 的脚本或智能体 |
| GitHub authentication is unavailable | `gh` 没登录、令牌过期，或 `GITHUB_TOKEN` 有问题 | `gh auth status`，然后 `gh auth login` |
| GitHub did not allow access / HTTP 403（不是限额） | 令牌权限不够，或你没有这个仓库的权限 | 重新登录并授予 `repo` 权限；确认浏览器里能打开这个 PR |
| repository is unavailable / HTTP 404 | remote 地址错了、私有仓库无权限、仓库改名 | 检查 `git remote -v` 和浏览器能否访问 |
| GitHub is unreachable / 超时 | 网络、代理、VPN 或 GitHub 故障 | 查看 [githubstatus.com](https://www.githubstatus.com/)，关掉 VPN 重试 |
| GitHub CLI is unavailable | Orca 找不到 `gh` | 安装 [`gh`](https://cli.github.com/)，完全退出 Orca 再打开 |

几个容易踩的坑：

- **额度是共享的**：同一个 GitHub 账号下，Orca、终端里的 `gh`、会调用 `gh` 的智能体、CI 脚本共用一份每小时额度。被限流时别反复点刷新，Orca 本身已经在自动退避。
- **shell 配置里导出了 `GITHUB_TOKEN` / `GH_TOKEN`**：`gh` 会优先用它们，过期的令牌会造成奇怪的登录或限流问题。取消导出后重新登录：

  ```bash
  unset GITHUB_TOKEN GH_TOKEN
  gh auth logout -h github.com
  gh auth login -h github.com
  ```

- **远程 / SSH worktree**：`gh` 的登录是按机器算的。在笔记本上登录不代表远程主机也登录了，要 SSH 到那台主机上再执行 `gh auth login`。
- 重新登录后记得重启 Orca，让它用上新凭据。**Settings → Git & review** 里的 **GitHub API budget** 可以查看剩余额度，但它和面板上的实际报错不一致时，以面板报错为准。

更多细节见官方文档：[Troubleshooting GitHub errors](https://orca.dev/docs/github-errors)
