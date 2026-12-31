---
title: 第三方应用：硬件接入、积分兑换与用户授权
---

# 第三方应用：硬件接入、积分兑换与用户授权

读完这篇，你能在开放平台创建硬件接入或积分兑换应用、申请合适的 Scope，并用网页授权或拉起 WorkBuddy 小程序授权的方式拿到用户授权码，交给服务端换取 `access_token`。

## 两类第三方应用

WorkBuddy 开放平台基于 [OAuth 2.1](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1) 做用户身份验证与授权，第三方应用拿到用户授权后，通过 HTTPS 的 Open API 操作用户数据。

| 应用类型 | 说明 | 可申请权限 |
| --- | --- | --- |
| 硬件接入 | 面向硬件厂商与合作伙伴。智能眼镜、车机等设备接入后，可调用本地助理对话、云端任务、会话产物等 Open API | 全部权限（按业务需要申请） |
| 积分兑换 | 面向开发者和合作伙伴。用卡券或兑换码为用户兑换 WorkBuddy 积分（credits） | 部分权限（积分与权益类） |

开放的能力域：本地助理对话、云端任务管理、产物管理、兑换码核销，具体接口见 [Open API：授权、个人资料与本地助理](./12-openapi) 和 [Open API：云端任务、产物与兑换码](./13-openapi-cloud)。

## 1. 创建应用

新建应用时一次性填完基本信息、权限管理信息和回调地址配置，提交后进入审核。

**硬件接入**：登录开放平台 → 点 **硬件接入** → 填写基本信息 → 配置权限管理信息 → 完成授权配置 → 提交审核。

