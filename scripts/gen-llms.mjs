// 生成 docs/public/llms.txt：按语言、工具列出所有教程（读取 frontmatter，链接到线上 HTML 页面）
import fs from 'node:fs'
import path from 'node:path'

const SITE = 'https://guide.ishelpful.com'
const docs = path.resolve('docs')

function fm(file) {
  const src = fs.readFileSync(file, 'utf-8')
  const m = src.match(/^---\n([\s\S]*?)\n---/)
  const get = (k) => {
    const r = m && m[1].match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))
    return r ? r[1].trim().replace(/^['"]|['"]$/g, '') : ''
  }
  const h1 = src.match(/^#\s+(.+)$/m)
  return { title: get('title') || (h1 ? h1[1].trim() : path.basename(file, '.md')), description: get('description') }
}

function section(base, urlPrefix) {
  const out = []
  for (const d of fs.readdirSync(base, { withFileTypes: true }).filter((x) => x.isDirectory()).map((x) => x.name).sort()) {
    if (d.startsWith('.') || d === 'public' || d === 'en') continue
    const dir = path.join(base, d)
    if (!fs.existsSync(path.join(dir, 'index.md'))) continue
    const idx = fm(path.join(dir, 'index.md'))
    out.push(`### ${idx.title}`, '')
    out.push(`- [${idx.title}](${SITE}${urlPrefix}/${d}/)${idx.description ? ': ' + idx.description : ''}`)
    for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'index.md').sort()) {
      out.push(`- [${fm(path.join(dir, f)).title}](${SITE}${urlPrefix}/${d}/${f.replace(/\.md$/, '')})`)
    }
    out.push('')
  }
  return out
}

const lines = [
  '# AI Tool Guides / AI 工具教程',
  '',
  '> Hands-on tutorials for AI tools, in Chinese and English. 各类 AI 工具的上手教程，中英双语。Source Markdown: https://github.com/AwesomeAIWorld/guide',
  '',
  `Full text of every tutorial in one file: ${SITE}/llms-full.txt`,
  '',
  '## 中文',
  '',
  ...section(docs, ''),
  '## English',
  '',
  ...section(path.join(docs, 'en'), '/en'),
  '## Optional',
  '',
  `- [关于](${SITE}/about) · [About](${SITE}/en/about)`,
  `- [参与贡献](${SITE}/contributing) · [Contributing](${SITE}/en/contributing)`,
  ''
]
fs.mkdirSync(path.join(docs, 'public'), { recursive: true })
fs.writeFileSync(path.join(docs, 'public', 'llms.txt'), lines.join('\n'))
console.log('llms.txt written')
