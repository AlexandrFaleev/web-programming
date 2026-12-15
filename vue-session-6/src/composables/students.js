import { computed } from 'vue'
import { PASS_GRADE } from '@/constants'
import { useLocalStorage } from '@/composables/useLocalStorage'

export const students = useLocalStorage('session6-students', [
  { id: 1, name: 'Ali', grade: 80, group: 'В-12', date: '2026-09-01' },
  { id: 2, name: 'Sara', grade: 90, group: 'В-11', date: '2026-09-02' },
  { id: 3, name: 'Omar', grade: 55, group: 'В-12', date: '2026-09-03' }
])
export const passed = computed(
  () => students.value.filter(s => s.grade >= PASS_GRADE).length
)
export const average = computed(() =>
  (
    students.value.reduce((sum, s) => sum + s.grade, 0) /
    (students.value.length || 1)
  ).toFixed(1)
)

export const orderedStudents = computed(() =>
  [...students.value].sort((a, b) => b.grade - a.grade)
)
