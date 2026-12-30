---
title: Commit Code and Open a PR
---

# Commit Code and Open a PR

Once you've reviewed the diff, there's no need to switch back to the command line or the browser: staging, committing, pushing, creating a pull request, and checking CI results can all be done in Orca's **Source Control** panel.

## 1. Stage and commit

1. Open the **Source Control** panel in the sidebar and stage the files you want to commit; to stage everything, use **Stage all**.
2. Write a commit message at the bottom. If you'd rather not write one, click **Generate with AI** and Orca drafts one from your staged changes.
3. Click **Commit**, or press `Cmd-Enter` (macOS) / `Ctrl-Enter` (Windows / Linux) while Source Control has focus.

The main button at the bottom of the panel changes with the state: it's **Stage Files** when you have unstaged changes, then **Commit**, and then **Push**, **Pull**, or **Sync** depending on how your branch relates to the remote. Just keep clicking it and you're almost always taking the right next step.

::: tip Commit blocked by a hook?
Your repository's pre-commit hooks run as usual, and when one fails, its output shows up right in the panel. Click **Fix with AI** in the failure details and Orca hands the hook output, commit message, and list of staged files to your default agent to fix. It only fixes the problem; it won't bypass the hook, and it won't commit or push for you.
:::

## 2. Push the branch

Click **Push** to push the current worktree's branch to `origin`. The first push sets the upstream automatically.

If you've rebased, amended, or squashed and the remote only has the old version of your commits, the panel shows a separate **Force push with lease** button, along with how many commits will be replaced and which upstream branch it will push to. It uses `--force-with-lease`: if the remote has new commits you haven't seen locally, the push is aborted instead of overwriting someone else's code.

::: warning Note
A regular **Push** never silently force-pushes. When you see **Force push with lease**, first make sure it was really you who rewrote the history before clicking it.
:::

## 3. Amend the last commit

To amend, choose **Commit → Amend**. For a commit that has already been pushed, Orca asks you to confirm before amending.

## 4. Connect GitHub

Orca talks to GitHub through the **GitHub CLI (`gh`)** on your computer, so first make sure `gh` is installed and signed in:

```bash
gh auth status
gh auth login
```

Then connect GitHub in **Settings → Integrations**. Repositories on GitLab, Bitbucket, and other platforms are connected here too, and the flow for creating merge requests is basically the same.

## 5. Create a pull request

1. After the branch is pushed, click **Create PR** on the branch row at the top of the Source Control panel. This row shows `current branch → comparison base`, plus the lines added and removed since the fork point.
2. In the dialog that opens, click **Generate pull request details with AI** to have Orca draft the title, description, and whether it's a draft, based on the branch's diff and commit history.
3. Check the **base branch**, title, description, and **Draft** status one by one, then submit.

If the branch is already pushed, clicking **Create PR** directly also has AI draft the title and description first, so you won't send out a PR with an empty description. If an extra commit is needed during creation and it fails, the dialog shows the detailed reason, and you can click **Fix with AI** there too.

::: tip Stacked PRs
On GitHub, if the base branch you picked already has an open PR, the dialog offers **Stack this PR above #N** to stack the new PR on top of it.
:::

## 6. Follow up on the PR and CI

Once created, the PR is tied to the worktree:

- The sidebar shows whether the PR is open, merged, or closed.
- The branch row has an **Open review page in browser** link that jumps straight to the PR page on GitHub.
- GitHub checks, reviews, and comments can be viewed directly in Orca's PR tab.
- **CI failures**: when a GitHub Actions check fails, a red marker appears on the worktree; click into it to see the failed job's logs directly. In the PR view, click **Fix broken checks** to hand the failed check names and links to an agent to fix.
- When a draft PR is ready, click **Mark ready for review** in the sidebar's actions.
- To merge automatically once checks and reviews pass, choose **Enable auto-merge** from the merge button in the PR view; click **Disable auto-merge** if you change your mind.
- Use **Review** at the top of the PR view to submit a review (**Comment**, **Approve**, or **Request changes**). On your own PR you can only choose **Comment**; that's a GitHub restriction.

## 7. Common GitHub errors

When PR status or check results won't refresh, the cause is almost always `gh` sign-in, permissions, or API limits, not a broken Orca panel.

| Message you see | Likely cause | Try first |
| --- | --- | --- |
| GitHub is rate-limiting requests / rate limit exceeded | Your account's hourly GitHub API quota is used up | Wait for the quota to reset; close extra Orca windows and pause scripts or agents that call `gh` in bulk |
| GitHub authentication is unavailable | `gh` isn't signed in, the token expired, or `GITHUB_TOKEN` has a problem | `gh auth status`, then `gh auth login` |
| GitHub did not allow access / HTTP 403 (not a rate limit) | The token lacks permissions, or you don't have access to this repository | Sign in again and grant the `repo` scope; make sure you can open the PR in a browser |
| repository is unavailable / HTTP 404 | Wrong remote URL, no access to a private repo, or the repo was renamed | Check `git remote -v` and whether the browser can reach it |
| GitHub is unreachable / timeout | Network, proxy, VPN, or a GitHub outage | Check [githubstatus.com](https://www.githubstatus.com/), turn off your VPN, and retry |
| GitHub CLI is unavailable | Orca can't find `gh` | Install [`gh`](https://cli.github.com/), quit Orca completely, and reopen it |

A few common pitfalls:

- **The quota is shared**: under the same GitHub account, Orca, `gh` in your terminal, agents that call `gh`, and CI scripts all share one hourly quota. When you're rate-limited, don't keep clicking refresh; Orca already backs off automatically.
- **`GITHUB_TOKEN` / `GH_TOKEN` exported in your shell config**: `gh` uses these first, and an expired token causes odd sign-in or rate-limit problems. Remove the exports and sign in again:

  ```bash
  unset GITHUB_TOKEN GH_TOKEN
  gh auth logout -h github.com
  gh auth login -h github.com
  ```

- **Remote / SSH worktrees**: `gh` sign-in is per machine. Being signed in on your laptop doesn't mean the remote host is; SSH into that host and run `gh auth login` there.
- After signing in again, restart Orca so it picks up the new credentials. **GitHub API budget** in **Settings → Git & review** shows your remaining quota, but when it disagrees with the actual error in the panel, trust the panel's error.

For more details, see the official docs: [Troubleshooting GitHub errors](https://orca.dev/docs/github-errors)
