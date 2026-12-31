---
title: Models and Settings
---

# Models and Settings

After reading this, you can pick a model for each task, connect your own model service (including a local Ollama), tune the system settings that matter, and manage files you have shared.

## 1. Pick a Model in the Conversation

The model selector in the conversation shows the built-in models available to your account (exact models may change with the product version and your account).

- If you don't want to choose, select **Auto** and the model service assigns a model based on its routing policy. Auto mode does not pick from the custom models you added; to use a specific model, select it manually.
- When choosing manually, match the capability the task needs:

| Task | Model capability to look at |
| --- | --- |
| Q&A, writing, and document organization | Text processing and context length |
| Screenshot analysis and chart comprehension | Image input |
| File processing and tool operations | Tool calling |
| Multi-step analysis | Reasoning |

::: warning Note
Image input means the model can understand images, not that it can generate or edit them. Different models from the same vendor may also differ in capability.
:::

## 2. Connect Your Own Model

1. On the desktop client, go to **Avatar** > **System Settings** > **Models**. The list shows your saved models and their providers.
2. Add a new configuration and choose a provider in the form:
   - **Provider presets**: the API address, model options, and so on are filled in for you; add the API Key and other required fields. Presets include Tencent Cloud **Token Plan**, **Coding Plan** (Tencent Cloud / Zhipu / Kimi), as well as OpenAI, DeepSeek, Zhipu, Kimi, MiniMax, Google Gemini, OpenRouter, and more.
   - **Custom**: for a service not in the presets, enter the API address, API Key, and model name given by the provider. The model name must be the parameter value the API accepts, not a display name you make up.
3. Set **Tool calling**, **Image input**, **Reasoning mode**, **Maximum input/output tokens**, and **Thinking intensity** to match what the model actually supports. Don't simply turn everything on.
4. Click **Test Connection**. If it fails, check the address, API key, model access permissions, and account quota.
5. After saving, select the model under the **Custom Models** group in the conversation's model selector, then verify the capabilities you need with a simple task.

![System Settings > Models: custom model list](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/dc67b2cbb74511f1a83052540008be5a.BUBDUL4a.png)

::: tip Common pitfalls
- Custom models use the OpenAI-compatible Chat Completions API. An API that returns text is not automatically suitable for every task.
- Saving does not mean the connection works, and it does not switch existing conversations to the new model. A passing connection test is only a preliminary check, and test requests may incur service usage.
- Provider presets only help fill in the form. They don't mean the plan is activated, and your WorkBuddy AI login is not authorization to call that plan's models.
- You usually don't need the **Custom Protocol** toggle in advanced settings. When it's off, the address is normalized to end with `/chat/completions`; when it's on, requests go to the full address exactly as entered.
:::

Configurations are saved by default to `~/.workbuddy-ai/models.json` (Windows: `%USERPROFILE%\.workbuddy-ai\models.json`). Manage them through the interface day to day. The file contains API keys, so never upload it to a public repository.

### Use a Local Ollama

1. Install Ollama, download the models you need, and keep the local service running.
2. Select **Ollama** as the provider and enter the exact name of the installed model. The default API address is:

```text
http://localhost:11434/v1/chat/completions
```

3. No API Key is needed. Configure image input and tool calling according to the model's actual capabilities, then test the connection.

![Selecting Ollama to connect a local model](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/fe94777db74511f19d60525400370dda.BpYPf-n_.png)

::: warning Note
Make sure you're using a locally downloaded model, not a cloud model called through Ollama. Web search, connectors, and other online services may still access the network, so a local model does not mean task data never leaves your computer.
:::

## 3. System Settings Worth Changing

Go to **Avatar** > **Settings** > **System Settings**. The settings to look at first:

| Group | Setting | Suggestion |
| --- | --- | --- |
| General | **Language**, **Font Size**, theme, **Compact Mode**, message-sending shortcut | Compact Mode is on by default and collapses process information such as tool calls; turn it off to see execution details |
| Operation | **Lock Screen Remote** ("Allow Running When Locked") | Turn on if you send commands from your phone or want automated tasks to finish while you're away |
| Operation | **Auto-Start on Boot** | Starts WorkBuddy AI when you log in to your computer |
| Storage | **Default Workspace Storage Path** | Pick a familiar location with enough disk space so outputs are easy to find; changing it doesn't affect existing data |
| Storage | **Task retention period** | Permanent retention, or auto-clear conversation records after 90 / 60 / 30 days. Applies only to tasks created afterwards; tasks saved to a workspace are never cleared |
| Network | **Network Proxy** | Direct connection / Follow system / Manual configuration (e.g. `http://proxy.corp.com:8080`). Click **Test Connection** to verify; takes effect immediately |
| Skills and Agents | **Auto-Installing Trusted Skills** | Only decides whether a skill installs automatically after passing the check. Security checks are never skipped, and high-risk items always need manual confirmation |
| Skills and Agents | **Agent Team Management** | When off, every task is handled by a single agent. Expert teams you summon in the Expert Center are not affected |

![Operation: Allow Running When Locked](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/aa9efd7cb74f11f1a83052540008be5a.D6QjusbT.png)

In **Memory and Evolution** you can toggle **Local Memory** and **Generate Conversation Memory**, view saved memories in **Manage Memory**, and **Import** memories from other AI systems such as ChatGPT and Claude.

::: warning Note
**Reset Memory** clears all memories and cannot be undone. If **Generate Conversation Memory** stays on, new memories will still be created from later conversations; turn it off too to stop memory completely.
:::

## 4. Manage Shares and Archives

Go to **Avatar** > **System Settings** > **Data Management**. This is where you view shared files, shared tasks, and archived tasks (tasks you archived from the task list end up here).

![System Settings > Data Management](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/e9fb2c98b74e11f18492525400380f7d.DDR-6qgH.png)

**Shared Files** lists the file name, associated task, and when the share was created. You can:

- **Copy link**: send it to someone again;
- **Download**: save files that offer a download entry to your machine;
- **Cancel sharing**: disable the link and remove the record from the list. The original file on your device is not deleted, but copies others have already downloaded can't be reclaimed.

More details in the official docs: [Model Configuration](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Model-Configuration), [System Settings](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/System-Settings), [Data Management](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Data-Management)
