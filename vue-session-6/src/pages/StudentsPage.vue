<template>
  <q-page padding
    ><div class="page">
      <div class="row items-center justify-between q-mb-md">
        <h1 class="text-h5 q-ma-none">Студенты</h1>
        <q-btn
          no-caps
          color="primary"
          icon="add"
          label="Добавить"
          @click="edit(null)"
        />
      </div>
      <StudentStats
        :total="students.length"
        :passed-count="passed"
        :average-label="average"
      />
      <q-input
        v-model="search"
        label="Поиск по имени"
        outlined
        dense
        clearable
        class="q-mb-md"
        ><template #prepend><q-icon name="search" /></template
      ></q-input>
      <q-btn
        v-if="selected.length"
        class="q-mb-md"
        flat
        no-caps
        color="negative"
        icon="delete"
        :label="'Удалить выбранных (' + selected.length + ')'"
        @click="remove(selected)"
      />
      <q-table
        flat
        bordered
        :rows="filteredStudents"
        :columns="columns"
        row-key="id"
        selection="multiple"
        v-model:selected="selected"
        v-model:pagination="pagination"
        :no-data-label="students.length ? 'Ничего не найдено' : 'Список пуст'"
      >
        <template #body-cell-grade="p"
          ><q-td :props="p"
            ><q-badge
              :color="p.value >= PASS_GRADE ? 'positive' : 'negative'"
              :label="p.value" /></q-td
        ></template>
        <template #body-cell-actions="p"
          ><q-td :props="p" class="text-grey-8">
            <q-btn
              flat
              dense
              no-caps
              color="primary"
              label="Подробнее"
              :to="{ name: 'student', params: { id: p.row.id } }"
            />
            <q-btn
              flat
              dense
              round
              icon="remove"
              aria-label="Минус 5"
              :disable="p.row.grade === 0"
              @click="adjust(p.row, -5)"
            />
            <q-btn
              flat
              dense
              round
              icon="add"
              aria-label="Плюс 5"
              :disable="p.row.grade === 100"
              @click="adjust(p.row, 5)"
            />
            <q-btn
              flat
              dense
              round
              icon="grade"
              aria-label="Изменить оценку"
              title="Изменить оценку"
              @click="quick(p.row)"
            />
            <q-btn
              flat
              dense
              round
              icon="edit"
              aria-label="Редактировать"
              @click="edit(p.row)"
            />
            <q-btn
              flat
              dense
              round
              color="negative"
              icon="delete"
              aria-label="Удалить"
              @click="remove([p.row])"
            /> </q-td
        ></template>
      </q-table>
      <StudentDialog v-model="open" :student="editing" @save="save" /> </div
  ></q-page>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useQuasar, date } from 'quasar'
import { PASS_GRADE, validGrade } from '@/constants'
import StudentStats from '@/components/StudentStats.vue'
import StudentDialog from '@/components/StudentDialog.vue'
import { students, passed, average } from '@/composables/students'
const $q = useQuasar()
const columns = [
  { name: 'name', label: 'Имя', field: 'name', align: 'left', sortable: true },
  {
    name: 'group',
    label: 'Группа',
    field: 'group',
    align: 'left',
    sortable: true
  },
  {
    name: 'date',
    label: 'Добавлен',
    field: 'date',
    align: 'left',
    sortable: true,
    format: v => v.split('-').reverse().join('.')
  },
  {
    name: 'grade',
    label: 'Оценка',
    field: 'grade',
    align: 'center',
    sortable: true
  },
  {
    name: 'status',
    label: 'Статус',
    field: s => (s.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал'),
    align: 'center'
  },
  { name: 'actions', label: 'Действия', field: 'id', align: 'right' }
]
const pagination = ref({
  sortBy: 'grade',
  descending: true,
  page: 1,
  rowsPerPage: 5
})
const search = ref('')
const selected = ref([])
const open = ref(false)
const editing = ref(null)
const filteredStudents = computed(() => {
  const query = (search.value || '').trim().toLowerCase()
  return students.value.filter(student =>
    student.name.toLowerCase().includes(query)
  )
})
function edit(student) {
  editing.value = student
  open.value = true
}
function save(data) {
  if (editing.value) Object.assign(editing.value, data)
  else {
    const id = students.value.reduce((max, s) => Math.max(max, s.id), 0) + 1
    students.value.push({
      ...data,
      id,
      date: date.formatDate(Date.now(), 'YYYY-MM-DD')
    })
  }
  $q.notify({
    type: 'positive',
    message: editing.value ? 'Данные сохранены' : 'Студент добавлен'
  })
}
function adjust(student, delta) {
  student.grade = Math.max(0, Math.min(100, student.grade + delta))
}
function quick(student) {
  $q.dialog({
    title: 'Новая оценка',
    prompt: { model: String(student.grade), type: 'text' },
    cancel: true
  }).onOk(value => {
    if (!validGrade(value)) {
      $q.notify({ type: 'negative', message: 'Введите число от 0 до 100' })
      return
    }
    student.grade = Number(value)
    $q.notify({ type: 'positive', message: 'Оценка изменена' })
  })
}
function remove(items) {
  const ids = new Set(items.map(s => s.id))
  $q.dialog({
    title: 'Удалить студентов?',
    message: items.map(s => s.name).join(', '),
    cancel: true,
    ok: 'Удалить'
  }).onOk(() => {
    students.value = students.value.filter(s => !ids.has(s.id))
    selected.value = []
    $q.notify({ type: 'positive', message: 'Удалено записей: ' + ids.size })
  })
}
</script>
<style scoped>
.page {
  max-width: 920px;
  margin: 0 auto;
}
:deep(.q-table th),
:deep(.q-table td) {
  padding-inline: 8px;
}
</style>
