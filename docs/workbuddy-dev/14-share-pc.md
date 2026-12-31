---
title: 分享到 WorkBuddy：注册应用与 PC 端接入
---

# 分享到 WorkBuddy：注册应用与 PC 端接入

读完这篇，你能在开放平台注册分享应用、拿到应用 ID 和密钥，并在服务端生成签名链接，让用户从你的 Windows / macOS 应用一键把内容分享到 WorkBuddy 的任务输入框。

## 分享能力是什么

第三方应用接入后，用户可以把文本、图片、音频、文件、资源链接等内容从你的应用一键分享到 WorkBuddy。WorkBuddy 校验请求后把内容**预填**到任务输入区，由用户检查、编辑并发送；唤起成功或预填成功都不等于用户已提交任务。

- 开放对象：通过**企业认证**的开发者。
- 支持端：PC 端（Windows / macOS）和移动端（Android / iOS / 鸿蒙）。移动端见 [移动端 SDK 与签名](./15-share-mobile)。
- 客户端版本：用户的 WorkBuddy 需为 **5.8.0 及以上**，更低版本无法唤起分享。

## 1. 注册分享应用

进入开放平台 **第三方接入 → 分享功能接入**，点 **注册应用**，按 **基础配置 → 应用平台信息** 两步填写，可随时存草稿。

