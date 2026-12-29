import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { REPO, BRANCH } from './repo'

const docsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

// 读取 Markdown 文件 frontmatter 里的 title（简单解析，够用）
function readTitle(file: string): string {
  const src = fs.readFileSync(file, 'utf-8')
  const fm = src.match(/^---\n([\s\S]*?)\n---/)
  if (fm) {
    const t = fm[1].match(/^title:\s*(.+)$/m)
    if (t) return t[1].trim().replace(/^['"]|['"]$/g, '')
  }
  const h1 = src.match(/^#\s+(.+)$/m)
  return h1 ? h1[1].trim() : path.basename(file, '.md')
}

// 侧边栏按工具目录自动生成：docs/<工具>/index.md 为概览，其余 .md 按文件名排序作为章节
function buildSidebar() {
  const sidebar: Record<string, any[]> = {}
  for (const dir of fs.readdirSync(docsDir, { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name.startsWith('.') || dir.name === 'public') continue
    const toolDir = path.join(docsDir, dir.name)
    const indexFile = path.join(toolDir, 'index.md')
    if (!fs.existsSync(indexFile)) continue
    const chapters = fs
      .readdirSync(toolDir)
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .sort()
      .map((f) => ({ text: readTitle(path.join(toolDir, f)), link: `/${dir.name}/${f.replace(/\.md$/, '')}` }))
    sidebar[`/${dir.name}/`] = [
      {
        text: readTitle(indexFile),
        items: [{ text: '概览', link: `/${dir.name}/` }, ...chapters]
      }
    ]
  }
  return sidebar
}

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 工具教程',
  description: '各种 AI 工具的上手教程与使用技巧',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  sitemap: { hostname: 'https://guide.ishelpful.com' },
  themeConfig: {
    nav: [
      { text: '全部工具', link: '/' },
      { text: '参与贡献', link: '/contributing' },
      { text: 'GitHub', link: `https://github.com/${REPO}` }
    ],
    sidebar: buildSidebar(),
    editLink: {
      pattern: `https://github.com/${REPO}/edit/${BRANCH}/docs/:path`,
      text: 'Edit on GitHub'
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一章', next: '下一章' },
    lastUpdated: { text: '最后更新' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '章节',
    darkModeSwitchLabel: '外观',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索教程', buttonAriaLabel: '搜索教程' },
          modal: { noResultsText: '没有找到相关结果', resetButtonTitle: '清除', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
        }
      }
    },
    footer: {
      message: '文章以 Markdown 托管在 GitHub，欢迎提交修改。<br>更多作品：<a href="https://1000.ishelpful.com" target="_blank" rel="noopener">1000.ishelpful.com</a> · X：<a href="https://x.com/AwesomeAIWorld" target="_blank" rel="noopener">@AwesomeAIWorld</a>',
      copyright: '© 2026 guide.ishelpful.com'
    }
  }
})
