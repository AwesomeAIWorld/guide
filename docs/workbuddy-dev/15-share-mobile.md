---
title: 分享到 WorkBuddy：移动端 SDK 与签名
---

# 分享到 WorkBuddy：移动端 SDK 与签名

读完这篇，你能在 iOS、Android 或鸿蒙应用里集成 WorkBuddy Open SDK，完成注册、检测安装、分享文本 / 链接 / 图片 / 文件，按需在后台生成签名包，并在内容没到达 WorkBuddy 时逐项排查。

先在开放平台注册分享应用、登记移动端信息、拿到 `appId` 与 `kid`，见 [注册应用与 PC 端接入](./14-share-pc)。

## 1. 下载 SDK

当前版本 v0.1.0，三端都尚未发布到公共仓库，需从官方下载：

| 端 | SDK | 示例工程 |
| --- | --- | --- |
| Android | [WorkBuddyOpenSDK-Android-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenSDK-Android-0.1.0.zip)（本地 Maven 仓库） | [WorkBuddyOpenDemo-Android-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenDemo-Android-0.1.0.zip) |
| iOS | [WorkBuddyOpenSDK-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenSDK-0.1.0.zip)（XCFramework，支持 SPM 与 CocoaPods） | [WorkBuddyOpenDemo-ios.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenDemo-ios.zip) |
| HarmonyOS | [workbuddy-open-sdk-0.1.0.har](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/workbuddy-open-sdk-0.1.0.har) | [workbuddy-open-sdk-demo-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/workbuddy-open-sdk-demo-0.1.0.zip) |

三端共同点：`appId` 以 `app_` 开头、5–64 位，只含字母、数字、下划线；`kid` 为 1–128 个可见 ASCII 字符，**即使不签名，`register` 也要传 `kid`**；每个进程（鸿蒙为每个执行环境）只能成功注册一次，且必须显式传入 `NativeShareTransport`，否则分享一律返回 `FAILED / NOT_IMPLEMENTED`。WorkBuddy 不会回跳你的应用，不需要配置回调。

## 2. iOS 集成

环境：iOS 15.0+；通过 Swift Package Manager 或 CocoaPods 接入（同一 target 二选一），不要直接链接裸 `xcframework`。

1. **集成**：Xcode 里 **File → Add Package Dependencies… → Add Local…** 选中解压的 `WorkBuddyOpenSDK` 目录，添加 product `WorkBuddyOpen`；或在 Podfile 里：

```
pod 'WorkBuddyOpenSDK', :path => '../WorkBuddyOpenSDK'
```

2. **配置查询白名单（必需）**：在 `Info.plist` 的 `LSApplicationQueriesSchemes` 中追加两项（iOS 只认前 50 个条目）：

```
<key>LSApplicationQueriesSchemes</key>
<array>
    <string>workbuddy</string>
    <string>workbuddy-opensdk</string>
</array>
```

缺 `workbuddy` 时安装检测返回 `UNKNOWN`；缺 `workbuddy-opensdk` 时分享返回 `FAILED / UNAVAILABLE`。不需要 URL Scheme、Universal Links、Associated Domains 或任何权限。

3. **注册**：在 `application(_:didFinishLaunchingWithOptions:)` 里调用一次（所有方法都在 `@MainActor` 上）：

```
import UIKit
import WorkBuddyOpen

@main
@MainActor
final class AppDelegate: UIResponder, UIApplicationDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        do {
            try WorkBuddyOpen.register(
                appId: "app_YOUR_REGISTERED_ID",
                kid: "key_YOUR_REGISTERED_KEY",
                transport: NativeShareTransport()
            )
        } catch ShareInitializationError.alreadyRegistered {
            // 本进程已注册过，沿用首次配置
        } catch {
            // invalidAppId / invalidKid / unavailableBundleId / invalidIdentity：检查参数和工程配置
        }
        return true
    }
}
```

4. **登记信息**：开放平台登记正式 Bundle ID，Debug 与 Release 不同时都要登记。调试时可打印 `try IOSCallerIdentity.capture().bundleId` 确认实际值。

## 3. Android 集成

环境：接入指南写最低 Android 5.0（API 21）、JDK 17、`compileSdk 34`，启用 AndroidX，用 Kotlin 协程调用 `share`。（「SDK 版本说明」表写的是 Android 6.0（API 23）、compileSdk 35，两处不一致，以实际构建结果为准。）

1. **添加仓库与依赖**：在 `settings.gradle.kts` 添加解压出的 `maven/` 目录，保留 Google / Maven Central：