![分享功能接入页：右上角「注册应用」，下方是各端开发手册入口](https://img.ishelpful.com/workbuddy-dev/Clipboard_Screenshot_1794229784.png)

**第一步：基础配置**

| 字段 | 必填 | 要求 |
| --- | --- | --- |
| 应用名称 | 是 | 全平台唯一，与官网介绍一致；不能用「Demo」「test」「测试」等字样 |
| 应用 logo | 是 | 不小于 96×96px、不大于 100KB，JPG/PNG，用产品真实图标 |
| 应用简介 | 是 | 与应用实际功能一致，用于审核核验真实性 |
| 应用官网 | 是 | 可正常访问（登录页不算），含应用介绍、服务功能、用户协议、版权信息与备案信息 |
| 申请说明 | 否 | 需要向审核说明的情况，如官网登录账号、主体关系 |

**第二步：应用平台信息**。勾选接入端（至少一个），每端填一张信息卡。PC 端两张卡的开发方式都固定为 deeplink 接入：

| 端 | 需要填 | 怎么取 |
| --- | --- | --- |
| Windows | Windows 应用标识（主程序 exe 名，如 `wemeet.exe`，或产品名称，不要用反域名格式）、代码签名主体、代码签名证书指纹（40 位十六进制，去掉空格）、是否已上架 | 右键 .exe → 属性 → 数字签名 → 详细信息 → 查看证书 |
| macOS | Bundle ID、Team ID（10 位）、是否已上架 | Xcode 的 Bundle Identifier；developer.apple.com → Account → Membership details |

一次取出 Windows 签名主体与指纹（PowerShell）：

```
$sig = Get-AuthenticodeSignature "C:\Path\To\App.exe"
$sig.SignerCertificate.Subject      # 例：CN="XXX Technology Co., Ltd.", O="XXX Technology Co., Ltd.", C=CN
$sig.SignerCertificate.Thumbprint   # 例：A1B2C3D4E5F6…（40 位十六进制）
```

一次取出 macOS 的 Bundle ID 与 Team ID：

```
defaults read /Applications/你的应用.app/Contents/Info.plist CFBundleIdentifier        # 例：com.example.app
codesign -dv --verbose=4 /Applications/你的应用.app 2>&1 | grep TeamIdentifier          # 例：TeamIdentifier=AB12CD34EF
```

::: warning 注意
Windows 应用必须用代码签名证书（OV / EV 证书需企业实名申请）签名后发布，自签名或未签名的无法通过审核。桌面端唤起时不校验发起方签名，这些字段用于登记、唯一性校验与审核核验，填错会在审核阶段被驳回。
:::

## 2. 提交审核

两步填完点 **提交审核**：立即生成应用 ID，状态为「审核中」（此时还不能生成密钥）；7 个工作日内完成审核，审核期间可撤回到编辑态；结果通过开放平台通知中心、WorkBuddy 端内消息中心、开发者邮箱三渠道通知，驳回含原因，改后重提应用 ID 不变。通过后状态变为「已开通」。基础信息提交后固化，变更需平台处理；之后可以随时「新增端」。

应用名称、各端应用标识与签名信息都是全平台唯一的。被他人占用而你确有归属的，发邮件到 [openworkbuddy@tencent.com](mailto:openworkbuddy@tencent.com) 申诉，附软件著作权证书、应用市场后台截图等证明材料。

## 3. 生成密钥

审核通过后，在应用详情（安全配置）点 **随机生成密钥对**，仅主体超管可操作。

![应用详情：生成密钥对后私钥只展示一次](https://img.ishelpful.com/workbuddy-dev/Clipboard_Screenshot_1791615378.png)

- 密钥对在浏览器本地生成（RSA-2048，私钥为 PKCS#8 PEM），私钥不经过平台服务端，生成即生效。
- 生成后展示密钥标识 `kid`，调用分享时随签名参数传入，WorkBuddy 按 `kid` 取公钥验签。
- 私钥**只展示这一次**，关闭弹窗后不再显示、平台也不保存，丢了只能重新生成。私钥要放在你的服务端，不要放进网页、桌面应用或安装包。
- 同时最多 10 对有效密钥，可平滑轮换：先生成新的、把签名切到新 `kid`，再删旧的。删除即时生效。

## 4. 在服务端生成分享链接

PC 端对外是一个 HTTPS 中间页 `https://workbuddy.cn/app/open-deeplink`：你的应用在系统浏览器打开带参数的链接，用户确认后唤起 WorkBuddy；未安装客户端时可引导安装。场景值目前统一为 `newTask`：如果新建任务输入框里已有内容，分享内容会**覆盖**它，否则新建任务并填入。

官方 Node.js 示例：把私钥存成服务端的 `private-key.pem`（保留 PEM 头尾和换行，别提交到代码仓库），代码保存为 `sign.cjs`：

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

运行：

```
APP_ID='你的应用标识' KEY_ID='对应的密钥标识' node sign.cjs
```

用输出的链接确认能唤起 WorkBuddy、消息已预填。**在用户发起分享时再生成签名包**，不要提前生成长期复用。

完整链接格式示例（由临时密钥生成，`app_demo`、`kid_demo` 未登记，不可用于真实分享）：

```
https://workbuddy.cn/app/open-deeplink?appId=app_demo&kid=kid_demo&message=eyJ0aXRsZSI6IkRlbW8iLCJkZXNjcmlwdGlvbiI6IkRlbW8iLCJwYXlsb2FkIjp7ImFjdGlvbiI6InN0YXJ0IiwicHJvbXB0Q29udGVudEJsb2NrcyI6W3sidHlwZSI6InRleHQiLCJ0ZXh0IjoiSGVsbG8gV29ya0J1ZGR5In1dfX0%3D&nonce=9f2c8b1a6d4e7035c8a912f0b7d6e453&scene=newTask&timestamp=1791515336&sig=s%2Bbo02%2BkPMj%2BbJV9iuzAxsIo3oEoPVYLl%2FkgPqQe4J0MTEEqa2kxmSssB%2Bg%2BzhsD1UZrNTlMPLQfUbApszCx05ujCKJ%2Fmn5u3QdoiWsIwl7dejptqHLI9iLIndlVroeliQ7r1mKtZNjLElWH4GNCeQbA2taPZanBcrcTQ5LXPXRRouxmryDPq%2FgbFKH9%2FU5vAoZUFEnKI1NqMs1W2QkEvLhj6kDOz2NmffZK64mHrpMlip6v3hD3ImPECWen1xmJJhetTV4Iy8bsinsio3PG7ccNf9dqYtpevWPlQlQhl09GVvhfNrKjQREkJG5Y6SkA3pIoB8vbNdLSH09D1UgV2Q%3D%3D
```

其中 `message` 解码后的 JSON：

```
{"title":"Demo","description":"Demo","payload":{"action":"start","promptContentBlocks":[{"type":"text","text":"Hello WorkBuddy"}]}}
```

## 5. 参数与消息结构

链接共七个查询参数，用 `URLSearchParams` 编码，不要手动拼接 Base64 里的 `+`、`/`、`=`：

| 参数 | 格式 |
| --- | --- |
| `appId` | 开放平台分配的应用标识 |
| `kid` | 与签名私钥配套的密钥标识 |
| `message` | UTF-8 JSON 的标准 Base64；原始 JSON 最多 16,384 字节 |
| `nonce` | 安全随机 16 字节转成的 32 位小写十六进制 |
| `scene` | 固定 `newTask` |
| `timestamp` | Unix **秒级**时间戳的十进制字符串 |
| `sig` | RS256 签名的标准 Base64，本身不参与签名串 |

`message` 解码后是 `WorkBuddyMessage`：`title`（不超过 50 字）、`description`（不超过 200 字）、`payload`。`payload` 即 `TaskPayload`：

| 字段 | 说明 |
| --- | --- |
| `action` | 目前支持 `start` |
| `promptContentBlocks` | 有序内容块数组，最多 50 个，文本类合计不超过 8,000 字符 |
| `connectorIds` | 需要指定连接器时填写，须为已发布且与分享应用同主体的连接器 |

内容块类型：`text`（`text`）、`image` / `audio`（`uri` 必填，可选 `mimeType`、`name`；http(s) 下载或 `file://` 复制到工作空间作为附件，远程下载失败降级为资源链接）、`resource`（字段嵌在 `resource` 子对象里，`resource.uri` 必填）、`resource_link`（`uri`、`name` 必填，平铺在顶层，以链接胶囊展示）。表外字段一律丢弃，包括内嵌的 Base64 `data` / `blob`——PC 端不要依赖把媒体直接嵌进消息。

## 6. 签名步骤

签名算法 **RS256**（RSA PKCS#1 v1.5 + SHA-256），用与 `kid` 配套的私钥，建议在服务端完成：

1. 构造消息对象并序列化为 JSON，原始 UTF-8 不超过 16,384 字节；签名与传输之间不要重新序列化。
2. 对 JSON 字节做**一次**标准 Base64 得到 `message`。
3. 生成 32 位小写十六进制 `nonce` 和秒级 `timestamp`。
4. 对 `appId`、`kid`、`nonce`、`timestamp`（以及示例代码中的 `scene`）的**值**分别做标准 Base64。
5. 按键名 ASCII 顺序用 `&` 拼接待签名串，例如：

```
appId=Base64(appId)&kid=Base64(kid)&message=message&nonce=Base64(nonce)&timestamp=Base64(timestamp)
```

6. 对待签名串的 UTF-8 字节做 RS256 签名，结果标准 Base64 得到 `sig`。
7. 把**原始**字段值和 `sig` 交给 `URLSearchParams` 组成链接（不是签名串里的 Base64 值）。
8. 时效：要求 `-30 ≤ 平台当前时间 − timestamp ≤ 300` 秒。同次分享重试保留原包；新分享或包过期要重新生成 `nonce`、`timestamp`、`sig`。同一 `appId + nonce` 最多验签成功 3 次。

::: warning 待签名串到底含不含 scene？
官方文档自相矛盾：参数表说「前六项参与签名」，示例代码 `sign.cjs` 的待签名串也包含 `scene=Base64(scene)`；但第 6 步的文字和格式示例只列了 `appId → kid → message → nonce → timestamp`。以能通过验签的官方 `sign.cjs` 为准，调试时先对比双方的待签名串原文。另外「生成密钥」一节写签名算法「PSS 填充」，而签名步骤、示例代码和平台密钥页都写 PKCS#1 v1.5，同样以示例代码为准。
:::

## 7. 排错与上线检查

| 现象 | 优先检查 |
| --- | --- |
| 无法唤起客户端 | WorkBuddy 是否安装且为 5.8.0 及以上；中间页链接和参数是否正确 |
| 应用不可用 | 应用是否已审核、启用 |
| 身份不符 | PC 端登记信息、测试与正式构建是否一致 |
| 验签失败 | `kid` 与私钥是否配套；字段顺序；Base64 与 URL 编码 |
| 请求过期或重复 | 服务端时钟、秒 / 毫秒单位、`nonce` 是否为新分享重新生成 |
| 内容未预填 | 原始 JSON 字节数、内容块类型、资源可读性、内容审查结果；先用纯文本最小消息排除 |

上线前至少验证：纯文本经中间页正常分享、未安装客户端、错误私钥、过期请求、重复请求、身份不符、不可访问资源。不要把私钥或完整真实分享链接提交到问题工单。

## 品牌标识要求

在你应用里唤起分享的入口要展示 WorkBuddy 标识，素材从 [WorkBuddy 品牌中心](https://5864e0de6f1f4cf1a9444ae3ebb70ce2.app.codebuddy.work/) 下载。只能用于分享相关入口；不得拉伸变形、改色；视觉显著性不得高于你自己的品牌；统一写作 **WorkBuddy**，描述用「分享到 WorkBuddy」，不用「官方」「授权」「合作伙伴」等表述。

更多细节见官方文档：[第三方应用 · 分享能力接入](https://open.workbuddy.cn/docs/third-party-app)
