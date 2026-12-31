---
title: "Third-Party Apps: Hardware, Points Redemption, and User Authorization"
---

# Third-Party Apps: Hardware, Points Redemption, and User Authorization

After reading this, you'll be able to create a hardware or points-redemption app on the Open Platform, request the right scopes, and obtain a user authorization code via web authorization or the WorkBuddy mini program, then hand it to your server to exchange for an `access_token`.

## Two kinds of third-party apps

The WorkBuddy Open Platform uses [OAuth 2.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1) for identity and authorization; once a user authorizes, third-party apps operate on user data through the HTTPS Open API.

| App type | Description | Scopes available |
| --- | --- | --- |
| Hardware | For hardware makers and partners. Devices such as smart glasses or car systems can call the local assistant, cloud tasks, session artifacts, and other Open APIs | All (request as needed) |
| Points redemption | For developers and partners. Redeem WorkBuddy credits for users with vouchers or redemption codes | Some (credits & benefits) |

Open capability areas: local assistant conversations, cloud task management, artifact management, and code redemption. The endpoints are in [Open API: auth, profile, local assistant](./12-openapi) and [Open API: cloud tasks, artifacts, redemption](./13-openapi-cloud).

## 1. Create the app

When creating the app you fill in basic info, permissions, and callback configuration in one go, then submit for review.

**Hardware**: sign in to the Open Platform → click **硬件接入** (Hardware integration) → fill in basic info → configure permissions → complete authorization settings → submit for review.

