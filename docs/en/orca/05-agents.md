---
title: Connect your AI agents
---

# Connect your AI agents

Orca doesn't ship with a model. It launches the AI coding CLIs you've already installed in each worktree and helps you manage their status, accounts, quotas, and MCP tools. This page covers how to connect agents, switch between multiple accounts, check your remaining quota, and configure MCP servers once so they work for every agent.

## Supported agents

Any command-line agent can run in Orca's terminal. The ones below are built into the agent picker for one-click launch, and some have deeper integration:

| Agent | Usage display | Multi-account switching | Chat UI |
| --- | --- | --- | --- |
| Claude Code | ✓ | ✓ | ✓ |
| Codex | ✓ | ✓ | ✓ |
| Cursor CLI | ✓ | | ✓ |
| Gemini | ✓ | | ✓ |
| GitHub Copilot CLI | ✓ | | ✓ |
| Grok | ✓ | | ✓ |
| Kimi | ✓ | | ✓ |
| OpenCode | ✓ | Account profiles | ✓ |
| Qwen Code | | | ✓ |
| Aider, Amp, Cline, Continue, and more | | | |

For the full list (more than forty), see the official [Supported agents](https://orca.dev/docs/agents/supported).

::: warning Mind the permissions
Newly launched agents include their own "skip confirmation" flags by default, such as Claude's `--dangerously-skip-permissions` and Codex's `--dangerously-bypass-approvals-and-sandbox`, so agents won't ask you before each shell command they run. A worktree is just an isolated checkout, not a security sandbox. If you don't fully trust the task, change it to **Manual** in **Settings → Agents → Agent permissions**.
:::

## 1. Have Orca detect installed CLIs

Orca uses the login each CLI already has on your computer, so install it and sign in once in a regular terminal first:

1. Install the CLI, for example Claude Code: `npm i -g @anthropic-ai/claude-code`. Install other agents according to their official docs.
2. Sign in once in any terminal:
   - Claude Code: run `claude` and complete the sign-in;
   - Codex: sign in from the terminal following OpenAI's docs; Orca reads `~/.codex`;
   - Cursor CLI: run `cursor-agent login`.
3. Open Orca's **Settings → Agents**. If it's not in the list yet, click **Refresh**.
4. If the CLI is installed outside your `PATH`, expand that agent's row and enter the full path to the executable in **Command**. Once the path exists, Orca marks it as installed.

After that, pick it in any worktree's launcher or in the terminal's **agent combobox** to start it. Orca runs it in that worktree's directory and shows its status in the sidebar: working, waiting for you, done, and so on.

::: tip Terminal or chat interface
Rows for agents such as Claude Code and Cursor have **Chat** and **CLI** options, which decide whether new sessions open in the Chat UI or in a terminal tab by default.
:::

## 2. Switch between multiple accounts

Many people keep several Codex or Claude accounts and rotate them to stretch their quota. In Orca, you add each account once, then switch with one click, with no signing in again and no config changes.

**Add accounts:**

1. Open **Settings → AI Provider Accounts → Codex** (Claude accounts are in **Settings → AI Provider Accounts → Claude**).
2. Click **Add Account** and complete the sign-in in your browser.
3. Repeat for each account. Each account's login is independent, so adding a new account doesn't sign the others out.

You can also add no accounts at all; Orca then uses your machine's existing login, shown as **System default** in the list.

**Switch accounts:**

1. Click the Codex label in the status bar to open the account switcher (or choose in Settings).
2. Select the account you want. New sessions use it from then on; open chats switch before their next message.
3. Terminal sessions already running aren't affected; they keep using the account they started with until you restart them.

You can use this to run two terminals on different accounts at the same time: start one, switch accounts, then start the next. Note that quota is still counted against each account's own plan; Orca doesn't pool quota across accounts.

::: tip Switch accounts automatically when quota runs out
Turn on **Switch accounts automatically** in **Settings → AI Provider Accounts**. When an account is confirmed to have hit its usage limit, Orca restarts eligible Codex terminals and tasks on the next saved account after the current turn ends.
:::

## 3. Check quota and usage

Orca shows usage for agents such as Claude Code, Codex, Cursor, Gemini, GitHub Copilot CLI, Grok, and Kimi in the bottom status bar, so you know how close you are to the limit before an agent gets stuck:

- the current account's usage on its plan;
- how long until time windows such as 5-hour, daily, and weekly reset;
- a warning badge when you pass 80% of a limit;
- credit balances when the provider offers them, such as Claude's usage credits and Codex credits.

Common actions:

1. Click the usage area in the status bar to open the **Usage** panel. Providers are sorted with the "tightest quota" first, and you can refresh them all or refresh a single row.
2. When a quota reset is available, choose **Use reset** on that row.
3. To show numbers as "used" or "remaining", go to **Settings → Appearance → Status bar → Usage percentages** and choose **% used** or **% remaining**.
4. Type `/usage` in Claude's chat interface to see which account the current chat is using and how much quota is left.

The status bar always shows usage for the **currently active account**; usage for other accounts is shown in the account switcher. Cursor's usage comes from your machine's existing Cursor login; if the login expires, run `cursor-agent login` again.

::: tip Costs are only estimates
The "estimated cost" on the stats page is Orca's estimate based on a local price table, not your provider's actual bill. For exact spending, rely on your provider's console.
:::

## 4. MCP: configure once, available to all

MCP servers give agents extra tools, such as issue tracking, databases, and up-to-date library docs. In Orca you add them once, and every new agent session on that machine can use them, without configuring each agent separately.

1. Open **Settings → MCP servers** (or **Settings → Skills & MCP** if your Orca has a Skills page).
2. Click **Add a server**, pick a common server from the catalog (GitHub, Linear, Sentry, Vercel, Notion, and more), and click **Add**. Servers that need a sign-in open your browser directly.
3. For servers not in the catalog, use **Custom server** and paste any of the following:
   - a server URL, such as `https://mcp.example.com/mcp`;
   - a launch command, such as `npx -y @modelcontextprotocol/server-postgres`;
   - an `mcpServers` snippet from another tool's config;
   - a `claude mcp add …` or `codex mcp add …` command.
4. Servers that need a sign-in only need it once; all agents share that login, including multiple Claude and Codex accounts.
5. Click a server to open its details page, where you can turn it on or off per agent and choose which repositories it applies to.

**Already configured MCP in your agents?** The **In your agents** list shows servers you've added in agents' own configs, such as Claude Code (`~/.claude.json`) and Codex (`config.toml`). **Move to Orca** moves a server under Orca's management and backs up the modified config file; **Copy to Orca** keeps the original config in the agent.

::: warning Note
Changes only apply to **new sessions**. Terminal agents already running keep the servers they started with, and Orca prompts you to restart idle terminals; chats pick up the change automatically on the next turn. Also, each computer (or remote Orca server) keeps its own list, so on a new machine you need to add servers and sign in again.
:::

To turn a server off in just one repository, toggle it in that repository's **Project Settings → MCP servers**.

For more details, see the official docs: [Supported agents](https://orca.dev/docs/agents/supported), [Hot-swap Codex accounts](https://orca.dev/docs/agents/codex-hot-swap), [Usage & rate-limit tracking](https://orca.dev/docs/agents/usage-tracking), [MCP servers](https://orca.dev/docs/agents/mcp-servers).
