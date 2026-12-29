# AI 工具教程 · guide.ishelpful.com

各种 AI 工具的中文上手教程，文档站形态：首页按工具筛选，进入工具后左侧章节导航、右侧正文，每页带 Edit on GitHub。

- 线上地址：https://guide.ishelpful.com
- 技术栈：VitePress（自定义主题，配色参考阮一峰的网络日志）
- 部署：推送到 `main` 后由 GitHub Actions 构建并发布到 GitHub Pages

## 本地预览

```bash
npm install
npm run dev
```

## 目录结构

```text
docs/
├── index.md                 # 首页（工具筛选）
├── contributing.md          # 贡献指南
├── <工具>/index.md          # 工具概览，frontmatter 生成首页卡片
├── <工具>/01-xxx.md         # 章节，按文件名排序自动生成侧边栏
└── .vitepress/              # 配置与主题
```

新增工具或章节只需添加 Markdown 文件，详见 [参与贡献](docs/contributing.md)。
