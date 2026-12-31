---
title: "Share to WorkBuddy: Register an App and Integrate on PC"
---

# Share to WorkBuddy: Register an App and Integrate on PC

After reading this, you'll be able to register a sharing app on the Open Platform, get its app ID and keys, and generate signed links on your server so users can share content from your Windows / macOS app straight into WorkBuddy's task input.

## What sharing is

Once integrated, users can share text, images, audio, files, resource links, and more from your app to WorkBuddy in one step. WorkBuddy validates the request and **pre-fills** the content into the task input, where the user reviews, edits, and sends it; a successful launch or pre-fill doesn't mean the user has submitted a task.

- Open to: developers with **company verification**.
- Platforms: PC (Windows / macOS) and mobile (Android / iOS / HarmonyOS). Mobile is in [Mobile SDKs and signing](./15-share-mobile).
- Client version: the user's WorkBuddy must be **5.8.0 or later**; older versions can't be launched for sharing.

## 1. Register a sharing app

Go to **第三方接入 → 分享功能接入** (Third-party integration → Sharing integration) on the Open Platform, click **注册应用** (Register app), and fill in two steps, **基础配置 → 应用平台信息** (Basic config → Platform info). Drafts can be saved anytime.

![Sharing integration page: "Register app" at the top right, developer manuals for each platform below](https://img.ishelpful.com/workbuddy-dev/Clipboard_Screenshot_1794229784.png)

**Step 1: basic config**

| Field | Required | Requirements |
| --- | --- | --- |
| App name | Yes | Unique platform-wide, consistent with your website; no "Demo", "test", "测试" |
| App logo | Yes | At least 96×96 px, at most 100KB, JPG/PNG, your real product icon |
| App intro | Yes | Matches the app's actual features; used to verify authenticity |
| Website | Yes | Publicly accessible (a login page doesn't count), with app intro, features, user agreement, copyright, and ICP filing info |
| Notes | No | Anything reviewers should know, e.g. a login for your site or entity relationships |

**Step 2: platform info**. Tick at least one platform; each gets an info card. Both PC cards use deeplink integration:

| Platform | You provide | Where to find it |
| --- | --- | --- |
| Windows | Windows app identifier (main exe name such as `wemeet.exe`, or product name; not reverse-domain format), code-signing subject, code-signing certificate thumbprint (40 hex characters, no spaces), whether it's listed | Right-click the .exe → Properties → Digital Signatures → Details → View Certificate |
| macOS | Bundle ID, Team ID (10 characters), whether it's listed | Xcode's Bundle Identifier; developer.apple.com → Account → Membership details |

Get the Windows signing subject and thumbprint in one go (PowerShell):

```
$sig = Get-AuthenticodeSignature "C:\Path\To\App.exe"
$sig.SignerCertificate.Subject      # 例：CN="XXX Technology Co., Ltd.", O="XXX Technology Co., Ltd.", C=CN
$sig.SignerCertificate.Thumbprint   # 例：A1B2C3D4E5F6…（40 位十六进制）
```

Get the macOS Bundle ID and Team ID:

```
defaults read /Applications/你的应用.app/Contents/Info.plist CFBundleIdentifier        # 例：com.example.app
codesign -dv --verbose=4 /Applications/你的应用.app 2>&1 | grep TeamIdentifier          # 例：TeamIdentifier=AB12CD34EF
```

::: warning Note
Windows apps must be signed with a code-signing certificate (OV / EV certificates require company verification); self-signed or unsigned apps won't pass review. The desktop launch doesn't check the caller's signature; these fields are for registration, uniqueness checks, and review, and wrong values get rejected at review.
:::

## 2. Submit for review

After both steps, click **提交审核** (Submit for review): an app ID is generated immediately with status "审核中" (In review), when keys can't be generated yet; review takes up to 7 business days and you can withdraw to edit during it; results arrive via the Open Platform notification center, WorkBuddy's in-app messages, and your developer email; rejections include reasons, and the app ID stays the same when you resubmit. Once approved the status becomes "已开通" (Enabled). Basic info is locked after submission (changes go through the platform), but you can add platforms anytime.

App names and each platform's identifiers and signing info are unique platform-wide. If someone else holds one that's genuinely yours, appeal to [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com) with proof such as a software copyright certificate or an app-store console screenshot.

## 3. Generate keys

After approval, click **随机生成密钥对** (Generate key pair) in the app details (security settings); only the entity's super admin can do this.

![App details: after generating a key pair, the private key is shown only once](https://img.ishelpful.com/workbuddy-dev/Clipboard_Screenshot_1791615378.png)

- The key pair is generated locally in the browser (RSA-2048, private key in PKCS#8 PEM) and the private key never touches the platform's servers; it takes effect immediately.
- The key ID `kid` is shown; send it with the signature parameters, and WorkBuddy uses it to pick the public key.
- The private key is shown **only this once**; after you close the dialog it's gone and the platform doesn't keep it, so losing it means generating a new pair. Keep it on your server, never in web pages, desktop apps, or install packages.
- Up to 10 key pairs can be active at once, which allows smooth rotation: generate a new one, switch signing to the new `kid`, then delete the old one. Deletion takes effect immediately.

## 4. Generate the share link on your server

On PC, the entry point is an HTTPS landing page, `https://workbuddy.cn/app/open-deeplink`: your app opens the link with parameters in the system browser, and after the user confirms, WorkBuddy launches; if the client isn't installed, the page can guide installation. The scene is currently always `newTask`: if the new-task input already has content, the shared content **overwrites** it; otherwise a new task is created and filled.

The official Node.js example: save the private key on your server as `private-key.pem` (keep the PEM header, footer, and line breaks; don't commit it), and save the code as `sign.cjs`:

```
const fs = require("node:fs");
const crypto = require("node:crypto");

const b64 = (value) => Buffer.from(value, "utf8").toString("base64");
const appId = process.env.APP_ID;
const kid = process.env.KEY_ID;
if (!appId || !kid) throw new Error("缺少 APP_ID 或 KEY_ID");

const messageObject = {
  title: "分析仓库",
  description: "请总结仓库结构",
  payload: {
    action: "start",
    promptContentBlocks: [{ type: "text", text: "分析这个仓库" }],
  },
};
const messageJson = JSON.stringify(messageObject);
if (Buffer.byteLength(messageJson, "utf8") > 16384) {
  throw new Error("原始消息 JSON 超过 16 KiB");
}

const packet = {
  appId,
  kid,
  message: b64(messageJson),
  nonce: crypto.randomBytes(16).toString("hex"),
  scene: "newTask",
  timestamp: String(Math.floor(Date.now() / 1000)),
};
const signingText = [
  `appId=${b64(packet.appId)}`,
  `kid=${b64(packet.kid)}`,
  `message=${packet.message}`,
  `nonce=${b64(packet.nonce)}`,
  `scene=${b64(packet.scene)}`,
  `timestamp=${b64(packet.timestamp)}`,
].join("&");

packet.sig = crypto
  .sign("sha256", Buffer.from(signingText, "utf8"), {
    key: fs.readFileSync("./private-key.pem", "utf8"),
    padding: crypto.constants.RSA_PKCS1_PADDING,
  })
  .toString("base64");

const query = new URLSearchParams(packet).toString();
console.log(`https://workbuddy.cn/app/open-deeplink?${query}`);
```

Run it:

```
APP_ID='你的应用标识' KEY_ID='对应的密钥标识' node sign.cjs
```

Use the printed link to confirm WorkBuddy launches and the message is pre-filled. **Generate the signed packet when the user starts sharing**; don't pre-generate links and reuse them.

A complete link format example (generated with a throwaway key; `app_demo` and `kid_demo` aren't registered, so it can't be used for real sharing):

```
https://workbuddy.cn/app/open-deeplink?appId=app_demo&kid=kid_demo&message=eyJ0aXRsZSI6IkRlbW8iLCJkZXNjcmlwdGlvbiI6IkRlbW8iLCJwYXlsb2FkIjp7ImFjdGlvbiI6InN0YXJ0IiwicHJvbXB0Q29udGVudEJsb2NrcyI6W3sidHlwZSI6InRleHQiLCJ0ZXh0IjoiSGVsbG8gV29ya0J1ZGR5In1dfX0%3D&nonce=9f2c8b1a6d4e7035c8a912f0b7d6e453&scene=newTask&timestamp=1791515336&sig=s%2Bbo02%2BkPMj%2BbJV9iuzAxsIo3oEoPVYLl%2FkgPqQe4J0MTEEqa2kxmSssB%2Bg%2BzhsD1UZrNTlMPLQfUbApszCx05ujCKJ%2Fmn5u3QdoiWsIwl7dejptqHLI9iLIndlVroeliQ7r1mKtZNjLElWH4GNCeQbA2taPZanBcrcTQ5LXPXRRouxmryDPq%2FgbFKH9%2FU5vAoZUFEnKI1NqMs1W2QkEvLhj6kDOz2NmffZK64mHrpMlip6v3hD3ImPECWen1xmJJhetTV4Iy8bsinsio3PG7ccNf9dqYtpevWPlQlQhl09GVvhfNrKjQREkJG5Y6SkA3pIoB8vbNdLSH09D1UgV2Q%3D%3D
```

The decoded JSON of its `message`:

```
{"title":"Demo","description":"Demo","payload":{"action":"start","promptContentBlocks":[{"type":"text","text":"Hello WorkBuddy"}]}}
```

## 5. Parameters and message structure

The link has seven query parameters. Encode them with `URLSearchParams`; don't hand-concatenate the `+`, `/`, `=` in Base64:

| Parameter | Format |
| --- | --- |
| `appId` | App ID assigned by the Open Platform |
| `kid` | Key ID matching the signing private key |
| `message` | Standard Base64 of UTF-8 JSON; raw JSON up to 16,384 bytes |
| `nonce` | 32 lowercase hex characters from 16 secure random bytes |
| `scene` | Always `newTask` |
| `timestamp` | Unix timestamp in **seconds** as a decimal string |
| `sig` | Standard Base64 of the RS256 signature; not part of the signing string |

Decoded, `message` is a `WorkBuddyMessage`: `title` (up to 50 characters), `description` (up to 200), and `payload`. `payload` is a `TaskPayload`:

| Field | Description |
| --- | --- |
| `action` | Currently `start` |
| `promptContentBlocks` | Ordered content blocks, up to 50, text content up to 8,000 characters total |
| `connectorIds` | Connectors to use, if any; must be published and owned by the same entity as the sharing app |

Content block types: `text` (`text`); `image` / `audio` (`uri` required, optional `mimeType`, `name`; http(s) is downloaded or `file://` copied into the workspace as an attachment, falling back to a resource link if the download fails); `resource` (fields nested in a `resource` sub-object, `resource.uri` required); `resource_link` (`uri` and `name` required, flat at the top level, shown as a link capsule). Any other fields are dropped, including embedded Base64 `data` / `blob`, so on PC don't rely on embedding media in the message.

## 6. Signing steps

The algorithm is **RS256** (RSA PKCS#1 v1.5 + SHA-256) with the private key matching `kid`, ideally on your server:

1. Build the message object and serialize it to JSON; raw UTF-8 up to 16,384 bytes. Don't re-serialize between signing and sending.
2. Base64-encode the JSON bytes **once** to get `message`.
3. Generate a 32-character lowercase hex `nonce` and a seconds `timestamp`.
4. Base64-encode the **values** of `appId`, `kid`, `nonce`, `timestamp` (and `scene`, as the sample code does) separately.
5. Join the signing string with `&` in ASCII key order, for example:

```
appId=Base64(appId)&kid=Base64(kid)&message=message&nonce=Base64(nonce)&timestamp=Base64(timestamp)
```

6. RS256-sign the UTF-8 bytes of the signing string and Base64 the result to get `sig`.
7. Build the link from the **raw** field values plus `sig` with `URLSearchParams` (not the Base64 values used in the signing string).
8. Freshness: `-30 ≤ platform time − timestamp ≤ 300` seconds. Retries of the same share reuse the original packet; a new share or an expired packet needs a new `nonce`, `timestamp`, and `sig`. The same `appId + nonce` can pass verification at most 3 times.

::: warning Does the signing string include scene?
The official docs contradict themselves: the parameter table says "the first six take part in signing", and the sample `sign.cjs` includes `scene=Base64(scene)` in the signing string; but step 6's text and format example list only `appId → kid → message → nonce → timestamp`. Go by the official `sign.cjs`, and when debugging, compare both sides' raw signing strings first. Also, the key-generation section mentions "PSS padding", while the signing steps, sample code, and the platform's key page all say PKCS#1 v1.5; again, follow the sample code.
:::

## 7. Troubleshooting and launch checks

| Symptom | Check first |
| --- | --- |
| Client won't launch | WorkBuddy installed and 5.8.0+; landing page link and parameters correct |
| App unavailable | App reviewed and enabled |
| Identity mismatch | PC registration info; test vs. production builds |
| Signature check fails | `kid` matches the private key; field order; Base64 and URL encoding |
| Expired or duplicate request | Server clock, seconds vs. milliseconds, new `nonce` per share |
| Content not pre-filled | Raw JSON size, block types, resource readability, content review; rule things out with a minimal text-only message |

Before launch, verify at least: text-only sharing through the landing page, client not installed, wrong private key, expired request, duplicate request, identity mismatch, and unreachable resources. Don't put private keys or full real share links in support tickets.

## Brand mark requirements

Your sharing entry points must show the WorkBuddy mark; get assets from the [WorkBuddy brand center](https://5864e0de6f1f4cf1a9444ae3ebb70ce2.app.codebuddy.work/). Use it only on sharing-related entries; don't stretch or recolor it; it must not be more prominent than your own brand; always write **WorkBuddy**, describe it as "分享到 WorkBuddy" (Share to WorkBuddy), and avoid words like "official", "authorized", or "partner".

More details in the official docs (Chinese): [Third-party apps · Sharing](https://open.workbuddy.cn/docs/third-party-app)
