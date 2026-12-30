<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase, useData } from 'vitepress'
import { data as allTools } from '../tools.data'

const { lang } = useData()
const en = computed(() => lang.value.startsWith('en'))
const t = computed(() => en.value
  ? { all: 'All', ph: 'Filter by tool name or keyword, e.g. coding, agent', count: (n: number) => `${n} tool${n === 1 ? '' : 's'}`, empty: 'No matching tools. Try another keyword.' }
  : { all: '全部', ph: '输入工具名或关键词筛选，例如：编程、写作', count: (n: number) => `共 ${n} 个工具`, empty: '没有匹配的工具，换个关键词试试。' })
const tools = computed(() => allTools.filter((x) => x.lang === (en.value ? 'en' : 'zh')))

const keyword = ref('')
const category = ref('')
const categories = computed(() => ['', ...Array.from(new Set(tools.value.map((x) => x.category)))])

const list = computed(() => {
  const k = keyword.value.trim().toLowerCase()
  return tools.value.filter((t) => {
    if (category.value && t.category !== category.value) return false
    if (!k) return true
    return [t.title, t.description, t.vendor, ...t.tags].join(' ').toLowerCase().includes(k)
  })
})
</script>

<template>
  <div class="tool-filter">
    <div class="filter-bar">
      <input v-model="keyword" class="search" type="search" :placeholder="t.ph" />
      <div class="cats">
        <button v-for="c in categories" :key="c" :class="['cat', { active: c === category }]" @click="category = c">{{ c || t.all }}</button>
      </div>
    </div>

    <p class="count">{{ t.count(list.length) }}</p>

    <ul class="cards">
      <li v-for="item in list" :key="item.slug" class="card">
        <a :href="withBase(item.url)">
          <h3>{{ item.title }}</h3>
          <p class="meta">{{ item.category }}<span v-if="item.vendor"> · {{ item.vendor }}</span></p>
          <p class="desc">{{ item.description }}</p>
          <p class="tags"><span v-for="tag in item.tags" :key="tag">#{{ tag }}</span></p>
        </a>
      </li>
    </ul>
    <p v-if="!list.length" class="empty">{{ t.empty }}</p>
  </div>
</template>

<style scoped>
.tool-filter { max-width: 960px; margin: 0 auto; }
.filter-bar { display: flex; flex-direction: column; gap: 14px; margin: 8px 0 18px; }
.search {
  width: 100%; padding: 10px 14px; font-size: 16px; font-family: var(--vp-font-family-base);
  border: 1px solid #c9c6a4; border-radius: 4px; background: #fffff2; color: var(--vp-c-text-1);
}
.search:focus { outline: none; border-color: var(--vp-c-brand-1); }
.cats { display: flex; flex-wrap: wrap; gap: 8px; }
.cat {
  padding: 3px 14px; font-size: 14px; border: 1px solid #c9c6a4; border-radius: 999px;
  background: transparent; color: #556677; cursor: pointer; font-family: var(--vp-font-family-base);
}
.cat:hover { color: #D03500; border-color: #D03500; }
.cat.active { background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); color: #fff; }
.count { color: #556677; font-size: 14px; margin: 0 0 10px; }
.cards { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.card { margin: 0 !important; }
.card a {
  display: block; height: 100%; padding: 18px 20px; border: 1px solid #d3d3d3; border-radius: 6px;
  background: #fbfbe6; text-decoration: none !important; color: var(--vp-c-text-1); transition: border-color .2s, transform .2s;
}
.card a:hover { border-color: var(--vp-c-brand-1); transform: translateY(-2px); }
.card h3 { margin: 0 0 4px !important; padding: 0; border: none; font-size: 20px; color: #000; }
.meta { margin: 0 0 8px !important; color: #556677; font-size: 13px; }
.desc { margin: 0 0 8px !important; font-size: 15px; line-height: 1.7; }
.tags { margin: 0 !important; font-size: 12px; color: #8a8a6a; display: flex; flex-wrap: wrap; gap: 8px; }
.empty { color: #556677; }
</style>
