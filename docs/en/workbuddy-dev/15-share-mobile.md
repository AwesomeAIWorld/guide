---
title: "Share to WorkBuddy: Mobile SDKs and Signing"
---

# Share to WorkBuddy: Mobile SDKs and Signing

After reading this, you'll be able to integrate the WorkBuddy Open SDK into an iOS, Android, or HarmonyOS app, register it, detect installation, share text / links / images / files, optionally generate signed packets on your backend, and troubleshoot when content doesn't reach WorkBuddy.

First register a sharing app on the Open Platform, register your mobile platform info, and get your `appId` and `kid`; see [Register an app and integrate on PC](./14-share-pc).

## 1. Download the SDK

The current version is v0.1.0; none of the three is in a public repository yet, so download them from the official links:

| Platform | SDK | Demo project |
| --- | --- | --- |
| Android | [WorkBuddyOpenSDK-Android-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenSDK-Android-0.1.0.zip) (local Maven repository) | [WorkBuddyOpenDemo-Android-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenDemo-Android-0.1.0.zip) |
| iOS | [WorkBuddyOpenSDK-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenSDK-0.1.0.zip) (XCFramework, SPM and CocoaPods) | [WorkBuddyOpenDemo-ios.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/WorkBuddyOpenDemo-ios.zip) |
| HarmonyOS | [workbuddy-open-sdk-0.1.0.har](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/workbuddy-open-sdk-0.1.0.har) | [workbuddy-open-sdk-demo-0.1.0.zip](https://codebuddy-platform-1258344699.cos.accelerate.myqcloud.com/open/static/files/workbuddy-open-sdk-demo-0.1.0.zip) |

Common to all three: `appId` starts with `app_`, 5–64 characters, letters, digits, and underscores only; `kid` is 1–128 visible ASCII characters, and **`register` requires `kid` even if you don't sign**; each process (each execution environment on HarmonyOS) can register successfully only once, and you must pass `NativeShareTransport` explicitly, or every share returns `FAILED / NOT_IMPLEMENTED`. WorkBuddy never calls back into your app, so no callback setup is needed.

## 2. iOS

Requirements: iOS 15.0+; integrate via Swift Package Manager or CocoaPods (one per target); don't link the bare `xcframework` directly.

1. **Integrate**: in Xcode, **File → Add Package Dependencies… → Add Local…**, pick the unzipped `WorkBuddyOpenSDK` folder, and add the `WorkBuddyOpen` product; or in your Podfile:

```
pod 'WorkBuddyOpenSDK', :path => '../WorkBuddyOpenSDK'
```

2. **Query allowlist (required)**: append two entries to `LSApplicationQueriesSchemes` in `Info.plist` (iOS only reads the first 50):

```
<key>LSApplicationQueriesSchemes</key>
<array>
    <string>workbuddy</string>
    <string>workbuddy-opensdk</string>
</array>
```

Without `workbuddy`, installation detection returns `UNKNOWN`; without `workbuddy-opensdk`, sharing returns `FAILED / UNAVAILABLE`. No URL scheme, Universal Links, Associated Domains, or permissions are needed.

3. **Register** once in `application(_:didFinishLaunchingWithOptions:)` (all methods are on `@MainActor`):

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

4. **Register your info**: register the production Bundle ID on the Open Platform, and both if Debug and Release differ. Print `try IOSCallerIdentity.capture().bundleId` in a debug build to confirm the actual value.

## 3. Android

Requirements: the integration guide says minimum Android 5.0 (API 21), JDK 17, `compileSdk 34`, AndroidX enabled, and Kotlin coroutines to call `share`. (The "SDK versions" table says Android 6.0 (API 23) and compileSdk 35; the two disagree, so go by your actual build.)

1. **Add the repository and dependency**: add the unzipped `maven/` folder in `settings.gradle.kts`, keeping Google / Maven Central:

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

2. **No manual manifest changes**: the AAR ships a `<queries>` entry (so Android 11+ can see WorkBuddy) and a read-only FileProvider, merged automatically. **Don't remove `<queries>` with `tools:node="remove"`**, or installation detection may return `NOT_DETECTED` and sharing `UNAVAILABLE`. ProGuard rules are bundled too.

3. **Register** once in `Application.onCreate`. `ShareInitializationException` extends `IllegalStateException`, so catch it first:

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

4. **Register your info**: the package name (`applicationId`) and the signing certificate's SHA-256 fingerprint (64 **uppercase** hex characters, **no colons**). Take the `SHA256:` line from `keytool`, remove the colons, and uppercase it, or print what the SDK collects in a debug build:

```
val identity = com.tencent.workbuddy.opensdk.AndroidIdentity.capture(context)
Log.d("WorkBuddy", "${identity.packageName} ${identity.certificateFingerprints}")
```

Register Debug and Release fingerprints separately if they differ; with store re-signing such as Google Play App Signing, register the fingerprint the store provides.

## 4. HarmonyOS

Requirements: HarmonyOS 6.0.0 (API 20)+, DevEco Studio, Stage model.

1. **Integrate**: copy the HAR to e.g. `libs/workbuddy-open-sdk-0.1.0.har`, declare `"@workbuddy/open-sdk": "file:../libs/workbuddy-open-sdk-0.1.0.har"` in the module's `oh-package.json5`, and run `ohpm install --all`.
2. **querySchemes (required)**: only in the entry module's `src/main/module.json5`:

```
{
  "module": {
    "querySchemes": ["workbuddy", "workbuddy-opensdk"]
  }
}
```

3. **Register** in the main UIAbility's `onCreate`; to share images, files, or thumbnails you must pass `context.cacheDir`, or those shares return `FAILED / RESOURCE_UNAVAILABLE`:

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

4. **Register your info**: bundleName, appIdentifier (not the Open Platform `appId`), and the signing certificate's SHA-256 fingerprint. The most reliable way is to print what the SDK collects:

```
import { HarmonyCallerIdentity } from "@workbuddy/open-sdk";

const identity = HarmonyCallerIdentity.capture();
console.info(
  `${identity.bundleName} ${identity.appIdentifier} ${identity.certificateFingerprint}`,
);
```

## 5. Share

Using iOS as the example, all four request types take parameters in this order: content → optional `signature`, `metadata` → (`fileName`, `mimeType` for files) → `suggestions`:

```
let request = TextShareRequest(
    text: "季度复盘要点：\n1. 收入增长 12%\n2. 新增客户 30 家",
    metadata: ShareMetadata(title: "季度复盘"),
    suggestions: ["总结主要观点", "整理待办事项"]
)
let result = try await WorkBuddyOpen.share(request)
```

| Request | Required | Result in WorkBuddy |
| --- | --- | --- |
| `TextShareRequest` | `text`, non-empty, ≤ 64 KiB | Filled into the foreground session's input; **only when the input is empty**; text beyond 20,000 characters is truncated |
| `LinkShareRequest` | `url`, absolute http/https with a host, ≤ 16 KiB | A removable link card titled with `metadata.title`, or the URL |
| `ImageShareRequest` | `image`, raw PNG / JPEG data or file, ≤ 20 MiB | Image preview or attachment |
| `FileShareRequest` | `file`, ≤ 100 MiB | File preview or attachment; WorkBuddy limits attachments to 20 MiB per file, among other limits |

Key rules:

- Pass **raw bytes** for images; don't convert to `UIImage` and re-encode, or signed digests won't match.
- Always pass a `fileName` with the right extension; otherwise the name is `file` and the type filter may reject it.
- `metadata` title ≤ 1 KiB, description ≤ 4 KiB, thumbnail PNG / JPEG ≤ 256 KiB (WorkBuddy currently validates but doesn't show thumbnails).
- Only the first 3 `suggestions` are kept; WorkBuddy shows at most the first 14 characters of each, and tapping one appends it to the text.
- Content is never sent automatically, and you can't pick a target session or forward to contacts.

Handling the result (iOS):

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

`HANDED_OFF` only means the SDK launched WorkBuddy and handed over the content; it does **not** mean the signature passed, the content reached the input, or the user sent it. What happens inside WorkBuddy isn't reported back. Android and HarmonyOS versions are in the official docs; statuses and error codes are the same on all three.

## 6. Signed sharing (optional)

Signing is optional. Without `signature`, WorkBuddy checks the `appId` and device identity (package name / Bundle ID / bundleName, etc.); with it, WorkBuddy calls the Open Platform to verify the signature and compares content digests byte for byte, rejecting on failure **without falling back to unsigned**. Neither mode proves the caller is really your app, and signing isn't content review.

The client gets the signed packet (5 fields, all strings) from your backend and passes it through unchanged:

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

Generating the packet on your backend:

1. **Fix the content first**: text, link, title, description, media, thumbnail, and suggestions must all be final before signing and unchanged afterward.
2. **Build the manifest JSON**: `format` is always `"workbuddy.share.v1"`; `clientPlatform` is `"android"` / `"ios"` / `"harmonyos"`; `type` is `"TEXT"` / `"LINK"` / `"IMAGE"` / `"FILE"`; `callerIdentity` matches the registered values; `payload` and `metadata` use digest objects `{"byteCount": ..., "sha256": "..."}` (computed on the raw UTF-8 bytes; an empty string still gets a digest and isn't the same as `null`); add `suggestions` (digests of the first 3 originals) when there are any, otherwise omit it.
3. **Encode**: serialize compactly and standard-Base64 (not URL-safe) to get `message`, up to 16,384 bytes decoded.
4. **Generate** a fresh `nonce` each time (16–64 characters: letters, digits, `_`, `-`) and a seconds `timestamp` string; the valid window is `-30 ≤ now − timestamp ≤ 300` seconds.
5. **Compute `sig`**: RS256-sign with the private key matching `kid`, then Base64.

The official manifest example for an iOS text share:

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

::: warning Note
Section 5.5 of the mobile signing manual says "the rules for assembling the string to sign are defined by the Open Platform's verification API and will be added before this document is officially released", and `sign_by_platform_rule` in the official Python reference code isn't implemented. Until the platform fills this in, signed mobile sharing can't be completed from the docs alone; unsigned sharing works normally. The manual also says you "register a public key on the Open Platform to get a `kid`", while the app registration section says the platform generates the key pair in your browser; follow what the Open Platform UI actually shows.
:::

## 7. When content doesn't reach WorkBuddy

If `share` returns `HANDED_OFF` but nothing shows up in the input, WorkBuddy rejected it:

1. **Sign-in state**: if WorkBuddy isn't signed in, it holds the request for about 5 minutes (signed requests count from `timestamp`), then discards it.
2. **appId**: approved?
3. **Device registration**: Android package name and certificate fingerprint, iOS Bundle ID, HarmonyOS bundleName and appIdentifier must match the current build (Debug and Release often differ).
4. **Signature**: expired? Manifest matches the actual content? `nonce` reused?
5. **Text not filled**: an existing draft is never overwritten.
6. **File missing**: no extension, unsupported type, or over 20 MiB.
7. **Large files**: on iOS, large files (≥ 450 KiB) go through the clipboard and fail if it's overwritten within 10 minutes; on Android / HarmonyOS, temporary copies are kept for at most 10 minutes and 4 requests, so avoid batch sharing.

Common error codes: `NOT_REGISTERED` (not registered), `NOT_IMPLEMENTED` (no `NativeShareTransport`), `UNAVAILABLE` (query allowlist or `<queries>` missing), `UNSUPPORTED_CAPABILITY` (WorkBuddy not installed or too old; offer the download), `PAYLOAD_TOO_LARGE`, `INVALID_SIGNATURE` (`signature.kid` differs from the registered `kid`; not a verification result).

## Compliance essentials

The official compliance guide requires: disclose the WorkBuddy sharing SDK in your app's privacy policy (name, provider Tencent Cloud Computing (Beijing) Co., Ltd., purpose, data types, privacy policy link); **call `register` only after the user agrees to the privacy policy**; and call `share` only when the user actively triggers it, never in the background or while inactive.

More details in the official docs (Chinese): [Third-party apps · Sharing](https://open.workbuddy.cn/docs/third-party-app)
