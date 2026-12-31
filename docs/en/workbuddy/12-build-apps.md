---
title: Build and Publish Websites and Mini Programs Without Code
---

# Build and Publish Websites and Mini Programs Without Code

After reading this, you can have WorkBuddy build a web app or a WeChat Mini Program from one sentence, turn on data storage and sign-in when needed, and publish it as a link or Mini Program code that others can open.

::: tip Pick the right type first
If you just want a page online as a link, or a dashboard you keep updating with HTML + CSV, [Lightweight Publish](./11-knowledge) is enough. If users need to sign up and sign in, submit information, upload files, or you need roles like regular user and admin, build a **网站应用** (web app). To use it inside WeChat, build a **微信小程序** (WeChat Mini Program).
:::

## 1. Start the build

Use any of these three ways:

1. On the home page, under the office scenarios, select the **代码开发** (Code Development) capsule and describe what you need in the input box, or pick one of the suggested prompts on the home page.
2. In any scenario, describe what you need and state clearly "web app" (网站应用) or "WeChat Mini Program" (微信小程序).
3. If you already generated an HTML page, keep going in the same task, for example "add user sign-in and data saving to this page", or "turn it into a WeChat Mini Program".

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/web-app-5.DIdglQlv.png | Select the Code Development capsule on the home page and describe the website -->

When describing it, cover three things: who will use it, what they need to do, and whether data must be kept long term. No need to write a technical plan. You can adapt these official examples (kept in the original Chinese, with a gloss below each):

```
制作一个课程预约网站应用。学员可以选择上课时间并填写姓名和手机号，提交后名额自动减少；老师可以查看每个时段的预约名单。预约记录需要保存到云端。完成后发布上线。
```

(A course booking web app: students pick a time slot and enter name and phone; slots decrease after booking; teachers see each slot's list; records saved to the cloud; publish when done.)

```
制作一个智能客服网站应用。访客可以输入产品使用问题，应用通过大模型生成回答。完成后发布上线。
```

(A customer-service web app where visitors ask product questions and a large model answers; publish when done.)

```
制作一个读书清单微信小程序。用户可以通过微信登录，添加正在阅读和已经读完的书籍，阅读记录需要保存到云端。
```

(A reading-list WeChat Mini Program with WeChat sign-in; reading records saved to the cloud.)

If the app should answer questions or write copy with AI, just say "connect a large model" (接入大模型) in the request; no API Key needed. Mini Programs in certain industries must also meet WeChat's service category and qualification requirements.

## 2. Preview and edit

When it's done, an app card appears in the conversation (a "微信小程序" card for Mini Programs). Click the card to see it in the preview area on the right. To change something, just say so in the conversation, e.g. "move the sign-up button to the top of the page" or "add a filter by date".

The Mini Program preview is only for checking styling and basic interaction. Features like WeChat sign-in must be tested on a real phone in WeChat after publishing a trial or development version. If WeChat DevTools is installed, click **打开微信开发者工具** (Open WeChat DevTools) below the preview to debug. If the preview shows "预览加载失败" (Preview failed to load), click **AI 修复** (AI Fix) and WorkBuddy will fix it using the compile errors.

## 3. Turn on cloud services when needed

When the app needs to save data, let users sign in, or upload files, WorkBuddy asks during the build whether to turn on cloud services and configures them once you confirm. Cloud services include four capabilities: cloud database, authentication, file storage, and analytics.

Later, to check data or adjust rules, just describe the business result in the conversation, for example:

- "Regular users can only see their own records; admins can see all records and review them."
- "Add a review status and notes to the sign-up records, and keep existing records."
- "Show me the sign-up records from the last week and find duplicate submissions."

To look at the data yourself, click **云服务** (Cloud Services) next to the app title to open the management page. On **数据库** > **数据** (Database > Data) you can **导出 CSV** (Export CSV); on **文件存储** (File Storage) you can **下载** (Download) files.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/webapp-cloud-entry.BYkfGfvj.png | The Cloud Services entry next to the app title -->

::: warning Note
- The preview and the published version share the same cloud service, so test entries submitted in preview go into live data. Clean them up before publishing.
- Turning on a sign-in method on the Cloud Services page only allows the app to use it; it doesn't add a sign-in entry to the app. If you need sign-in, tell WorkBuddy the scenario and sign-in method in the conversation.
:::

## 4. Publish a web app

1. Click **分享** (Share) in the preview toolbar, then click **发布** (Publish) in the dialog. You can also just say "publish" (发布) or "go live" (上线) in the conversation.
2. Before publishing, check that users can sign in, data saves correctly, and each role sees what its permissions allow, and make sure the page holds nothing sensitive that shouldn't be public. Once published, anyone with the link can open it.
3. For a more memorable link, click **域名设置** (Domain Settings) to the right of **网站链接** (Website Link) in the share panel to change the default domain prefix (the old link stops working immediately, and changes are limited). You can also bind your own domain there if it has an ICP filing with Tencent Cloud: add the TXT and CNAME records shown on the page and verify.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/webapp-publish-share.CYsjb0rG.png | The Share button in the preview toolbar -->

## 5. Publish a WeChat Mini Program

Click **分享** (Share) at the top right of the preview area to start publishing, and choose based on whether you already have a Mini Program account:

| Version | Good for | Requirements and limits |
| --- | --- | --- |
| Trial (试用版) | Quickly testing the result | No account or review needed; valid 14 days, up to 15 testers, up to 5 per WeChat ID |
| Development (体验版) | Debugging and sign-off before launch | Requires an existing account; only members with tester access can open it |
| Release (正式版) | Public, long-term use | Requires an existing account, ICP filing, and passing WeChat review |

**No account yet? Publish a trial version:**

1. In the share panel, choose "创建试用版小程序" (Create trial Mini Program).
2. Scan the QR code with WeChat and follow the WorkBuddy service account, tap "创建试用小程序" (Create trial Mini Program) in it, and complete authorization as prompted.
3. After the authorization success notice, return to WorkBuddy, click "发布" (Publish), then click the Mini Program code icon to view and share it.

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/miniprogram-trial-create.-KpT-eyD.png | Choose Create trial Mini Program in the share panel -->

A trial version can't be converted directly to a release version. For long-term use, bind your own account (WorkBuddy can't register one for you; register on the WeChat Official Accounts Platform first).

