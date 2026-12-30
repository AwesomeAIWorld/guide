<script setup lang="ts">
import { useData } from 'vitepress'
const { page, frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.layout !== 'home' && page.relativePath !== 'index.md'" class="author-links">
    更多作品：<a href="https://1000.ishelpful.com" target="_blank" rel="noopener">1000.ishelpful.com</a>
    · X：<a href="https://x.com/AwesomeAIWorld" target="_blank" rel="noopener">@AwesomeAIWorld</a>
  </div>
</template>

<style scoped>
.author-links {
  margin-top: 2.5rem;
  padding-top: 1rem;
  border-top: 1px solid #d6d6b8;
  font-size: 0.92rem;
  color: #556677;
}
</style>
