import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import type { Theme } from 'vitepress'
import EditButton from './components/EditButton.vue'
import ToolFilter from './components/ToolFilter.vue'
import AuthorLinks from './components/AuthorLinks.vue'
import AutoNext from './components/AutoNext.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(EditButton),
      'doc-after': () => h(AuthorLinks),
      'layout-bottom': () => h(AutoNext)
    })
  },
  enhanceApp({ app }) {
    app.component('ToolFilter', ToolFilter)
  }
} satisfies Theme
