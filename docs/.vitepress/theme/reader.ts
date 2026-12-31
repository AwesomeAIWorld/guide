import { reactive, shallowRef } from 'vue'
import { resolveHeaders, type MenuItem } from '@vpt/composables/outline'

// 连续阅读：在当前章节前后拼接相邻章节，像电子书一样无缝滚动
export interface Chapter {
  link: string
  title: string
  html: string
  editPath: string
}

export const reader = reactive({
  before: [] as Chapter[],
  after: [] as Chapter[]
})

// 右侧「本页目录」：只列出当前正在阅读的那一章的标题
export const outline = shallowRef<MenuItem[]>([])
let outlineKey = ''

function serialize(h: Element) {
  let s = ''
  h.childNodes.forEach((n) => {
    if (n.nodeType === 1) {
      if (/\b(?:VPBadge|header-anchor|footnote-ref|ignore-header)\b/.test((n as Element).className)) return
      s += n.textContent
    } else if (n.nodeType === 3) s += n.textContent
  })
  return s.trim()
}

export function setOutline(root: Element | null, key: string, range: any, force = false) {
  if (!root || (!force && key === outlineKey)) return
  outlineKey = key
  const headers = Array.from(root.querySelectorAll('h1,h2,h3,h4,h5,h6'))
    .filter((el) => el.id && el.hasChildNodes())
    .map((el) => ({ element: el as HTMLElement, title: serialize(el), link: '#' + el.id, level: Number(el.tagName[1]) }))
  outline.value = resolveHeaders(headers as any, range)
}
