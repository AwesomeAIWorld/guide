import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import type { Theme } from 'vitepress'
import EditButton from './components/EditButton.vue'
import ToolFilter from './components/ToolFilter.vue'
import BeforeChapters from './components/BeforeChapters.vue'
import ContinuousReader from './components/ContinuousReader.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => [h(BeforeChapters), h(EditButton)],
      'doc-after': () => h(ContinuousReader)
    })
  },
  enhanceApp({ app }) {
    app.component('ToolFilter', ToolFilter)
  }
} satisfies Theme
