import { ref, watch } from 'vue'
import { Notify } from 'quasar'

export function useLocalStorage(key, initial) {
  const rows = ref(initial)
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved)) rows.value = saved
  } catch {
    Notify.create({
      type: 'warning',
      message: 'Не удалось прочитать сохранённые данные'
    })
  }
  watch(
    rows,
    value => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        Notify.create({
          type: 'negative',
          message: 'Изменения доступны только до перезагрузки страницы'
        })
      }
    },
    { deep: true }
  )
  return rows
}
