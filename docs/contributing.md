---
title: 参与贡献
---

# 参与贡献

本站所有文章都是 GitHub 仓库里的 Markdown 文件，每页顶部和底部的 **Edit on GitHub** 会直接打开该文章的源文件。

## 修改一篇文章

1. 点击文章右上角的「Edit on GitHub」。
2. 在 GitHub 网页上修改内容，提交 Pull Request。
3. 合并后，GitHub Actions 会自动重新构建并发布本站。

## 新增一个工具

在 `docs/` 下新建一个以工具英文名命名的目录，例如 `docs/gemini/`：

```text
docs/gemini/
├── index.md          # 工具概览，frontmatter 决定首页卡片
├── 01-getting-started.md
├── 02-xxx.md
└── 03-xxx.md
```

`index.md` 的 frontmatter 示例：

```yaml
---
title: Gemini
description: Google 的多模态 AI 助手
category: 对话助手      # 首页筛选按钮按这个字段分组
vendor: Google
tags: [对话, 多模态]
---
```

章节文件按文件名排序，侧边栏标题取自每个文件的 `title`（或第一个一级标题）。不需要改任何配置，侧边栏和首页卡片都会自动生成。

## 写作约定

- 中文为主，中英文之间加空格。
- 每章聚焦一件事，开头一句话说明「读完能做什么」。
- 涉及价格、额度、版本号等容易变化的信息，注明时间或给出官方链接。
