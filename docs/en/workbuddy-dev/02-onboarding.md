---
title: Verification and Developer Profile
---

# Verification and Developer Profile

After reading this, you'll be able to pick the right verification type, gather the materials, complete real-name verification, and fill in your public developer profile so you're ready to publish assets.

## 1. Pick a verification type

| Type | Who it's for | How it's verified |
| --- | --- | --- |
| Company | Business entities with a business license: companies, partnerships, sole proprietorships, individual businesses | One of: legal-representative verification / Tencent Cloud account quick verification / WeChat Official Account or Mini Program quick verification |
| Other organization | Organizations without a business license: public institutions, government agencies, social groups, private non-enterprise units, foundations, law firms, media, etc. | One of: Tencent Cloud account quick verification / WeChat Official Account or Mini Program quick verification |
| Individual | Publishing as an individual | Identity check + face recognition |

![The three company verification methods](https://img.ishelpful.com/workbuddy-dev/1787747236253_phq7cm.png)

Whatever the type, the administrator needs:

- Their own mainland China second-generation resident ID number;
- A phone number registered under their real name;
- An email address that can receive verification codes;
- A phone that can complete face recognition.

## 2. Company verification

1. **Administrator real-name verification** with the materials above.
2. **Upload company information**: upload the business license; the system OCRs the company name, unified social credit code, and legal representative's name. Check the results, enter the public developer nickname, and pass the nickname rules check. Changing key recognized fields may require a second confirmation. If you choose **企业法人实名认证** (legal-representative verification), you also enter the legal representative's ID number and pass a four-element check (company name, credit code, representative name, representative ID).
3. **Complete company verification** by the method you chose:
   - **Legal-representative verification**: the legal representative scans a code and completes face verification;
   - **Tencent Cloud quick verification**: authorize on Tencent Cloud; the license entity must match the Tencent Cloud verified entity;
   - **WeChat Official Account / Mini Program quick verification**: authorize on the WeChat platform; the entities must match.

On success, the system creates a company entity and the verifying account becomes its super administrator. Rules: one account can verify up to 10 company entities; one company can be verified by up to 5 accounts; entities and assets created by different accounts are independent.

::: warning Tencent Cloud quick verification keeps failing?
The two most common causes in the official FAQ: the company name, credit code, and legal representative name must exactly match both the Tencent Cloud "账号信息 → 实名认证" (Account info → Real-name verification) page and the business license; and you must authorize with the Tencent Cloud **main account** that completed company verification. Sub-accounts aren't supported.
:::

## 3. Other-organization verification

Also three steps: **administrator verification → upload organization information → complete organization verification**. Once you pick a method, you can't switch within that attempt.

- Upload any registration certificate that carries a unified social credit code (public institution certificate, social group registration, etc.); no need to pick the document type. The system reads only the organization name and credit code; if recognition fails, re-upload or enter them manually.
- Both channels require the organization to already be verified on Tencent Cloud or WeChat Official Account / Mini Program.
- One credit code can verify only one entity; company and organization entities together are capped at 10 per account.
- This flow doesn't collect a developer nickname. After verification, set it under **设置 → 开发者信息** (Settings → Developer info) before you can publish.

## 4. Individual verification

Required: real name, ID number, phone number, and email. Note:

- Only mainland China second-generation resident IDs are supported; use the Chinese name on the ID;
- One ID can verify only one individual entity across the platform; an ID already verified on another WorkBuddy account can't be reused;
- One account can create at most one individual entity.

## 5. If verification fails

| Situation | What to do |
| --- | --- |
| Identity check failed | Make sure name, ID number, and phone belong to the same person |
| Phone not real-name registered or doesn't match the ID | Use your own real-name phone number |
| Face match failed | Do it yourself in good lighting and retry |
| ID already in use | Sign in with the account that originally verified it |
| Unsupported ID type / overseas entity | Only mainland China IDs and organizations registered in mainland China are supported |
| Third-party entity mismatch | Re-authorize with the same organization's Tencent Cloud or WeChat account |
| Too many attempts | 5 consecutive mismatches lock you out for 5 minutes |

Two other common questions:

- **WeChat Official Accounts Platform raises an alert after authorizing**: after authorization, WeChat keeps pushing event notifications to the Open Platform; this is normal. The authorization is only for a one-time check, so after verification you can revoke it under "账号设置" → "授权管理" / "第三方设置" in the WeChat platform without affecting the result.
- **Asked to verify again after signing back in**: usually you're signed in with a different account, or the previous attempt actually failed. Check status under **设置 → 认证信息** (Settings → Verification info).

## 6. Fill in your developer profile

Verification only collects what it needs. Your public avatar, nickname, bio, and contact details go under **设置 → 开发者信息** (Settings → Developer info); saving applies them to the current entity's developer page.

| Item | Requirements |
| --- | --- |
| Avatar (required) | 512×512 px, up to 5000KB, JPG or PNG; generated from the nickname by default, replaceable |
| Nickname (required) | Unique platform-wide, 2–20 characters; no pure digits or emoji; can't contain terms like "官方 (official), 平台 (platform), 客服 (support), 管理员 (admin), admin", "认证, VIP, 第一, 独家, 保证" (verified, VIP, No. 1, exclusive, guaranteed), or "测试, test, demo, 试用" (test, trial); non-Tencent entities can't imitate Tencent brands |
| Bio (required) | 20–120 characters, stating your focus and main assets without exaggeration |
| Contact | At least 1: official website, contact email, or WeChat Official Account |

The developer page shows your avatar, nickname, verification badge (plus the full company name for company entities), bio and contacts, and your published assets grouped by type. If content violates the rules, the platform may reset the avatar, hide contacts, limit the page, or, in serious cases, take assets down.

More details in the official docs (Chinese): [Joining the Open Platform](https://open.workbuddy.cn/docs/onboarding), [Developer profile](https://open.workbuddy.cn/docs/developer-profile)
