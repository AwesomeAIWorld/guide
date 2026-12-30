# AI 工具教程 · guide.ishelpful.com

各种 AI 工具的中文上手教程，文档站形态：首页按工具筛选，进入工具后左侧章节导航、右侧正文，每页带 Edit on GitHub。

- 线上地址：https://guide.ishelpful.com
- 技术栈：VitePress（自定义主题，配色参考阮一峰的网络日志）
- 部署：推送到 `main` 后由 GitHub Actions 自动构建并发布到 GitHub Pages，约 1～2 分钟生效

---

## 中英双语

中文在 `docs/<工具>/`，英文在 `docs/en/<工具>/`，两边文件名保持一致；顶部导航的语言按钮在两者间切换。新增或修改中文文章后，记得同步英文版。

## 如何添加教程（只写 Markdown，不用改任何配置）

首页的工具卡片、筛选分类、左侧章节导航都是根据 `docs/` 里的文件**自动生成**的。你只需要新增或修改 Markdown 文件。

### 一、给已有工具加一章

在该工具的目录里新建一个 `.md` 文件即可，例如给 Orca 加第 2 章：

```text
docs/orca/02-install.md
```

文件内容模板：

```markdown
---
title: 安装
---

# 安装

读完本章，你能……（一句话说明本章目标）

## 第一个小标题

正文……
```

- **文件名前面的数字决定章节顺序**（01、02、03……），建议用两位数。
- 左侧导航显示的是 `title`；不写 `title` 时取第一个 `#` 标题。
- 文件名用英文小写和短横线，会成为网址：`/orca/02-install`。

### 二、新增一个工具

在 `docs/` 下新建一个目录（工具英文名，小写），里面至少放一个 `index.md`：

```text
docs/gemini/
├── index.md                  # 工具概览（必需）
├── 01-getting-started.md     # 第 1 章
└── 02-xxx.md                 # 第 2 章……
```

`index.md` 模板（开头 `---` 之间的部分决定首页卡片）：

```markdown
---
title: Gemini
description: Google 推出的多模态 AI 助手。
category: 对话助手
vendor: Google
tags: [对话, 多模态]
---

# Gemini 教程

一两句话介绍这个工具。

## 你将学到

| 章节 | 内容 |
| --- | --- |
| [快速上手](./01-getting-started) | 注册与第一次对话 |
```

| 字段 | 作用 |
| --- | --- |
| `title` | 首页卡片标题、侧边栏分组名 |
| `description` | 首页卡片上的简介，也用于搜索 |
| `category` | 首页筛选按钮。写一个新的分类名（如 `绘图`、`视频`）就会自动多出一个按钮 |
| `vendor` | 出品公司，显示在卡片上 |
| `tags` | 卡片底部的标签，也参与首页搜索 |

### 三、三种提交方式，任选其一

**1. 直接在 GitHub 网页上加（最简单，手机也行）**

1. 打开仓库，进入 `docs/某工具/` 目录。
2. 点右上角 **Add file → Create new file**，文件名填 `05-xxx.md`，粘贴内容。
   - 新建工具时，文件名直接写 `gemini/index.md`，GitHub 会自动创建目录。
3. 点 **Commit changes**。约 1～2 分钟后网站自动更新。

修改已有文章：在网站任意页面点 **Edit on GitHub**，改完提交即可。

**2. 在电脑上用 Git**

```bash
git clone https://github.com/AwesomeAIWorld/guide.git
cd guide
npm install
npm run dev          # 本地预览 http://localhost:5173 ，保存即刷新
# 写好后
git add -A
git commit -m "新增：Gemini 教程"
git push
```

**3. 让 Hark 帮你写**

告诉 Hark「给 guide 站加一篇 XX 工具的 XX 教程」，它会写好 Markdown、推送并确认上线。

### 写作小贴士

- 中文为主，中英文之间加一个空格。
- 每章只讲一件事，开头一句「读完本章，你能……」。
- 提示框写法：

  ```markdown
  ::: tip 小技巧
  内容
  :::

  ::: warning 注意
  内容
  :::
  ```

- 图片放到 `docs/public/images/工具名/` 下，文中用 `![说明](/images/工具名/图片.png)` 引用。
- 价格、额度、版本号等容易变化的信息，注明时间或给出官网链接。

### 发布后怎么确认

- 仓库的 **Actions** 页面出现绿色对勾 = 发布成功；红叉点进去可以看到出错原因（多半是 Markdown 开头的 `---` 格式写错）。
- 刷新 https://guide.ishelpful.com 即可看到新内容。

---

## 目录结构

```text
docs/
├── index.md                 # 首页（工具筛选）
├── contributing.md          # 贡献指南
├── <工具>/index.md          # 工具概览，frontmatter 生成首页卡片
├── <工具>/01-xxx.md         # 章节，按文件名排序自动生成侧边栏
├── public/                  # 静态文件（CNAME、favicon、图片）
└── .vitepress/              # 配置与主题（一般不用改）
    ├── config.mts           # 站点配置、页脚
    ├── repo.ts              # 仓库名，Edit on GitHub 链接由此生成
    └── theme/               # 配色、首页筛选组件、Edit 按钮
```
