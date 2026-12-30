import { createContentLoader } from 'vitepress'

export interface Tool {
  slug: string
  lang: 'zh' | 'en'
  title: string
  description: string
  category: string
  vendor: string
  tags: string[]
  url: string
}

declare const data: Tool[]
export { data }

// 收集每个工具目录下 index.md 的 frontmatter（中文与 /en/ 英文），供首页筛选使用
export default createContentLoader(['*/index.md', 'en/*/index.md'], {
  transform(raw): Tool[] {
    return raw
      .filter(({ url }) => /^\/(en\/)?[^/]+\/$/.test(url) && url !== '/en/')
      .map(({ url, frontmatter }) => {
        const lang = url.startsWith('/en/') ? 'en' : 'zh'
        return {
          slug: url.replace(/^\/en\//, '/').replace(/\//g, ''),
          lang,
          title: frontmatter.title ?? url,
          description: frontmatter.description ?? '',
          category: frontmatter.category ?? (lang === 'en' ? 'Other' : '其他'),
          vendor: frontmatter.vendor ?? '',
          tags: frontmatter.tags ?? [],
          url
        } as Tool
      })
      .sort((a, b) => a.title.localeCompare(b.title))
  }
})
