---
title: Monetization and Operations Data
---

# Monetization and Operations Data

After reading this, you'll be able to turn on monetization, make a skill or expert a one-time or monthly paid asset, offer a free trial for paid experts, view and withdraw income, and read every metric in the operations data.

## Part 1: Monetization

Once enabled, you can publish **paid skills and experts** on the Open Platform, usable only after purchase. Only these two asset types are supported for now, with two pricing models: one-time purchase and monthly subscription.

### 1. Turn it on

1. Go to **收入变现** (Monetization) on the Open Platform, read the intro page (requirements, paid-asset rules, settlement), and click **开通** (Enable).
2. Fill in details by entity type: individuals give real name, ID type and number, phone, and payout info; companies give company name, unified social credit code, business license and other qualifications, legal representative / contact info, and corporate payout info.
3. Wait for review; progress is shown on the page, and rejections give reasons so you can fix and resubmit.
4. After approval, follow the prompt to **sign the agreement by scanning with WeChat**, which sets up settlement and payouts.
5. Once signed, monetization is on and the page switches to **收入管理** (Income management).

If your entity type isn't supported, tell customer service. If review or signing gets stuck, the official FAQ says WeChat returns a review result within 24 hours at most; you can also call 95017 or ask via the Tencent Customer Service official account.

### 2. Publish a paid asset

When publishing a skill or expert, you'll see a "paid or not" setting:

- **Free**: users install and use it directly;
- **One-time payment**: set a fixed price; buyers own access permanently; suited to stable assets delivered once;
- **Monthly payment**: set a monthly price; usable during the subscription, renew to continue; suited to assets that need ongoing updates.

::: warning Note
The "paid or not" choice can't be changed after you pick it, so decide before publishing. The official FAQ explains that paid features are still in beta, and switching to paid isn't supported to avoid affecting users who already installed the asset.
:::

### 3. Offer a free trial for paid experts

After choosing one-time or monthly payment you can turn on **免费试用** (Free trial). It's off by default and currently only for paid experts (skills will follow):

- **领取后有效期** (Validity after claiming) is in hours, up to 240; the clock starts when claimed, with unlimited use during that time.
- Each user can claim one trial per asset; users who bought or refunded it can't.
- Trials create no orders and no revenue share; a purchase after the trial settles normally.
- After publishing, open **资产管理** (Asset management) and click the edit button next to the price to toggle the trial or change its length; no review needed, effective immediately, and only for users who claim afterward.
- See claims, conversations started, trial-to-purchase conversion, and trial conversion revenue under **试用数据** (Trial data) in Monetization.

![Payment settings dialog: pricing model, amount, free trial, and validity after claiming](https://img.ishelpful.com/workbuddy-dev/90772693.png)

Limits on the user side: free trials are desktop-only; experts on trial can't be used in projects, assistants, or automations, and only with the platform's built-in models; ended trials stay in "我购买的" (My purchases) for 30 days.

### 4. Income and withdrawals

- **Income management**: income breakdown by asset and pricing model, plus itemized transaction and settlement statements.
- **Payout account**: view the bound account and change it via WeChat if needed.
- **Withdraw**: click withdraw and finish in WeChat. Orders can be withdrawn 30 days after they're placed, when the platform takes its service fee and WeChat Pay takes its payment fee.

### 5. Refunds and asset protection

Both one-time and subscription assets support **7-day no-questions-asked refunds**, which users request from pages like "我的专家" (My experts) and "已安装的技能" (Installed skills); the same asset can be refunded at most 3 times, after which it can't be bought again; purchases after a trial are also refundable, and a refund rules out claiming that asset's trial again. The platform says paid assets are encrypted and run in the cloud; report any malicious redistribution.

## Part 2: Operations data

The Open Platform provides operations data for skills, connectors, and experts (and Buddy apps). Data updates **T+1**, so today's numbers appear tomorrow.

| Applies to | Metric | Definition |
| --- | --- | --- |
| All | Active users | Distinct users with at least one valid use (conversation, call, or entry) in the period |
| All | Uses per user | Calls / active users |
| All | Next-day retention | Share of first-time users who use it again on day T+1 (needs 2 days since publishing) |
| All | Next-week retention | Share of first-time users who use it again on day T+7 (needs 8 days since publishing) |
| Experts | Summons / calls | Times users clicked to summon the expert / times WorkBuddy read agent.md |
| Skills | Summons / calls | Times users clicked to summon the skill / times WorkBuddy read skill.md |
| Connectors | Connections / successful connections / success rate | Completed auth flows (success, failure, timeout) / successful ones / the ratio |
| Connectors | Calls | Calls made through successfully connected connectors |
| Buddy apps | Impressions / entries | Times the detail page or entry card was shown / times users clicked in |

::: tip High error rate on an expert?
The platform suggests trying the asset locally and watching for failed retries during the task, then fixing what you find.
:::

## Contact

Email: [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com)

More details in the official docs (Chinese): [Monetization](https://open.workbuddy.cn/docs/monetization), [Operations data](https://open.workbuddy.cn/docs/operations-data), [Contact](https://open.workbuddy.cn/docs/contact)