```
dependencyResolutionManagement {
    repositories {
        maven {
            url = uri("/path/to/distribution/maven")
            content { includeModule("com.tencent.workbuddy", "open-sdk") }
        }
        google()
        mavenCentral()
    }
}
```

```
dependencies {
    implementation("com.tencent.workbuddy:open-sdk:0.1.0")
}
```

2. **Manifest 不用手动改**：AAR 自带 `<queries>`（让 Android 11+ 能看到 WorkBuddy）和只读 FileProvider，会自动合并。**不要用 `tools:node="remove"` 移除 `<queries>`**，否则安装检测可能返回 `NOT_DETECTED`、分享返回 `UNAVAILABLE`。混淆规则也已自带。

3. **注册**：在 `Application.onCreate` 中调用一次。`ShareInitializationException` 继承自 `IllegalStateException`，要先捕获：

```
import android.app.Application
import com.tencent.workbuddy.opensdk.NativeShareTransport
import com.tencent.workbuddy.opensdk.ShareInitializationErrorCode
import com.tencent.workbuddy.opensdk.ShareInitializationException
import com.tencent.workbuddy.opensdk.WorkBuddyOpen

class App : Application() {
    override fun onCreate() {
        super.onCreate()
        try {
            WorkBuddyOpen.register(
                this,
                appId = "app_YOUR_REGISTERED_ID",
                kid = "key_YOUR_REGISTERED_KEY",
                transport = NativeShareTransport(this),
            )
        } catch (e: ShareInitializationException) {
            // e.code == ShareInitializationErrorCode.ALREADY_REGISTERED：本进程已注册，沿用首次配置
        } catch (e: IllegalArgumentException) {
            // appId / kid / 包名 / 证书指纹格式无效
        } catch (e: IllegalStateException) {
            // 无法读取本应用签名证书
        }
    }
}
```

4. **登记信息**：包名（`applicationId`）和签名证书 SHA-256 指纹（64 位**大写**十六进制、**不带冒号**）。用 `keytool` 取 `SHA256:` 一行后去冒号转大写，或在调试构建中打印 SDK 采集到的值：

```
val identity = com.tencent.workbuddy.opensdk.AndroidIdentity.capture(context)
Log.d("WorkBuddy", "${identity.packageName} ${identity.certificateFingerprints}")
```

Debug 与 Release 证书不同要分别登记；使用 Google Play 应用签名等商店重签名的，登记商店提供的指纹。

## 4. 鸿蒙集成

环境：HarmonyOS 6.0.0（API 20）+、DevEco Studio、Stage 模型。

1. **集成**：把 HAR 复制到如 `libs/workbuddy-open-sdk-0.1.0.har`，在模块的 `oh-package.json5` 声明 `"@workbuddy/open-sdk": "file:../libs/workbuddy-open-sdk-0.1.0.har"`，执行 `ohpm install --all`。
2. **配置 querySchemes（必需）**：只能写在 entry 模块的 `src/main/module.json5`：

```
{
  "module": {
    "querySchemes": ["workbuddy", "workbuddy-opensdk"]
  }
}
```

3. **注册**：在主 UIAbility 的 `onCreate` 中调用；要分享图片、文件或缩略图，必须传 `context.cacheDir`，否则这类分享返回 `FAILED / RESOURCE_UNAVAILABLE`：

```
import { AbilityConstant, UIAbility, Want } from "@kit.AbilityKit";
import {
  WorkBuddyOpen,
  NativeShareTransport,
  ShareInitializationError,
  ShareInitializationErrorCode,
} from "@workbuddy/open-sdk";

export default class EntryAbility extends UIAbility {
  onCreate(want: Want, launchParam: AbilityConstant.LaunchParam): void {
    try {
      WorkBuddyOpen.register(
        "app_YOUR_REGISTERED_ID",
        "key_YOUR_REGISTERED_KEY",
        new NativeShareTransport(this.context),
        this.context.cacheDir,
      );
    } catch (error) {
      if (
        error instanceof ShareInitializationError &&
        error.code === ShareInitializationErrorCode.ALREADY_REGISTERED
      ) {
        // 本执行环境已注册，沿用首次配置
      } else {
        // Invalid appId / Invalid kid / Invalid caller identity / Invalid cache directory
      }
    }
  }
}
```

4. **登记信息**：bundleName、appIdentifier（不是开放平台的 `appId`）、签名证书 SHA-256 指纹。最可靠的办法是打印 SDK 采集值：

