<script setup lang="ts">
import { REPO, BRANCH } from '../../repo'
defineProps<{ ch: { link: string; title: string; html: string; editPath: string } }>()
</script>

<template>
  <section class="cr-chapter" :data-link="ch.link" :data-title="ch.title">
    <div class="cr-sep" aria-hidden="true"><span>§</span></div>
    <div class="cr-edit">
      <a :href="`https://github.com/${REPO}/edit/${BRANCH}/docs/${ch.editPath}`" target="_blank" rel="noopener">Edit on GitHub</a>
    </div>
    <div class="vp-doc" v-html="ch.html" />
  </section>
</template>

<style scoped>
.cr-sep { text-align: center; color: #b8b48c; margin: 56px 0 24px; letter-spacing: 1em; }
.cr-sep span { font-size: 18px; }
.cr-edit { display: flex; justify-content: flex-end; margin-bottom: 8px; }
.cr-edit a { font-size: 13px; color: var(--vp-c-brand-1); text-decoration: none; border: 1px solid #c9c6a4; border-radius: 4px; padding: 2px 10px; background: #fbfbe8; }
.cr-edit a:hover { color: #fff; background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); }
</style>
