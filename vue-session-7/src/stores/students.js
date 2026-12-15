import { computed } from 'vue'
import { PASS_GRADE } from '@/constants'
import { useLocalStorage } from '@/composables/useLocalStorage'

import { defineStore } from 'pinia'
import { date } from 'quasar'

export const useStudentsStore = defineStore('students', () => {
  const students = useLocalStorage('session7-students', [
    { id: 1, name: 'Ali', grade: 80, group: 'В-12', date: '2026-09-01' },
    { id: 2, name: 'Sara', grade: 90, group: 'В-11', date: '2026-09-02' },
    { id: 3, name: 'Omar', grade: 55, group: 'В-12', date: '2026-09-03' }
  ])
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

  function addStudent({ name, group, grade }) {
    const id = students.value.reduce((max, s) => Math.max(max, s.id), 0) + 1
    students.value.push({
      id,
      name,
      group,
      grade,
      date: date.formatDate(Date.now(), 'YYYY-MM-DD')
    })
  }

  function updateStudent(id, { name, group, grade }) {
    const student = students.value.find(s => s.id === id)
    if (!student) return false
    Object.assign(student, { name, group, grade })
    return true
  }

  function setGrade(id, grade) {
    const student = students.value.find(s => s.id === id)
    if (student && Number.isFinite(grade))
      student.grade = Math.min(100, Math.max(0, grade))
  }

  function increaseGrade(id) {
    const student = students.value.find(s => s.id === id)
    if (student) setGrade(id, student.grade + 5)
  }

  function removeStudents(ids) {
    const selected = new Set(ids)
    students.value = students.value.filter(s => !selected.has(s.id))
  }

  function removeStudent(id) {
    removeStudents([id])
  }

  return {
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