![Hardware integration list with "+ 硬件接入" at the top right](https://img.ishelpful.com/workbuddy-dev/hardware-integration.png)

**Points redemption**: sign in → click **其他 > 积分兑换** (Other > Points redemption) → fill in basic info → configure permissions (only credits & benefits scopes) → complete authorization settings → submit for review.

App status: **审核中** (In review), **已启用** (Enabled, can call authorized Open APIs), or **已驳回** (Rejected, fix per feedback and resubmit).

::: warning Keep your client_secret safe
After creation the platform generates a `client_id` and `client_secret`. The `client_secret` is shown in plain text only once, right after creation; never put it in front-end or client code. If you lose it, contact the platform.
:::

## 2. Request scopes

| Category | Scope | Permission |
| --- | --- | --- |
| Profile | `user.profile.readable` | Read the user's nickname and avatar |
| Profile | `user.contact.readable` | Check whether a phone number you provide matches the user's |
| Credits & benefits | `user.credit.exchange` | Redeem credits for the user with vouchers or codes |
| Cloud tasks | `user.task.invokable` | Create and run cloud tasks on the user's instructions |
| Cloud tasks | `user.task.readable` | Read the user's cloud task list and details |
| Local assistant | `user.localassistant.invokable` | Send messages to the user's PC local assistant to drive their local agent |
| Local assistant | `user.localassistant.readable` | Read the local assistant's online status and message history |

Steps: choose scopes on the app management page → explain the use case and why it's needed → submit for review. Follow least privilege: request only what your features need, and at authorization time ask only for what the current action needs.

## 3. Choose an authorization method

The authorization code flow: your app sends the user to authorize → you get a one-time `code` → your server exchanges it for an `access_token` → you call the Open API. There are two ways to start it; token exchange, refresh, and scopes are identical:

| | Web authorization | WorkBuddy mini program authorization |
| --- | --- | --- |
| For | Hardware, desktop apps, web apps | WeChat mini programs, iOS / Android apps |
| Entry | Open the authorization link in a browser | Launch the authorization page in the WorkBuddy mini program |
| Result | 302 redirect to `redirect_uri` with `code` in the query | User taps "返回" (Back); the result comes back through WeChat |

On the authorization page the user sees your app info and the permission list, then authorizes or declines:

![User authorization page: permission list with "确定授权" (Authorize) and "拒绝" (Decline)](https://img.ishelpful.com/workbuddy-dev/third-party-oauth.png)

## 4. Web authorization

1. Send the user to the authorization link in a browser with `client_id`, `redirect_uri`, `scope`, and `state` (request format in [Open API](./12-openapi)).
2. The user signs in to WorkBuddy and confirms.
3. The page redirects to your configured `redirect_uri` with `code` and `state` in the query.
4. Your server exchanges the `code` for an `access_token`.

## 5. WorkBuddy mini program authorization

First, in the app's "授权配置" (Authorization settings): turn on **WorkBuddy 小程序授权** (WorkBuddy mini program authorization) and register the launcher for your form factor (your mini program AppID for mini programs, or your mobile app's AppID on the WeChat Open Platform for apps; **results are returned only to registered apps**); and get the WorkBuddy mini program AppID and original ID from the app details page.

Flow: launch the authorization page (with `client_id`, `redirect_uri`, `scope`, `state`) → the user signs in, reviews permissions, and authorizes or declines → the page stays on a result screen and the user taps **返回** (Back) to return the result to your app → you immediately hand the `code` to your server to exchange.

### WeChat mini program

**Step 1**: declare the WorkBuddy mini program in `app.json`, or `wx.navigateToMiniProgram` can't jump to it:

```
{
  "navigateToMiniProgramAppIdList": ["<WorkBuddy 小程序 AppID>"]
}
```

**Step 2**: start authorization; it must be called synchronously inside a button tap handler:

```
// utils/wb-oauth.js
const WB_MP_APPID = "<WorkBuddy 小程序 AppID>";
const WB_AUTH_PAGE = "subpackages/open-auth/index";

function randomState() {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let state = "";
  for (let i = 0; i < 32; i += 1) {
    state += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return state;
}

/**
 * 发起授权。必须在按钮的点击回调里同步调用。
 * 结果在 App.onShow 的 referrerInfo.extraData 里接收。
 */
export function requestWbAuthorize({ clientId, redirectUri, scope, envVersion = "release" }) {
  const state = randomState();
  wx.setStorageSync("wb_oauth_state", state);
  wx.navigateToMiniProgram({
    appId: WB_MP_APPID,
    path:
      WB_AUTH_PAGE +
      `?client_id=${encodeURIComponent(clientId)}` +
      `&redirect_uri=${encodeURIComponent(redirectUri)}` +
      `&scope=${encodeURIComponent(scope)}` +
      `&state=${encodeURIComponent(state)}`,
    envVersion,
    fail(error) {
      // 用户在微信的确认弹窗里点了取消
      console.warn("navigateToMiniProgram fail", error.errMsg);
    },
  });
}
```

```
// pages/login/index.js
import { requestWbAuthorize } from "../../utils/wb-oauth";

Page({
  onWbAuthorizeTap() {
    requestWbAuthorize({
      clientId: "开放平台获取的 client_id",
      redirectUri: "你在开放平台填写的 redirect_uri",
      scope: "scope1 scope2", // 取值见「硬件接入与积分兑换 → Scope 权限列表」，多个用空格分隔
    });
  },
});
```

```
<!-- pages/login/index.wxml -->
<button bindtap="onWbAuthorizeTap">登录 WorkBuddy</button>
```

Authorization page parameters: `client_id` (required), `redirect_uri` (required; the callback identifier you set on the Open Platform, and you must send the same value when exchanging the token), `scope` (required, space-separated), `state` (recommended; random each time, up to 256 bytes).

**Step 3**: after the user taps "Back", read the result in `App.onShow` (scene `1038`, `referrerInfo.appId` is the WorkBuddy mini program AppID):

```
// app.js
const WB_MP_APPID = "<WorkBuddy 小程序 AppID>";

App({
  onShow(options) {
    const referrer = options.referrerInfo;
    if (!referrer || referrer.appId !== WB_MP_APPID) return;
    const data = referrer.extraData;
    // 没有 extraData：用户没做选择就退出了授权页，重新发起即可
    if (!data || Object.keys(data).length === 0) return;

    if (data.code) {
      const saved = wx.getStorageSync("wb_oauth_state");
      wx.removeStorageSync("wb_oauth_state");
      // state 对不上说明不是本次发起的结果，直接丢弃
      if (!saved || data.state !== saved) return;
      // 立即交给服务端换取令牌，不要本地保存，也不要打进日志
      wx.request({
        url: "https://your.example.com/api/wb-oauth/callback",
        method: "POST",
        data: { code: data.code, state: data.state, redirect_uri: data.redirect_uri },
      });
      return;
    }

    if (data.result === "cancel") {
      // 用户点了拒绝
      return;
    }

    if (data.error) {
      // 授权失败，error_description 可用于排查
      return;
    }
  },
});
```

| Case | `referrerInfo.extraData` |
| --- | --- |
| User agreed | `{ code, state, redirect_uri }` |
| User declined | `{ result: "cancel" }` |
| Authorization failed | `{ error, error_description }` |

`state` is returned only when the user agrees. One return may fire both `App.onShow` and the current page's `onShow`; claim it with `state` and handle it once. Don't store the `code` locally or write it to logs.

### iOS / Android apps

Prerequisites: your app is registered and approved as a mobile app on the WeChat Open Platform; WorkBuddy mini program authorization is on in "授权配置" with your mobile app AppID registered.

**Start authorization** (the same page, launched through the WeChat OpenSDK). Android:

```
WXLaunchMiniProgram.Req req = new WXLaunchMiniProgram.Req();
req.userName = "<WorkBuddy 小程序原始 ID>";
req.path = "subpackages/open-auth/index"
    + "?client_id=" + URLEncoder.encode(clientId, "UTF-8")
    + "&redirect_uri=" + URLEncoder.encode(redirectUri, "UTF-8")
    + "&scope=" + URLEncoder.encode(scope, "UTF-8")
    + "&state=" + URLEncoder.encode(state, "UTF-8");
req.miniprogramType = WXLaunchMiniProgram.Req.MINIPROGRAM_TYPE_RELEASE; // 0 正式版，1 开发版，2 体验版
api.sendReq(req);
```

iOS:

```
WXLaunchMiniProgramReq *req = [WXLaunchMiniProgramReq object];
req.userName = @"<WorkBuddy 小程序原始 ID>";
req.path = [NSString stringWithFormat:
    @"subpackages/open-auth/index?client_id=%@&redirect_uri=%@&scope=%@&state=%@",
    [clientId stringByAddingPercentEncodingWithAllowedCharacters:NSCharacterSet.URLQueryAllowedCharacterSet],
    [redirectUri stringByAddingPercentEncodingWithAllowedCharacters:NSCharacterSet.URLQueryAllowedCharacterSet],
    [scope stringByAddingPercentEncodingWithAllowedCharacters:NSCharacterSet.URLQueryAllowedCharacterSet],
    [state stringByAddingPercentEncodingWithAllowedCharacters:NSCharacterSet.URLQueryAllowedCharacterSet]];
req.miniProgramType = WXMiniProgramTypeRelease; // 0 正式版，1 开发版，2 体验版
[WXApi sendReq:req];
```

**Receive the result**: the OpenSDK calls back with `WXLaunchMiniProgram.Resp` (Android) or `WXLaunchMiniProgramResp` (iOS). When `errCode` is 0, the result is a JSON string in `extMsg` (Android) or `messageExt` (iOS), with the same fields as the mini program. Android:

```
@Override
public void onResp(BaseResp resp) {
    if (!(resp instanceof WXLaunchMiniProgram.Resp)) return;
    WXLaunchMiniProgram.Resp launchResp = (WXLaunchMiniProgram.Resp) resp;
    // 用户没完成授权就退出了授权页
    if (launchResp.errCode != BaseResp.ErrCode.ERR_OK || TextUtils.isEmpty(launchResp.extMsg)) return;
    JSONObject data = new JSONObject(launchResp.extMsg);
    if (data.has("code")) {
        // { code, state, redirect_uri }，交给服务端换取令牌
    } else if ("cancel".equals(data.optString("result"))) {
        // 用户拒绝
    } else if (data.has("error")) {
        // { error, error_description }
    }
}
```

iOS:

```
- (void)onResp:(BaseResp *)resp {
    if (![resp isKindOfClass:[WXLaunchMiniProgramResp class]]) return;
    WXLaunchMiniProgramResp *launchResp = (WXLaunchMiniProgramResp *)resp;
    if (launchResp.errCode != WXSuccess || launchResp.messageExt.length == 0) return;
    NSData *payload = [launchResp.messageExt dataUsingEncoding:NSUTF8StringEncoding];
    NSDictionary *data = [NSJSONSerialization JSONObjectWithData:payload options:0 error:nil];
    if (data[@"code"]) {
        // { code, state, redirect_uri }，交给服务端换取令牌
    } else if ([data[@"result"] isEqualToString:@"cancel"]) {
        // 用户拒绝
    } else if (data[@"error"]) {
        // { error, error_description }
    }
}
```

::: warning Note
If the user exits the mini program instead of tapping "Back", your app gets no result at all. Add your own timeout and treat a timeout as a cancellation.
:::

## 6. Exchange and refresh tokens

Exchange the `code` on your server; the endpoint is in [Open API: auth, profile, local assistant](./12-openapi). Token lifetimes given on this page:

| Token | Purpose | Lifetime |
| --- | --- | --- |
| `access_token` | Calling the Open API | 24 hours |
| `refresh_token` | Refreshing the `access_token`; store it securely on your server | 60 days |

::: warning Note
In the Open API docs, the token endpoint's sample response has `"expires_in": 3600` (1 hour), which doesn't match "24 hours" here. Schedule refreshes by the `expires_in` the endpoint actually returns.
:::

More details in the official docs (Chinese): [Third-party apps](https://open.workbuddy.cn/docs/third-party-app)
