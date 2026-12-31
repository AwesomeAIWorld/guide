---
title: Library and Knowledge Bases
---

# Library and Knowledge Bases

After this chapter you can put your everyday materials into the WorkBuddy library, connect Tencent Docs and Lexiang, have the Agent work directly from them, and then save and share the results.

## 1. Get to know the library's sections

Click **资料库** (Library) in the left sidebar:

<!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/library-1.BQVKtzxz.png | Library page and its sections on the left -->

- **最近** (Recent): **最近访问** (Recently opened), **与我共享** (Shared with me), **我的收藏** (Favorites).
- **来自任务** (From tasks): lists the files you added in conversations and the final outputs of tasks, grouped as "task group > task conversation > related files". Come here to find past outputs; click a task conversation to go back to it.
- **我的资料** (My materials): your personal space, visible only to you, and the default place where Agent outputs are saved.
- **团队空间** (Team spaces): shared team materials, accessed according to member permissions.
- **连接更多** (Connect more): connect external knowledge services such as Tencent Docs, ima knowledge base and Lexiang.

## 2. Put materials in

Open **我的资料** (My materials) (or a team space) and click **新建** (New) in the top right:

- **新建内容** (New content): Word, Excel, PPT, Markdown, web pages; **更多类型** (More types) adds video, images and more.
- **上传和导入** (Upload and import): upload local files or folders (you can drag them into the dialog), or import content from Tencent Docs.
- **添加链接** (Add link): save a web link into the library.
- **新建文件夹** (New folder): folders can nest, and items can be dragged around at any time.

The easier way is to let the Agent save things: when assigning a task, state in your request which library folder or team space the output should go to, and it lands there directly; you can also ask the Agent to save MD or HTML outputs it has already produced. When done, the Agent tells you exactly where it saved them; if a conversation has several outputs, you can say which one to save. Uploaded `.zip` files are kept as ordinary files; if the archive contains a web page (such as `index.html`), its detail page shows a **转为在线网页** (Convert to online page) button, and the original archive is kept.

::: tip How to arrange folders
The official advice is "project → phase → task"; move anything several people will use into a team space early so you don't have to move it later.
:::

## 3. Have the Agent work from your materials