![硬件接入列表页，右上角「+ 硬件接入」](https://img.ishelpful.com/workbuddy-dev/hardware-integration.png)

**积分兑换**：登录开放平台 → 点 **其他 > 积分兑换** → 填写基本信息 → 配置权限管理信息（只开放积分与权益类 Scope）→ 完成授权配置 → 提交审核。

应用状态有三种：**审核中**、**已启用**（可调用已授权的 Open API）、**已驳回**（按反馈修改后重新提交）。

::: warning 保存好 client_secret
应用创建后平台生成 `client_id` 和 `client_secret`。`client_secret` 只在创建成功后明文展示一次，不要放进前端或客户端代码。遗失需联系平台处理。
:::

## 2. 申请 Scope

| 分类 | Scope | 权限 |
| --- | --- | --- |
| 用户资料 | `user.profile.readable` | 读取用户昵称和头像 |
| 用户资料 | `user.contact.readable` | 校验调用方提供的手机号是否与用户手机号一致 |
| 积分与权益 | `user.credit.exchange` | 用卡券或兑换码为用户兑换积分 |
| 云端任务 | `user.task.invokable` | 按用户指令创建并执行云端任务 |
| 云端任务 | `user.task.readable` | 读取云端任务列表及详情 |
| 本地助理 | `user.localassistant.invokable` | 向用户 PC 端本地助理发消息，驱动本机 Agent 执行任务 |
| 本地助理 | `user.localassistant.readable` | 读取本地助理在线状态与消息历史 |

申请步骤：在应用管理页面选择 Scope → 说明使用场景和必要性 → 提交审核。遵循最小权限原则：只申请功能所需的 Scope，用户授权时也只请求当前操作需要的。

## 3. 选授权方式

授权码流程：你的应用引导用户授权 → 拿到一次性 `code` → 服务端用 `code` 换 `access_token` → 调用 Open API。发起方式有两种，换令牌、刷新、Scope 体系完全一致：

| | 网页授权 | 拉起 WorkBuddy 小程序授权 |
| --- | --- | --- |
| 适用形态 | 硬件设备、桌面应用、网页应用 | 微信小程序、iOS / Android App |
| 授权入口 | 浏览器打开授权链接 | 拉起 WorkBuddy 小程序里的授权页 |
| 结果回传 | 302 重定向到 `redirect_uri`，query 带 `code` | 用户点「返回」，结果经微信回传 |

用户在授权页看到应用信息和权限清单，选择授权或拒绝：

![用户授权页：权限清单与「确定授权」「拒绝」](https://img.ishelpful.com/workbuddy-dev/third-party-oauth.png)

## 4. 网页授权

1. 引导用户在浏览器访问授权链接，带上 `client_id`、`redirect_uri`、`scope`、`state`（请求格式见 [Open API](./12-openapi)）。
2. 用户登录 WorkBuddy 并确认授权。
3. 授权页重定向到你配置的 `redirect_uri`，query 里带 `code` 和 `state`。
4. 服务端用 `code` 换取 `access_token`。

## 5. 拉起 WorkBuddy 小程序授权

开始前在应用的「授权配置」里：开启 **WorkBuddy 小程序授权**，按形态登记拉起方（小程序登记你的小程序 AppID，App 登记你的移动应用在微信开放平台的 AppID，**授权结果只交回给登记过的应用**）；并在应用详情页拿到 WorkBuddy 小程序 AppID 与原始 ID。

流程：拉起授权页（带 `client_id`、`redirect_uri`、`scope`、`state`）→ 用户登录、查看权限、选择授权或拒绝 → 授权页停在结果页，用户点 **返回** 把结果带回你的应用 → 你立即把 `code` 交给服务端换令牌。

### 微信小程序接入

**第一步**：在 `app.json` 声明可跳转的 WorkBuddy 小程序，否则 `wx.navigateToMiniProgram` 无法跳转：

```
{
  "navigateToMiniProgramAppIdList": ["<WorkBuddy 小程序 AppID>"]
}
```

**第二步**：发起授权，必须在按钮点击回调里同步调用：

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

授权页参数：`client_id`（必填）、`redirect_uri`（必填，你在开放平台填写的回调标识，换令牌时要带同一个值）、`scope`（必填，空格分隔）、`state`（建议，每次随机生成，最长 256 字节）。

**第三步**：用户点「返回」后，在 `App.onShow` 读取结果（场景值 `1038`，`referrerInfo.appId` 为 WorkBuddy 小程序 AppID）：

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

| 场景 | `referrerInfo.extraData` |
| --- | --- |
| 用户同意 | `{ code, state, redirect_uri }` |
| 用户拒绝 | `{ result: "cancel" }` |
| 授权失败 | `{ error, error_description }` |

只有用户同意时才回传 `state`。同一次返回可能让 `App.onShow` 和当前页面的 `onShow` 各触发一遍，用 `state` 认领，只处理一次。`code` 不要本地保存，也不要打进日志。

### iOS / Android App 接入

前置条件：App 已在微信开放平台注册为移动应用并通过审核；已在「授权配置」开启 WorkBuddy 小程序授权并登记移动应用 AppID。

**发起授权**（通过微信 OpenSDK 拉起同一授权页）。Android：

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

iOS：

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

**接收结果**：OpenSDK 回调 `WXLaunchMiniProgram.Resp`（Android）或 `WXLaunchMiniProgramResp`（iOS），`errCode` 为 0 时，结果是一段 JSON 字符串，放在 `extMsg`（Android）或 `messageExt`（iOS），字段与小程序回传一致。Android：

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

iOS：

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

::: warning 注意
用户不点「返回」而是直接退出小程序时，App 收不到任何结果。需要自己做超时兜底，超时按用户取消处理。
:::

## 6. 换取与刷新令牌

拿到 `code` 后在服务端换令牌，接口见 [Open API：授权、个人资料与本地助理](./12-openapi)。本页给出的令牌有效期：

| Token | 用途 | 有效期 |
| --- | --- | --- |
| `access_token` | 调用 Open API | 24 小时 |
| `refresh_token` | 刷新 `access_token`，需安全存储在服务端 | 60 天 |

::: warning 注意
Open API 文档里换令牌接口的响应示例是 `"expires_in": 3600`（1 小时），和这里的「24 小时」不一致。以接口实际返回的 `expires_in` 为准安排刷新。
:::

更多细节见官方文档：[第三方应用](https://open.workbuddy.cn/docs/third-party-app)
