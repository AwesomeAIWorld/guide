import { defineConfig } from 'vitepress'
import llmstxt from 'vitepress-plugin-llms'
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

// 侧边栏按工具目录自动生成：<locale>/<工具>/index.md 为概览，其余 .md 按文件名排序作为章节
function buildSidebar(prefix: '' | 'en', overview: string) {
  const sidebar: Record<string, any[]> = {}
  const base = prefix ? path.join(docsDir, prefix) : docsDir
  if (!fs.existsSync(base)) return sidebar
  for (const dir of fs.readdirSync(base, { withFileTypes: true })) {
    if (!dir.isDirectory() || dir.name.startsWith('.') || dir.name === 'public' || dir.name === 'en') continue
    const toolDir = path.join(base, dir.name)
    const indexFile = path.join(toolDir, 'index.md')
    if (!fs.existsSync(indexFile)) continue
    const root = prefix ? `/${prefix}/${dir.name}/` : `/${dir.name}/`
    const chapters = fs
      .readdirSync(toolDir)
      .filter((f) => f.endsWith('.md') && f !== 'index.md')
      .sort()
      .map((f) => ({ text: readTitle(path.join(toolDir, f)), link: `${root}${f.replace(/\.md$/, '')}` }))
    sidebar[root] = [{ text: readTitle(indexFile), items: [{ text: overview, link: root }, ...chapters] }]
  }
  return sidebar
}

export default defineConfig({
  vite: {
    plugins: [
      llmstxt({
        domain: 'https://guide.ishelpful.com',
        title: 'AI Tool Guides / AI 工具教程',
        description: 'Hands-on guides for AI tools (Orca, Grok Bot) in Chinese and English.',
        generateLLMsTxt: false,
        generateLLMFriendlyDocsForEachPage: false,
        ignoreFiles: ['index.md', 'en/index.md', 'about.md', 'en/about.md', 'contributing.md', 'en/contributing.md']
      })
    ],
    resolve: {
      alias: [
        // 连续阅读：右侧「本页目录」与移动端目录随当前章节更新
        { find: /^.*\/VPDocAsideOutline\.vue$/, replacement: fileURLToPath(new URL('./theme/overrides/VPDocAsideOutline.vue', import.meta.url)) },
        { find: /^.*\/VPLocalNavOutlineDropdown\.vue$/, replacement: fileURLToPath(new URL('./theme/overrides/VPLocalNavOutlineDropdown.vue', import.meta.url)) },
        { find: /^@vpt\/(.*)$/, replacement: path.resolve(docsDir, '../node_modules/vitepress/dist/client/theme-default/$1') }
      ]
    }
  },
  lang: 'zh-CN',
  title: 'AI 工具教程',
  description: '各种 AI 工具的上手教程与使用技巧',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false,
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  sitemap: { hostname: 'https://guide.ishelpful.com' },
  locales: {
    root: { label: '简体中文', lang: 'zh-CN' },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'AI Tool Guides',
      description: 'Hands-on guides and tips for AI tools',
      themeConfig: {
        nav: [
          { text: 'All tools', link: '/en/' },
          { text: 'Contribute', link: '/en/contributing' },
          { text: 'About', link: '/en/about' },
          { text: 'GitHub', link: `https://github.com/${REPO}` }
        ],
        sidebar: buildSidebar('en', 'Overview'),
        outline: { level: [2, 3], label: 'On this page' },
        docFooter: { prev: 'Previous', next: 'Next' },
        lastUpdated: { text: 'Last updated' },
        returnToTopLabel: 'Back to top',
        sidebarMenuLabel: 'Chapters',
        darkModeSwitchLabel: 'Appearance',
        langMenuLabel: 'Language',
        footer: {
          message: 'Articles are Markdown files on GitHub. Edits are welcome.',
          copyright: '© 2026 guide.ishelpful.com'
        }
      }
    }
  },
  themeConfig: {
    langMenuLabel: '切换语言',
    nav: [
      { text: '全部工具', link: '/' },
      { text: '参与贡献', link: '/contributing' },
      { text: '关于', link: '/about' },
      { text: 'GitHub', link: `https://github.com/${REPO}` }
    ],
    sidebar: buildSidebar('', '概览'),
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
        },
        locales: {
          en: {
            translations: {
              button: { buttonText: 'Search guides', buttonAriaLabel: 'Search guides' },
              modal: { noResultsText: 'No results', resetButtonTitle: 'Clear', footer: { selectText: 'Select', navigateText: 'Navigate', closeText: 'Close' } }
            }
          }
        }
      }
    },
    footer: {
      message: '文章以 Markdown 托管在 GitHub，欢迎提交修改。',
      copyright: '© 2026 guide.ishelpful.com'
    }
  }
})