```
import { HarmonyCallerIdentity } from "@workbuddy/open-sdk";

const identity = HarmonyCallerIdentity.capture();
console.info(
  `${identity.bundleName} ${identity.appIdentifier} ${identity.certificateFingerprint}`,
);
```

## 5. 发起分享

以 iOS 为例，四类请求的构造参数顺序都是：内容 → 可选 `signature`、`metadata` →（文件请求的 `fileName`、`mimeType`）→ `suggestions`：

```
let request = TextShareRequest(
    text: "季度复盘要点：\n1. 收入增长 12%\n2. 新增客户 30 家",
    metadata: ShareMetadata(title: "季度复盘"),
    suggestions: ["总结主要观点", "整理待办事项"]
)
let result = try await WorkBuddyOpen.share(request)
```

| 请求 | 必填 | 在 WorkBuddy 中的效果 |
| --- | --- | --- |
| `TextShareRequest` | `text`，非空，≤ 64 KiB | 填入前台会话输入框；**只有输入框为空时才填入**，超过 20,000 字符会截断 |
| `LinkShareRequest` | `url`，带主机名的 http/https，≤ 16 KiB | 显示为可删除的链接卡片，标题用 `metadata.title`，否则显示 URL |
| `ImageShareRequest` | `image`，PNG / JPEG 原始数据或文件，≤ 20 MiB | 进入图片预览或附件 |
| `FileShareRequest` | `file`，≤ 100 MiB | 进入文件预览或附件；WorkBuddy 插入附件有单文件 20 MiB 等限制 |

几个关键规则：

- 图片要传**原始字节**，不要转成 `UIImage` 后重新编码，否则签名摘要会不匹配。
- 文件务必传带正确扩展名的 `fileName`，否则文件名为 `file`，可能被类型过滤拒绝。
- `metadata` 的标题 ≤ 1 KiB、描述 ≤ 4 KiB、缩略图 PNG / JPEG ≤ 256 KiB（当前 WorkBuddy 只校验不展示缩略图）。
- `suggestions` 只保留前 3 条，WorkBuddy 每条最多显示前 14 个字符，用户点击后追加到正文。
- 内容不会自动发送，也不能选择目标会话或转发给联系人。

处理结果（iOS）：

```
func handle(_ result: ShareResult) {
    switch result.status {
    case .handedOff:
        // 已拉起 WorkBuddy 并交出内容。不代表已到达输入框，也不代表用户已发送
        break
    case .failed:
        switch result.errorCode {
        case .notRegistered:         break // 未调用 register
        case .notImplemented:        break // register 时没有传 NativeShareTransport()
        case .unavailable:           break // 检查 LSApplicationQueriesSchemes 是否声明 workbuddy-opensdk
        case .unsupportedCapability: break // WorkBuddy 未安装或版本不支持，可引导 openAppStore()
        case .payloadTooLarge:       break // 内容超过大小限制
        default:                     break
        }
    case .cancelled:
        break // 预留状态，当前内置 transport 不会返回
    @unknown default:
        break
    }
}
```

`HANDED_OFF` 只表示 SDK 已拉起 WorkBuddy 并交出内容，**不代表**验签通过、内容已进入输入框或用户已发送；WorkBuddy 侧的处理结果不会回传。Android 与鸿蒙的写法见官方文档，状态与错误码三端一致。

## 6. 带签名分享（可选）

签名是可选的。不传 `signature` 时，WorkBuddy 核对 `appId` 与终端身份（包名 / Bundle ID / bundleName 等）；传了则调用开放平台验签，并逐字节比对内容摘要，失败即拒绝，**不会降级为无签名**。两种模式都不能证明发起方一定是你的应用，签名也不是内容审核。

客户端从你的后台拿签名包（5 个字段，均为字符串），原样传入：

```
// 从你自己的后台获取本次分享的签名包
let signature = SignaturePayload(
    kid: payload.kid,             // 必须与 register 时的 kid 完全一致
    message: payload.message,
    nonce: payload.nonce,
    timestamp: payload.timestamp, // 字符串，不要转成数字
    sig: payload.sig
)
let result = try await WorkBuddyOpen.share(
    TextShareRequest(text: text, signature: signature, suggestions: suggestions)
)
```

后台生成签名包：

