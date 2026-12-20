import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import { Dark, LocalStorage } from 'quasar'

export const useUiStore = defineStore('ui', () => {
  const theme = ref(LocalStorage.getItem('theme') || 'auto')
  watch(
    theme,
    value => {
      Dark.set(value === 'auto' ? 'auto' : value === 'dark')
      LocalStorage.set('theme', value)
    },
    { immediate: true }
  )
  return { theme }
})
