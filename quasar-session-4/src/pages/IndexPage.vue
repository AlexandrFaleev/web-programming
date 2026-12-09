<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Студенты</h1>

      <StudentForm @add="addStudent" />

      <StudentStats
        :total="total"
        :passed-count="passedCount"
        :average-label="average.toFixed(1)"
      />

      <StudentList
        v-model:search="search"
        :students="filteredStudents"
        :pass-grade="PASS_GRADE"
        :empty-message="emptyMessage"
        @change-grade="changeGrade"
        @remove="removeStudent"
      />
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed } from 'vue'
import { PASS_GRADE } from '@/constants'
import StudentForm from '@/components/students/StudentForm.vue'
import StudentStats from '@/components/students/StudentStats.vue'
import StudentList from '@/components/students/StudentList.vue'

const students = ref([
  { id: 1, name: 'Ali', grade: 80 },
  { id: 2, name: 'Sara', grade: 90 },
  { id: 3, name: 'Omar', grade: 55 },
])

let nextId = 4
const search = ref('')

const filteredStudents = computed(() => {
  const query = (search.value || '').trim().toLowerCase()
  return students.value.filter((s) => s.name.toLowerCase().includes(query))
})

const total = computed(() => students.value.length)

const passedCount = computed(
  () => students.value.filter((s) => s.grade >= PASS_GRADE).length,
)

const average = computed(() => {
  if (students.value.length === 0) return 0
  const sum = students.value.reduce((acc, s) => acc + s.grade, 0)
  return sum / students.value.length
})

const emptyMessage = computed(() =>
  students.value.length === 0 ? 'Список пуст' : 'Ничего не найдено',
)

function addStudent({ name, grade }) {
  students.value.push({
    id: nextId++,
    name,
    grade,
  })
}

function removeStudent(id) {
  students.value = students.value.filter((s) => s.id !== id)
}

function changeGrade(student, delta) {
  student.grade = Math.min(100, Math.max(0, student.grade + delta))
}
</script>

<style scoped>
.page {
  max-width: 720px;
  margin: 0 auto;
}
</style>