1. **先定内容**：文本、链接、标题、描述、媒体、缩略图、建议全部确定后再签，签后不能改。
2. **构造业务清单 JSON**：`format` 固定 `"workbuddy.share.v1"`；`clientPlatform` 为 `"android"` / `"ios"` / `"harmonyos"`；`type` 为 `"TEXT"` / `"LINK"` / `"IMAGE"` / `"FILE"`；`callerIdentity` 与登记值一致；`payload`、`metadata` 用摘要对象 `{"byteCount": ..., "sha256": "..."}`（对原始 UTF-8 字节计算，空字符串也要算，和 `null` 不等价）；有建议时加 `suggestions`（前 3 条原文的摘要），没有就省略。
3. **编码**：清单紧凑序列化后做标准 Base64（非 URL-safe）得到 `message`，解码后最多 16,384 字节。
4. **生成** `nonce`（每次重新生成，16–64 个字符，字母数字和 `_`、`-`）与秒级 `timestamp` 字符串；有效窗口 `-30 ≤ 当前时间 − timestamp ≤ 300` 秒。
5. **计算 `sig`**：用 `kid` 对应的私钥按 RS256 签名后 Base64。

官方 iOS 文本分享的清单示例：

```
{
  "format": "workbuddy.share.v1",
  "clientPlatform": "ios",
  "type": "TEXT",
  "callerIdentity": {"bundleId": "com.example.host"},
  "payload": {
    "byteCount": 12,
    "sha256": "a840e8381cf382d9ffa5717d9588c214fe605d9c2061afb2f95af4e96fab396e"
  },
  "metadata": {
    "title": {
      "byteCount": 12,
      "sha256": "7bcb60020d757ee04d230f4c50eb23734444559df5330cc780d733ed6852097c"
    },
    "description": null
  },
  "suggestions": [
    {"byteCount": 18, "sha256": "945c7e05efe6a737741da070b08e0c09590f27e4c62782b4b1ea7d0aabef7e68"},
    {"byteCount": 18, "sha256": "b2ef5682224e068c543a09ef6182e92109dd500d1413d0cc9776100a11245a4e"}
  ]
}
```

::: warning 注意
移动端签名手册的 5.5 节写明「待签名原文的拼接规则以开放平台验签接口说明为准，本文正式发布前补充」，官方 Python 参考代码里的 `sign_by_platform_rule` 也没有实现。在官方补齐前，移动端带签名分享无法只凭文档完成；不签名的分享可以正常使用。另外，手册说「在开放平台为应用登记公钥获得 `kid`」，而注册应用一节是「平台在浏览器生成密钥对」，以开放平台实际界面为准。
:::

## 7. 内容没到 WorkBuddy 怎么查

`share` 返回 `HANDED_OFF` 但输入框里没有内容，说明在 WorkBuddy 侧被拒了：

1. **登录状态**：WorkBuddy 未登录时会暂存请求约 5 分钟（有签名的从 `timestamp` 算起），超时丢弃。
2. **appId** 是否已审核通过。
3. **终端登记**：Android 的包名与证书指纹、iOS 的 Bundle ID、鸿蒙的 bundleName 与 appIdentifier 是否与当前构建一致（Debug / Release 常不同）。
4. **签名**：是否过期、清单与实际内容是否一致、`nonce` 是否复用。
5. **文本没填入**：输入框已有草稿时不会覆盖。
6. **文件没出现**：缺扩展名、类型不支持或超过 20 MiB。
7. **大文件**：iOS 的大文件（≥ 450 KiB）通过剪贴板交接，10 分钟内被改写会失败；Android / 鸿蒙的临时副本最多保留 10 分钟、4 个请求，避免批量分享。

常见错误码：`NOT_REGISTERED`（没注册）、`NOT_IMPLEMENTED`（没传 `NativeShareTransport`）、`UNAVAILABLE`（查询白名单或 `<queries>` 缺失）、`UNSUPPORTED_CAPABILITY`（WorkBuddy 未安装或版本过旧，可引导下载）、`PAYLOAD_TOO_LARGE`、`INVALID_SIGNATURE`（`signature.kid` 与注册的 `kid` 不一致，不是验签结果）。

## 合规要点

官方合规指南要求：在 App 隐私政策中披露 WorkBuddy 分享 SDK（名称、提供方腾讯云计算（北京）有限责任公司、目的、处理的信息类型、隐私政策链接）；**用户同意隐私政策后再调用 `register` 初始化**；只在用户主动触发时调用 `share`，不在后台或未激活状态调用。

更多细节见官方文档：[第三方应用 · 分享能力接入](https://open.workbuddy.cn/docs/third-party-app)
