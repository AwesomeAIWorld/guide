---
title: Files, deliverables, and Pages
---

# Files, deliverables, and Pages

Give the Bot materials, then have it hand back a deliverable you can check, edit, and pass along. For results you'll come back to or share, have it build a Page.

## 1. Upload materials

Click the attachment button in the message box, or drag files straight into it; images and links can be pasted directly.

Commonly supported formats: images, audio, video; PDF and plain text; Word, Excel, PowerPoint; CSV, JSON, YAML, source code; HTML and email files; Jupyter notebooks.

Desktop limits:

| Item | Limit |
| --- | --- |
| Attachments per message | 20 |
| Images | 25 MB each, 200 MB total per message |
| Documents, audio, and other files | 250 MB each |
| Video | 1 GB each |

Files over the limit are flagged as too large and left out; send the rest in another message. Encrypted, corrupted, or unusual formats may not be readable; try exporting them to PDF, CSV, plain text, or images first.

On mobile, you can also choose **Grok Bot** from the system share sheet in another app, pick a Bot in **To:**, optionally **Add a note**, and tap **Send**.

::: tip Say what each attachment is for
For example: "The PDF is the signed policy, and the spreadsheet is this month's transactions. Check the spreadsheet against the policy, note the clause for each exception, and return a new spreadsheet and a short summary. Don't modify the original files."
:::

**Sharing links**: for pages the Bot can reach from its computer or a connected app, just paste the link. Private pages require signing in on the Bot's computer or connecting the corresponding app (see [Connect apps and use the cloud computer](./06-apps-and-computer)).

**Moving files to and from cloud storage and email**: once Google Drive, OneDrive, SharePoint, Gmail, or Outlook is connected, the Bot can save files to those accounts and attach them to email drafts, and it can also pull cloud files or email attachments onto its own computer to work on (Google Docs/Sheets/Slides/Drawings become `.docx`, `.xlsx`, `.pptx`, `.png`). Remember to tell it where to save. Saving to Google Drive always creates a new file; OneDrive and SharePoint refuse when a file with the same name exists, unless you explicitly tell it to overwrite.

## 2. Ask for a checkable deliverable

When assigning work, state the deliverable and the acceptance criteria, for example:

- A document with headings and source links
- A spreadsheet with columns and formulas defined
- Slides with speaker notes
- A folder of screenshots and logs
- An unsent draft
- A one-line conclusion followed by the evidence

For important work, you can have the Bot list these separately: facts found in sources, assumptions or inferences, actions completed, actions waiting for approval, and open questions.

## 3. Review and revise deliverables

Files, images, links, and tool results appear as cards in the conversation. Click one to preview it, then you can save the file, open the source link, or keep giving feedback.

Have the Bot **edit the original file** rather than make a new one:

> Update the report you just made. Add source links to the first two claims, and replace the last table with a CSV attachment.

**Finding past deliverables: Library**. Click the Bot's name at the top of the conversation (**View conversation details**) and open the **Library** tab. It lists, under **Today**, **This week**, and **Older**, the pages, files, and apps this Bot made, plus images, videos, and links it sent (your own uploads aren't included).

- On a row, **More actions** (three dots) → **Pin** to pin it, **Unpin** to unpin.
- On desktop you can filter by type: **Pages**, **Media**, **Links**, **Files**, **Apps**, **Pinned**; **All** shows everything again.
- On mobile: tap the Bot's name to open its profile → **Library**.

**Images and video**: the Bot only generates them when you ask. On desktop, click an image to view it full screen, right-click to **Copy image** / **Save image…**, and for video **Save video…**; on mobile, long-press an image for **Copy Image** and **Save to Photos**. Don't use generated images for charts or tables; ask for a Page instead.

## 4. What a Page is

A Page is a readable, usable, shareable page the Bot makes from its work, such as a report, dashboard, or tracker. Chat answers scroll away, but a Page stays in the Bot's Library, and the Bot always edits the same page, so links you've sent keep working.

A Page can include: text, tables, and charts (you can ask for your brand colors); images the Bot generated or saved as files (external images don't display); filters, tabs, and toggles that switch views without changing content; buttons that run a routine or perform an action in a connected app; and live numbers read from connected apps when it's opened.

Use a Page when you'll come back to it or share it with others. Keep quick Q&A in chat. When writing the request, say **who the page is for and what decision it should support**, and the Bot will put the answer up front.

## 5. Build a page and share it

### Step 1: Ask for it in the conversation

Describe its purpose and contents, for example:

> Build a dashboard of signups, trials, and conversions for the last 30 days.

> Make a page that compares the three quotes in this thread, with a table and a short recommendation.

The Bot posts the page as a card in the conversation; click it to view. On desktop, when a page is open the chat box floats over it, so you can view and chat at the same time; after the page updates, the old card shows **Updated below**.

### Step 2: Revise the page

- Ask the Bot that made the page to change it directly: on desktop, type in the chat box on the page; on mobile, say it in the conversation.
- Rename (desktop): click the page title, type a new name, and press Enter.
- **Inline comments** (desktop):
  1. Click the **Comment** button at the top of the page, or press `Cmd/Ctrl+Shift+C`.
  2. Click the chart, table, or heading you want changed, or select some text and click **Comment**.
  3. Write what to change and press Enter. You can add several comments in a row.
  4. Send your next message; the comments go with it, and the Bot changes only the parts you selected.
  5. When finished, click **Done commenting** or press the shortcut again.

### Step 3: Keep it up to date (optional)

Have the Bot set up a routine, for example "Refresh this dashboard every weekday at 8:00 AM." You can also have it add a button: "Add a button that runs the weekly pipeline routine." Only the page owner can use buttons, and each click asks for confirmation, **Run** or **Cancel**; buttons don't work in group chats.

### Step 4: Share

New pages are visible only to you by default, and only the owner can change who has access.

1. Open the page and click **Share** at the top (on mobile, tap the share button).
2. Choose who can open it:

| Option | Who can open it |
| --- | --- |
| **People you invite** | You and the teammates/groups you add (read-only). Shown as **Private to you** on personal accounts |
| **Everyone at** your team / **Your team** | All team members, sign-in required |
| **Everyone in your organization** | Everyone in the organization, sign-in required (only some teams have this) |
| **Anyone with the link** | Anyone, no sign-in required |

3. Click **Copy link** (on mobile, tap **Share** to open the system share sheet).

Once shared, the page has an address on `pages.grok.bot`.

::: warning Note
Only **Anyone with the link** opens without signing in, so don't choose it if the page contains anything private. When sharing, choose the narrowest scope that meets your needs.
:::

### Save as PDF

1. On desktop, open the page and click **Share**.
2. Click the arrow button **Open in browser** next to **Copy link**.
3. At the top of the browser page, click **Download PDF**, and choose **Save as PDF** in the print dialog.

### Find or delete a page

- Find: on desktop, press `Cmd/Ctrl+K` and type the title, or go to the Bot's Library. You can manage sharing for all shared pages in one place under **Grok Bot Pages** in the [dashboard](https://grok.com/dashboard/shared-resources).
- Delete: in the desktop Library, on the page's row, **More actions** → **Delete…** → **Delete page**. After deletion, nobody can access it and the link stops working.

For more details, see the official docs: [Make and share a page](https://docs.grok.com/grok-bot/make-and-share-a-page)
