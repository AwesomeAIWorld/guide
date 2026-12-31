<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useData, useRoute, withBase, onContentUpdated } from 'vitepress'
import { reader, setOutline, type Chapter } from '../reader'
import ChapterBlock from './ChapterBlock.vue'

const { theme, page, lang, site, frontmatter } = useData()
const outlineRange = () => frontmatter.value.outline ?? theme.value.outline
const isEn = computed(() => lang.value.startsWith('en'))
const route = useRoute()
const sentinel = ref<HTMLElement | null>(null)
const loading = ref(false)
let observer: IntersectionObserver | null = null
let lastY = 0
let userScrolled = false
let ticking = false

const norm = (p: string) => decodeURI(p).replace(/\.html$/, '').replace(/\/index$/, '/')

// 当前工具的章节顺序（来自自动生成的侧边栏：概览 + 各章）
const chain = computed<{ link: string; text: string }[]>(() => {
  const parts = page.value.relativePath.split('/')
  const key = parts[0] === 'en' ? `/en/${parts[1]}/` : `/${parts[0]}/`
  const sb = (theme.value.sidebar || {})[key]
  if (!sb || !sb[0]) return []
  return sb[0].items || []
})
const startIndex = computed(() => chain.value.findIndex((c) => norm(c.link) === norm(route.path)))

function editPathOf(link: string) {
  const p = link.replace(/^\//, '')
  return p.endsWith('/') ? `${p}index.md` : `${p}.md`
}

async function fetchChapter(item: { link: string; text: string }): Promise<Chapter | null> {
  try {
    const res = await fetch(withBase(item.link))
    if (!res.ok) return null
    const doc = new DOMParser().parseFromString(await res.text(), 'text/html')
    const el = doc.querySelector('main .vp-doc > div') || doc.querySelector('main .vp-doc')
    if (!el) return null
    // 拼接后的章节标题 id 加前缀，避免与当前章节重名，目录锚点才能跳对位置
    const slug = (item.link.replace(/\/$/, '').split('/').pop() || 'index').replace(/[^\w-]/g, '')
    el.querySelectorAll('[id]').forEach((n) => { n.id = `${slug}--${n.id}` })
    el.querySelectorAll('a[href^="#"]').forEach((a) => {
      const h = a.getAttribute('href') || ''
      if (h.length > 1) a.setAttribute('href', `#${slug}--${h.slice(1)}`)
    })
    return { link: item.link, title: item.text, html: el.innerHTML, editPath: editPathOf(item.link) }
  } catch {
    return null
  }
}

async function loadNext() {
  if (loading.value || startIndex.value < 0) return
  const idx = startIndex.value + reader.after.length + 1
  const item = chain.value[idx]
  if (!item) return
  loading.value = true
  const ch = await fetchChapter(item)
  if (ch && norm(route.path) === norm(chain.value[startIndex.value]?.link || '')) reader.after.push(ch)
  loading.value = false
  await nextTick()
  // 新内容仍不足以填满视口时继续加载
  if (ch && sentinel.value && sentinel.value.getBoundingClientRect().top < window.innerHeight + 1200) loadNext()
}

async function loadPrev() {
  if (loading.value || startIndex.value < 0) return
  const idx = startIndex.value - reader.before.length - 1
  const item = chain.value[idx]
  if (!item) return
  loading.value = true
  const ch = await fetchChapter(item)
  if (ch) {
    const h0 = document.documentElement.scrollHeight
    reader.before.unshift(ch)
    await nextTick()
    // 保持当前阅读位置不跳动
    window.scrollBy(0, document.documentElement.scrollHeight - h0)
  }
  loading.value = false
}

function setActive(link: string, title: string) {
  const target = norm(link)
  if (norm(location.pathname) !== target) {
    history.replaceState(history.state, '', link)
    document.title = `${title} | ${site.value.title}`
  }
  document.querySelectorAll('.VPSidebar .VPSidebarItem.is-link').forEach((item) => {
    const a = item.querySelector('a.VPLink') as HTMLAnchorElement | null
    if (!a) return
    item.classList.toggle('is-active', norm(new URL(a.href).pathname) === target)
  })
}

function updateCurrent() {
  ticking = false
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.cr-chapter'))
  const main = chain.value[startIndex.value]
  if (!main) return
  const mainEl = document.querySelector<HTMLElement>('.VPDoc main > .vp-doc')
  let cur = { link: main.link, title: main.text }
  let curEl: Element | null = mainEl
  let best = -Infinity
  const line = Math.round(window.innerHeight * 0.3)
  const candidates: { el: HTMLElement; link: string; title: string }[] = sections.map((el) => ({
    el,
    link: el.dataset.link || '',
    title: el.dataset.title || ''
  }))
  if (mainEl) candidates.push({ el: mainEl, link: main.link, title: main.text })
  for (const c of candidates) {
    const top = c.el.getBoundingClientRect().top
    if (top <= line && top > best) {
      best = top
      cur = { link: c.link, title: c.title }
      curEl = c.el
    }
  }
  setActive(cur.link, cur.title)
  setOutline(curEl, cur.link, outlineRange())
}

function onScroll() {
  const y = window.scrollY
  if (Math.abs(y - lastY) > 2) userScrolled = true
  if (userScrolled && y < lastY && y < 400) loadPrev()
  lastY = y
  if (!ticking) {
    ticking = true
    requestAnimationFrame(updateCurrent)
  }
}

function onWheel(e: WheelEvent) {
  if (e.deltaY < 0 && window.scrollY <= 0) loadPrev()
}

let touchY = 0
function onTouchStart(e: TouchEvent) { touchY = e.touches[0]?.clientY || 0 }
function onTouchMove(e: TouchEvent) {
  const y = e.touches[0]?.clientY || 0
  if (y - touchY > 30 && window.scrollY <= 0) loadPrev()
}

function reset() {
  reader.before.splice(0)
  reader.after.splice(0)
  userScrolled = false
  lastY = window.scrollY
}

// 页面内容更新（首次进入或点侧边栏换页）后，目录先指向入口章节
onContentUpdated(() => {
  requestAnimationFrame(() => setOutline(document.querySelector('.VPDoc main > .vp-doc'), '__main__' + route.path, outlineRange(), true))
})

watch(() => route.path, async () => {
  reset()
  await nextTick()
  if (sentinel.value && sentinel.value.getBoundingClientRect().top < window.innerHeight + 1200) loadNext()
})

onMounted(() => {
  reset()
  observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) loadNext()
  }, { rootMargin: '0px 0px 1200px 0px' })
  if (sentinel.value) observer.observe(sentinel.value)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('wheel', onWheel, { passive: true })
  window.addEventListener('touchstart', onTouchStart, { passive: true })
  window.addEventListener('touchmove', onTouchMove, { passive: true })
})

onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('touchstart', onTouchStart)
  window.removeEventListener('touchmove', onTouchMove)
  reset()
})
</script>

<template>
  <div class="cr-after">
    <ChapterBlock v-for="ch in reader.after" :key="ch.link" :ch="ch" />
    <div ref="sentinel" class="cr-sentinel" />
    <div v-if="loading" class="cr-loading">{{ isEn ? 'Loading next chapter…' : '正在载入下一章…' }}</div>
    <div v-else-if="startIndex >= 0 && startIndex + reader.after.length + 1 >= chain.length" class="cr-end">{{ isEn ? '— The End —' : '— 全书完 —' }}</div>
  </div>
</template>

<style scoped>
.cr-sentinel { height: 1px; }
.cr-loading, .cr-end { text-align: center; color: #8a8a70; font-size: 14px; margin: 40px 0; }
</style>