1. Select a space or document in the library tree and click **···** > **添加到任务** (Add to task) (it is also in the **···** at the top right of a document's detail page). Prefer adding a whole folder or space so the Agent gets fuller context.

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/task-add-to-task.ZmtLAs8j.png | Choosing "Add to task" from the library tree menu -->

2. Ask your question or assign the task directly, with no need to explain the background again. Connected ima, Lexiang and Tencent Docs are also searched, the Agent marks which source each piece came from, and you can tell it to search only certain sources.
3. When the task is done, have the Agent save the new results back to the library so the next analysis can build on them. When you need a file locally, just ask the Agent for a download link (links are temporary; ask again if one expires).

The Agent uses your account's permissions: what you cannot see, it cannot read either.

## 4. Connect Tencent Docs

1. **资料库** > **连接更多** (Library > Connect more), choose **腾讯文档** (Tencent Docs), click **连接** (Connect), and on the authorization page click **通过连接器授权** (Authorize via connector).

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/tencent-doc-2.CZ1TKl8i.png | Tencent Docs authorization page: Authorize via connector -->

2. A browser opens; sign in with WeChat or QQ, tick the agreement and click **同意** (Agree). WorkBuddy can then read, edit and manage the Tencent Docs in your account.
3. Once connected, the card shows a switch; turn it off to pause the connection.

How to use it:

- **Find documents**: start a new task and describe the document you want in plain language (semantic search), or type keywords into the search box at the top right of the library.
- **Reference documents**: select a file in the library and click **添加到任务** (Add to task); or in the task input box click "+" > **添加文件** > **腾讯文档** (Add file > Tencent Docs).
- **Import**: **资料库** > **腾讯文档** (Library > Tencent Docs), **导入** (Import) in the top right, to import local files or a whole folder (folder structure is kept).
- **Save back**: find the file among the outputs on the right, click upload to cloud and choose **腾讯文档** (Tencent Docs). Markdown outputs are saved as Tencent Docs **智能文档** (Smart Docs) with the formatting preserved.
- **Unbind**: **资料库** > **腾讯文档** (Library > Tencent Docs), More (⋯) in the top right > **解除绑定** (Unbind). The original content in Tencent Docs is not deleted (enterprise accounts don't have this option).

## 5. Connect Lexiang

The steps are almost the same as for Tencent Docs:

1. **资料库** > **连接更多** (Library > Connect more), choose **乐享知识库** (Lexiang knowledge base) > **连接** (Connect) > **通过连接器授权** (Authorize via connector).
2. Sign in to Lexiang by WeChat scan, phone number or WeCom (first sign-in requires binding a phone number), then click **继续** (Continue) to finish authorizing.
3. Reference: under **资料库** > **乐享知识库** (Library > Lexiang), **添加到任务** (Add to task) a whole knowledge base or selected files; or in the input box click "+" > **添加文件** > **乐享知识库** (Add file > Lexiang), tick a whole team space, a knowledge base or individual files, and click **确定** (OK).
4. Save back: click upload to cloud on an output and choose **乐享知识库** (Lexiang); you can store it by team space.
5. Unbind: **资料库** > **乐享知识库** (Library > Lexiang), More (⋯) in the top right > **解除绑定** (Unbind).

## 6. Maintain materials with your team

1. In the 「团队空间」 (Team spaces) area of the left column, click **+** to the right of your team's title to create a space (one per project, group or business line is recommended).
2. From the space menu, choose **邀请和管理成员** (Invite and manage members), and invite people with **复制链接** (Copy link) or a QR code. There are four permission levels: **查看** (View), **编辑** (Edit), **管理** (Manage), **无权限** (No access).
3. Collaboration depends on the file type:
   - **MD documents**: select text to comment and discuss; select text and state a request, and AI produces revision suggestions instead of overwriting the original. Changes go into the body only after you accept them one by one or all at once. With many comments, use 「按评论修订」 (Revise from comments) to handle them together.
   - **HTML pages**: select text to call AI and edit it directly; changes show immediately, and several people can edit at once.
   - **CSV**: acts as a data source several people maintain at the same time; HTML pages reading it refresh accordingly.

When the Agent drafts content, you can also have it @ the members who should be notified; they get a notification.

::: tip Edit Office files right in the sidebar
Word, Excel, PPT and Markdown outputs of a task are editable by default in the preview area on the right: make small changes by hand, and for bigger ones select the content, click 「AI 编辑」 (AI Edit) and write your request. In that input box, **Enter** only adds it to the conversation input box, while **Cmd + Enter** (**Ctrl + Enter** on Windows) sends it directly. Places changed by AI are highlighted in light yellow and can be undone.
:::

## 7. Publish a page as a link

Your colleagues can't open a local HTML page's `file://` address; publish it to share:

1. Open the HTML page, click the **分享** (Share) icon in the top right, switch to the **发布** (Publish) tab and turn on **发布为网站** (Publish as website).

   <!-- IMG: https://download.codebuddy.cn/web/docs/92491a1d277e1fd41aeec3b7d6dcf5bc259f8f94/docs/static/publish-as-website.wn29MtFZ.png | The "Publish as website" switch on the Publish tab of the Share dialog -->

2. Copy the link below the switch (on the `workbuddy.link` domain), or share it to WeChat or generate a QR code. The page is also saved to the library.
3. To let others edit with you, switch to the **邀请协作** (Invite to collaborate) tab; the published link is view-only. When you no longer want to share, turn the switch off.

::: warning Note
Once published, anyone with the link can open it. Before publishing, make sure the page and the data it references are fit to be public; and before adding a space or document to a task, make sure it holds nothing sensitive that shouldn't enter the conversation.
:::

More details in the official docs (Chinese): [资料库](https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Library)
