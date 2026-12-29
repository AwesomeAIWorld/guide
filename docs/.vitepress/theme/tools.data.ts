import { createContentLoader } from 'vitepress'

export interface Tool {
  slug: string
  title: string
  description: string
  category: string
  vendor: string
  tags: string[]
  url: string
}

declare const data: Tool[]
export { data }

// 收集每个工具目录下 index.md 的 frontmatter，供首页筛选使用
export default createContentLoader('*/index.md', {
  transform(raw): Tool[] {
    return raw
      .map(({ url, frontmatter }) => ({
        slug: url.replace(/\//g, ''),
        title: frontmatter.title ?? url,
        description: frontmatter.description ?? '',
        category: frontmatter.category ?? '其他',
        vendor: frontmatter.vendor ?? '',
        tags: frontmatter.tags ?? [],
        url
      }))
      .sort((a, b) => a.title.localeCompare(b.title))
  }
})
