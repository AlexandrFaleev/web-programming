import { errorMessage } from '@/api/client'
import { computed, ref } from 'vue'
import { PASS_GRADE } from '@/constants'
import * as api from '@/api/studentsApi'

import { defineStore } from 'pinia'

export const useStudentsStore = defineStore('students', () => {
  const students = ref([])
  const loading = ref(false)
  const saving = ref(false)
  const loaded = ref(false)
  const error = ref('')
  const busy = computed(() => loading.value || saving.value)
  const passedCount = computed(
    () => students.value.filter(s => s.grade >= PASS_GRADE).length
  )
  const total = computed(() => students.value.length)
  const failedCount = computed(() => total.value - passedCount.value)
  const average = computed(() =>
    (
      students.value.reduce((sum, s) => sum + s.grade, 0) /
      (students.value.length || 1)
    ).toFixed(1)
  )

  const orderedStudents = computed(() =>
    [...students.value].sort((a, b) => b.grade - a.grade)
  )

  const bestStudent = computed(() => orderedStudents.value[0] ?? null)

  async function loadStudents() {
    if (busy.value) return false
    loading.value = true
    error.value = ''
    try {
      students.value = await api.getStudents()
      loaded.value = true
      return true
    } catch (e) {
      error.value = errorMessage(e)
      return false
    } finally {
      loading.value = false
    }
  }

  async function mutate(task) {
    if (busy.value || !loaded.value) return false
    saving.value = true
    error.value = ''
    try {
      await task()
      return true
    } catch (e) {
      error.value = errorMessage(e)
      return false
    } finally {
      saving.value = false
    }
  }

  function addStudent(student) {
    return mutate(async () => {
      const created = await api.createStudent({
        ...student,
        history: [{ time: new Date().toISOString(), text: 'Запись создана' }]
      })
      students.value.push(created)
    })
  }

  function updateStudent(id, changes) {
    return mutate(async () => {
      const student = students.value.find(s => s.id === id)
      const history = [...(student.history || [])]
      const text =
        changes.grade !== student.grade
          ? 'Оценка изменена с ' + student.grade + ' на ' + changes.grade
          : 'Обновлены данные студента'
      history.push({ time: new Date().toISOString(), text })
      const updated = await api.patchStudent(id, { ...changes, history })
      Object.assign(student, updated)
    })
  }

  async function setGrade(id, grade) {
    if (!Number.isFinite(grade)) return false
    return updateStudent(id, { grade: Math.min(100, Math.max(0, grade)) })
  }

  async function increaseGrade(id) {
    const student = students.value.find(s => s.id === id)
    if (!student || student.grade >= 100) return false
    return setGrade(id, student.grade + 5)
  }

  function removeStudents(ids) {
    return mutate(async () => {
      for (const id of new Set(ids)) {
        await api.deleteStudent(id)
        students.value = students.value.filter(s => s.id !== id)
      }
    })
  }

  function removeStudent(id) {
    return removeStudents([id])
  }

  return {
    loading,
    saving,
    loaded,
    error,
    busy,
    loadStudents,
    students,
    total,
    average,
    passedCount,
    failedCount,
    bestStudent,
    orderedStudents,
    addStudent,
    updateStudent,
    setGrade,
    increaseGrade,
    removeStudent,
    removeStudents
  }
})
