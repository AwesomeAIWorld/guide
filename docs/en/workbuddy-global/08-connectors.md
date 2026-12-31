---
title: Connectors
---

# Connectors

After reading this, you can connect and use connectors in your tasks, set up a custom MCP connector, and disconnect a connector when you no longer need it.

A connector is the bridge between WorkBuddy and external services. Based on standardized protocols such as MCP, it lets the AI access and operate third-party services directly, so you don't have to switch between tools.

## 1. What Connectors Can Do

| Scenario | Example |
| --- | --- |
| Querying data | Query databases and search documents |
| Calling services | Send emails and create schedules |
| Managing files | Read cloud drive files and upload attachments |
| Message notification | Send WeCom / Feishu messages |

## 2. Open Connector Management

1. Click **Connectors** in the left sidebar.
2. The page lists all available connectors. The official docs currently list **QQ Mail**, **Tencent LearnShare**, **Tencent Docs**, **TAPD**, and **Weiyun**, plus support for custom connectors.

A connector needs access permissions for the corresponding service, so make sure the authorization information is correct. After authorization, you can disable or disconnect it at any time with its toggle.

![Connector management page](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/53a26afbb74d11f19a0f52540073fd3b.n1TGmp_8.png)

## 3. Use Connectors in a Task

You don't have to visit the management page every time: you can manage connectors quickly right from the task's message box. Once connected, describe what you want in the task, and the AI can access and operate the corresponding third-party service.

![Quick connector management in the message box](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/539f3a92b74d11f198a2525400df33b8.C6iTK_Tf.png)

::: tip Split the work
When data needs to be moved, hand that to connectors and let the AI focus on processing.
:::

::: warning Note
With **Default Permission**, internet access is controlled and sensitive actions require confirmation. With **Full Access Permission** (global, effective for all tasks), WorkBuddy can access websites, send data, and use enabled connectors directly. Don't expand permissions merely to reduce confirmations.
:::

## 4. Add a Custom Connector

When the service you need isn't in the list:

1. Click **Custom Connector** in the upper-right corner of the connector management page.
2. Follow the instructions to configure a custom MCP connector.

![Custom Connector in the upper-right corner](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/53b5c037b74d11f1a120525400a31896.BhQ9GVTF.png)

## 5. Disconnect a Connector

1. On the connected connector's card, click the **enable/disable toggle** on the right.
2. The system shows **Disconnected**, and the connector returns to the disconnected state.

![Click the toggle to disconnect](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/workbuddy-global/53a88f56b74d11f19413525400074c32.Bzw8_Kqn.png)

::: tip Revoke QQ Mail authorization
To revoke QQ Mail authorization, go to **Settings** > **Account** > **Security Management** > **App Authorization** in the QQ Mail app.
:::

Check connector status regularly to make sure services run properly. If a scheduled task uses a connector, make sure the service will be available at run time; see [Scheduled Tasks](./09-automation).

More details in the official docs: [Connector](https://www.workbuddy.ai/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Connector)
