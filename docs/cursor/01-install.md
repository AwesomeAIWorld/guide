---
title: 安装与配置
---

# 安装与配置

读完本章，你能装好 Cursor，并把原来的 VS Code 环境迁移过来。

## 下载安装

1. 打开 [cursor.com](https://cursor.com)，下载对应系统的安装包（Windows / macOS / Linux）。
2. 安装后首次启动，按提示登录账号。

## 导入 VS Code 设置

首次启动时，Cursor 会询问是否导入 VS Code 的扩展、主题和快捷键，选择导入即可。之后也可以在设置里重新导入。

## 打开项目

用「打开文件夹」选中你的项目目录。Cursor 会为代码建立索引，这样 AI 回答时能参考整个项目，而不只是当前文件。

::: tip
在项目根目录添加 `.cursorignore`，写法与 `.gitignore` 相同，可以排除不希望 AI 读取的文件（如密钥、大型数据文件）。
:::
