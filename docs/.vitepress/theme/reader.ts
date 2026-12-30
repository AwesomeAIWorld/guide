import { reactive } from 'vue'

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
