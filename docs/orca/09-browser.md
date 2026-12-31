---
title: 内置浏览器与 Design Mode
---

# 内置浏览器与 Design Mode

写前端时，最烦的是在编辑器、终端和浏览器之间来回切，还要把「哪个按钮歪了」用文字描述给智能体。Orca 把浏览器直接放进了每个 worktree：你在旁边打开本地服务看效果，看到问题就用 Design Mode 点一下元素、写一句话，发给智能体去改。

## 每个 worktree 自带一个浏览器

Orca 的浏览器是真正的 Chromium，有地址栏、历史记录和开发者工具，嵌在一个窗格里。关键在于：**标签页按 worktree 隔离**。切换到另一个 worktree，看到的是那个 worktree 自己的标签页和滚动位置，互不干扰。

所以当你让三个智能体在三个 worktree 里各改一版界面时，每个 worktree 都可以开着自己的本地服务预览。

### 预览本地服务的步骤

1. 在 worktree 的终端里启动开发服务器（比如 `npm run dev`），记下它给出的地址，例如 `http://localhost:5173`。
2. 按 `Cmd-T`（macOS）新开一个浏览器标签页，它只属于当前 worktree。在 macOS 上也可以按 `Cmd-Option-B`，在右侧分屏打开浏览器。
3. 在地址栏输入本地地址回车。地址栏支持历史和模糊补全，输入的不是网址时会直接用默认搜索引擎搜索。
4. 改完代码，开发服务器热更新后页面会自动刷新。如果静态资源被缓存住了，右键刷新按钮选 **Hard Reload**，绕过缓存重新加载。

也可以直接点终端里打印出来的链接，它会在旁边的窗格打开（是否用 Orca 内置浏览器打开，可在 **Settings → Browser & computer use → Link routing** 里设置）。

### 常用操作

- `Cmd-F`：页内查找。
- `Cmd-Shift-T`：重新打开刚关掉的标签页。
- **⋯ → Open browser devtools**：打开开发者工具，可以停靠在窗格一侧或弹出成独立窗口。
- **⋯** 菜单里还有缩放、**Fit to Width**、视口尺寸等。设置一个自定义视口尺寸，就能在不调整窗格大小的情况下测试响应式布局，页面的媒体查询会按模拟尺寸生效。
- 智能体也能操作这个浏览器（通过 `orca browser snapshot`、`orca browser click` 等 CLI 命令），用的是和你一样的标签页。它操作时页面上会出现它的光标和活动标记。

![智能体通过 orca CLI 操作旁边的内置浏览器标签页](https://pub-228e8981d5724f3988914f497f86ccda.r2.dev/orca/orca-browser-use.jpg)

::: tip 长时间不看的标签页
**Memory Saver** 默认会释放 4 小时没看过的页面，标签页还在，切回来时会重新加载，但滚动位置等页面内状态可能重置。可在 **Settings → Browser & computer use** 调整时间或关掉。
:::

## 用 Design Mode 点选元素，让智能体修 UI

Design Mode 把浏览器变成「指哪改哪」的工具：在页面上点选元素、写上意见，Orca 会把元素的选择器、源文件位置（有开发环境 source map 时）等信息整理好，一起发给智能体。你不用再自己翻 DOM、复制选择器。

下面是一个完整的修 UI 流程。

### 1. 打开有问题的页面

在 worktree 的浏览器窗格里打开本地服务，进入出问题的页面。

### 2. 进入 Design Mode

点击浏览器工具栏上的 **Annotate**。鼠标会变成拾取器，悬停时会高亮下方的元素。

**Annotate** 旁边的箭头菜单还有两个工具，可以用快捷键切换：

- `A`：标注页面元素（Annotate）
- `G`：抓取页面元素（**Grab page element**）
- `D`：在截图上画（**Draw on screenshot**）

### 3. 点选元素并写意见

点击有问题的元素，在弹出的输入框里写清楚要怎么改，例如：「这里的内边距太窄了，调成和上面的卡片一致。」

需要视觉说明时，可以往备注里粘贴图片，或者切到 **Draw on screenshot** 直接画出来。

### 4. 一次标多个问题

继续点其他元素、写备注，它们会集中在标注托盘里，最后一起发送。发送前可以在托盘里悬停某条备注，点 **Edit** 修改，改完点 **Save** 或 **Cancel**。

### 5. 发送给智能体

1. 在标注托盘或横幅上打开 **Send**。
2. 默认发送的是精简摘要：页面 URL、元素名称、选择器、源文件（如果有）、文本片段、你的备注和图片。
3. 如果问题和样式细节有关，勾选 **Include page details**，会额外附上完整 DOM 路径、HTML 片段、计算后的 CSS 样式、尺寸、class 名、React 组件名等。Orca 会记住这个选择。
4. 在 **Send** 菜单里选一个已有的智能体（聊天或终端都行），或者新开一个智能体。

发送成功后，已发出的标注会从页面上自动清除。发送过程中你新加或修改的备注会保留。

### 6. 等智能体改完，验证效果

智能体修改源码，开发服务器热更新浏览器窗格。用开发者工具检查改过的元素，确认没问题后按 `Esc` 或点 **Done** 退出 Design Mode，然后提交、推送。

::: tip 备注不会轻易丢
没发送的文字备注在刷新页面或重启 Orca 后还在；关闭带有未发送备注的标签页时，Orca 会先问你是否丢弃。
:::

## 导入 Chrome 的登录态

开发时经常要在已登录状态下测试页面，或者让智能体在登录后的页面里复现问题。与其在 Orca 里重新登录一遍，不如直接导入现有浏览器的 cookie。

### 导入 cookie

1. 打开 **Settings → Browser & computer use → Session & cookies**，或者直接用浏览器工具栏上的入口。
2. 选择从 Chrome、Edge 或 Vivaldi 导入（也支持 cookie 文件）。
3. 选择范围：全部站点、当前站点，或者勾选指定站点。

导入只会替换所选域名的 cookie，同一配置下其他站点的登录不受影响。之后如果登录过期，可以在 **Settings → Browser & computer use** 或页面的 **⋯** 菜单里刷新已导入的站点。另外，在某个站点的登录页上，Orca 有时会主动提示从其他浏览器导入更新的登录态，接受后会导入并重新加载页面。

::: warning 注意
- **Google 登录一般导不过来**：部分 Google cookie 和设备绑定，不会被导入。请直接在 Orca 里登录 Google。
- **导入的是同一个会话**：cookie 导入是复制原浏览器的会话令牌，不是新登录。你在 Chrome 里退出或重新登录，Orca 里的会话也可能随之失效。
:::

### 给智能体单独建一个配置

如果要让智能体长期、无人值守地使用某个登录态，更稳妥的做法是建一个独立的浏览器配置（profile），在 Orca 里直接登录：

1. 打开 **Settings → Browser & computer use → Session & cookies**。
2. 点击 **Add profile**，起个名字，比如 `Agent`。
3. 在这个配置里直接登录需要的网站，并把它设为默认配置。

每个配置有独立的 cookie、本地存储和缓存，彼此不串。在浏览器工具栏上可以切换当前窗格使用的配置，智能体发出的浏览器命令也会沿用当前配置。

更多细节见官方文档：[Per-worktree browser](https://orca.dev/docs/browser/overview)、[Design Mode](https://orca.dev/docs/browser/design-mode)、[Browser-use profiles](https://orca.dev/docs/browser/profiles)。