**Have an account? Publish development or release versions:**

1. In the share panel, choose "绑定已有小程序账号" (Bind existing Mini Program account), scan the QR code with the Mini Program admin's WeChat, pick the account, and authorize.
2. Before a release version, click "小程序设置" (Mini Program Settings) in the share panel and check three items: Mini Program ICP filing, user privacy protection guidelines, and the UGC information security statement.
3. Back in WorkBuddy, tick the versions to publish and click "发布" (Publish). After submitting a release version you can follow review progress in the share panel. Other people opening a development version for the first time must request access, and can open it once the admin approves.

Before submitting a release version, WorkBuddy checks review status, service category, ICP filing, and entity verification; if any fails, it won't submit. Each Mini Program can submit 3 release reviews per week.

## 6. Update, take offline, and manage

- Changes don't go live automatically. Click **更新** (Update) in the share panel, or say "update the published version" (更新发布). The website link stays the same; Mini Program release updates need another review.
- To stop public access for now: for a web app click **下线** (Take offline) or say "take this app offline" (下线这个应用), and the data is kept. For Mini Programs, only the release version can be taken offline; a trial version can only be "解绑" (unbound).
- Go to **设置** > **数据管理** > **应用** (Settings > Data Management > Apps) to see all apps, their links or Mini Program codes, manage cloud services, and click a task name to return to its conversation and keep editing.
- Deleting an app also deletes its cloud data and can't be undone. Export what you need before deleting.

## 7. Or just build a local tool

If you don't need to publish, start from the **Code Development** capsule too, and have it generate code that runs on your computer, for example:

```
请帮我设计一个本地可运行的知识管理小工具，支持新增、搜索、编辑和分类，界面简洁，适合个人日常记录使用，并直接生成可运行的代码。
```

(Design a locally runnable knowledge-management tool with add, search, edit, and categories, a clean interface for personal daily notes, and generate runnable code directly.)

When it errors, describe what you see in the conversation, e.g. "After clicking Save the page goes blank and the console shows TypeError; please find the cause and fix it." Attaching an error screenshot speeds up the fix. Start with a minimum usable version, then add one kind of capability at a time.

More details in the official docs (Chinese): [Web App Development and Publishing](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/App-Publishing/Web-App), [Mini Program Development and Publishing](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/App-Publishing/Mini-Program)
