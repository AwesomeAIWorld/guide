---
title: "Buddy Apps: License to Enterprises"
---

# Buddy Apps: License to Enterprises

After reading this, you'll be able to use an "enterprise order" to license a published Buddy app to a company that has bought WorkBuddy Enterprise, and manage cancellation, early termination, and expiry.

## Key concepts

| Concept | Description |
| --- | --- |
| Target enterprise | A company that has bought WorkBuddy Enterprise and has an admin using the enterprise admin console |
| Enterprise admin | The person managing the company's members in the enterprise admin console (www.workbuddy.cn/admin) |
| Enterprise order | The license record for one Buddy app and one company; the number is system-generated (e.g. `EO-6050u1gow7bp`) |
| License mode | 全员制 (all staff): visible to everyone; 席位制 (seats): the admin assigns seats |
| Authorization link | Entry point for authorizing; valid indefinitely, single use |

Overall flow: you create an enterprise order on the Open Platform → copy the authorization link to the company admin → the admin confirms → the app appears in the company's admin console and the admin assigns it to staff.

## 1. Prerequisites

- The Buddy app is published with distribution set to **发布到企业** (Publish to enterprises): for a published app click **设置** (Settings) to change the scope; for an unpublished one choose it when you click **发布** (Publish).
- Get from the company: enterprise ID and name (the admin finds them under company info in the enterprise console), a contact's name and phone number, and agree on the license mode and duration.

## 2. Create an enterprise order

Go to `开放平台 → 能力管理 → Buddy 应用 → 应用卡片 → 企业单管理 → 新建企业单` (Open Platform → Capability management → Buddy apps → app card → Enterprise orders → New enterprise order), fill in and submit:

| Field | Required | Description |
| --- | --- | --- |
| Enterprise ID | Yes | Unique company identifier |
| Enterprise name | Yes | Must match the enterprise ID; mismatches are flagged immediately |
| License mode | Yes | `全员制` (all staff) / `席位制` (seats) |
| Seats | Required for seats mode | Max employees the admin can assign |
| Duration | Yes | `3 个月` / `半年` / `1 年` (3 months / 6 months / 1 year) |
| Contact name and phone | Yes | Synced to the authorization landing page |

![Create enterprise order dialog](https://img.ishelpful.com/workbuddy-dev/67543367.png)

::: warning Note
For now a Buddy app can send an enterprise order to the same company only once. If the company already had one, you can't create another, so create carefully.
:::

## 3. Send the authorization link to the admin

In the "授权链接" (Authorization link) area of the order details, click **复制链接** (Copy link) and send it by email, WeCom, or another channel. The link never expires; it's single-use and invalidates after the admin confirms; it's bound to the enterprise ID, so only that company's admin can authorize; and it's invalidated if you cancel the order.

![Enterprise order details: authorization link and "Copy link"](https://img.ishelpful.com/workbuddy-dev/67543654.png)

## 4. Wait for the admin to confirm

The admin goes through two pages:

1. **Landing page**: shows the order and license scope; the admin clicks **前往企业版授权** (Go to enterprise authorization).
2. **Confirmation page**: the admin signs in to the enterprise admin console and clicks **确认授权** (Confirm authorization).

The order then becomes **已生效** (Active); the app appears in the company's admin console, the admin assigns staff per the license mode, and employees see and use it from the Buddy app entry. You get an in-site notification.

## 5. Manage enterprise orders

The list filters by status: all / pending authorization / active / pending termination / terminated / cancelled.

| Status | How it happens | Available action |
| --- | --- | --- |
| 待确认授权 (Pending authorization) | Created | Cancel |
| 已生效 (Active) | Admin confirmed | Terminate early |
| 待确认终止 (Pending termination) | You requested termination | — |
| 已终止 (Terminated) | Admin confirmed termination or it expired | — |
| 已取消 (Cancelled) | You cancelled | — |

- **Cancel**: only while pending authorization. Click **取消企业单** (Cancel enterprise order) in the details and confirm; it becomes cancelled and the link stops working.
- **Terminate early**: only while active. Click **提前终止** (Terminate early), give a reason (required) and notes (optional, screenshots allowed); a termination confirmation link is generated for you to send to the admin. Once the admin confirms, it's terminated **immediately** and the app is removed from the admin console. A termination request can't be withdrawn.
- **Expiry**: on the expiry date the order terminates automatically and the app is removed; both you and the admin are notified. The current maximum duration is 1 year.

More details in the official docs (Chinese): [Buddy apps · Enterprise orders](https://open.workbuddy.cn/docs/buddy-app)
