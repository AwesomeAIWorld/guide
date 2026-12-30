<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vitepress'

// 滚到页面底部后继续向下滚动鼠标滚轮，累计到阈值即跳到下一章
const THRESHOLD = 600 // 到底后需继续滚动的距离（像素）
const IDLE_RESET = 800 // 停止滚动多久后清零（毫秒）

const route = useRoute()
const router = useRouter()
const progress = ref(0)
const nextTitle = ref('')
let acc = 0
let timer: number | undefined
let navigating = false

function nextLink(): HTMLAnchorElement | null {
  return document.querySelector('.VPDocFooter .pager-link.next') as HTMLAnchorElement | null
}

function atBottom() {
  const el = document.documentElement
  return window.innerHeight + window.scrollY >= el.scrollHeight - 2
}

function reset() {
  acc = 0
  progress.value = 0
}

function onWheel(e: WheelEvent) {
  if (navigating || e.ctrlKey) return
  const link = nextLink()
  if (!link) return reset()
  if (e.deltaY <= 0 || !atBottom()) return reset()
  const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY
  acc += delta
  nextTitle.value = link.querySelector('.title')?.textContent?.trim() || '下一章'
  progress.value = Math.min(1, acc / THRESHOLD)
  window.clearTimeout(timer)
  timer = window.setTimeout(reset, IDLE_RESET)
  if (acc >= THRESHOLD) {
    navigating = true
    const href = link.getAttribute('href') || ''
    reset()
    router.go(href).then(() => window.scrollTo({ top: 0 }))
  }
}

watch(() => route.path, () => {
  navigating = false
  reset()
})

onMounted(() => window.addEventListener('wheel', onWheel, { passive: true }))
onUnmounted(() => {
  window.removeEventListener('wheel', onWheel)
  window.clearTimeout(timer)
})
</script>

<template>
  <div v-if="progress > 0" class="auto-next" role="status">
    <span>继续滚动，进入下一章：{{ nextTitle }}</span>
    <div class="bar"><div class="fill" :style="{ width: progress * 100 + '%' }" /></div>
  </div>
</template>

<style scoped>
.auto-next {
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 100;
  padding: 10px 16px 12px;
  background: #fffff0;
  border: 1px solid #d6d6b8;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  color: #223472;
  font-size: 14px;
  min-width: 260px;
  text-align: center;
}
.bar { margin-top: 8px; height: 3px; background: #e6e6c8; }
.fill { height: 100%; background: #223472; transition: width 0.1s linear; }
</style>
