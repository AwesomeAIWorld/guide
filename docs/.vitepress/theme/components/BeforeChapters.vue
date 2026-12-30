<script setup lang="ts">
import { reader } from '../reader'
import ChapterBlock from './ChapterBlock.vue'
</script>

<template>
  <div class="cr-before">
    <ChapterBlock v-for="ch in reader.before" :key="ch.link" :ch="ch" />
    <div v-if="reader.before.length" class="cr-sep-main" aria-hidden="true">§</div>
  </div>
</template>

<style scoped>
.cr-sep-main { text-align: center; color: #b8b48c; margin: 56px 0 24px; font-size: 18px; }
</style>
