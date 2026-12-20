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
          :disable="store.busy || !store.loaded"
          @click="edit(null)"
        />
      </div>
      <StudentStats v-if="store.loaded" />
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
        :disable="store.busy || !store.loaded"
        @click="remove(selected)"
      />
      <q-table
        :grid="$q.screen.lt.md"
        wrap-cells
        :loading="store.loading || store.saving"
        flat
        bordered
        :rows="filteredStudents"
        :columns="columns"
        row-key="id"
        selection="multiple"
        v-model:selected="selected"
        v-model:pagination="pagination"
        :no-data-label="
          !store.loaded
            ? 'Нет данных'
            : students.length
              ? 'Ничего не найдено'
              : 'Список пуст'
        "
      >
        <template #body-cell-enrollmentStatus="p">
          <q-td :props="p"><EnrollmentBadge :status="p.row.status" /></q-td>
        </template>
        <template #body-cell-grade="p"
          ><q-td :props="p"
            ><q-badge
              :color="p.value >= PASS_GRADE ? 'positive' : 'negative'"
              :label="p.value" /></q-td
        ></template>
        <template #body-cell-actions="p"
          ><q-td :props="p" class="text-grey-8">
            <StudentActions
              :student="p.row"
              @edit="edit"
              @quick="quick"
              @remove="remove" /></q-td
        ></template>

        <template #item="p">
          <div class="col-12 col-sm-6 q-pa-xs">
            <component
              :is="$q.screen.xs ? QList : QCard"
              bordered
              flat
              class="full-height"
            >
              <q-item>
                <q-item-section side
                  ><q-checkbox
                    v-model="p.selected"
                    :aria-label="'Выбрать ' + p.row.name"
                /></q-item-section>
                <q-item-section>
                  <q-item-label class="text-subtitle1">{{
                    p.row.name
                  }}</q-item-label>
                  <q-item-label caption
                    >{{ p.row.group }} ·
                    <EnrollmentBadge :status="p.row.status"
                  /></q-item-label>
                  <q-item-label v-if="!$q.screen.xs" caption>{{
                    p.row.enrollmentDate
                  }}</q-item-label>
                </q-item-section>
                <q-item-section side
                  ><q-badge
                    :color="p.row.grade >= PASS_GRADE ? 'positive' : 'negative'"
                    >{{ p.row.grade }}</q-badge
                  ></q-item-section
                >
              </q-item>
              <div class="q-px-sm q-pb-sm"
                ><StudentActions
                  :student="p.row"
                  @edit="edit"
                  @quick="quick"
                  @remove="remove"
              /></div>
            </component>
          </div>
        </template>
      </q-table>
      <StudentDialog
        :saving="store.saving"
        :error="formError"
        v-model="open"
        :student="editing"
        @save="save"
      /> </div
  ></q-page>
</template>
<script setup>
import EnrollmentBadge from '@/components/EnrollmentBadge.vue'
import { computed, ref, watch } from 'vue'
import StudentActions from '@/components/StudentActions.vue'
import { QList, QCard, useQuasar } from 'quasar'
import { PASS_GRADE, validGrade } from '@/constants'
import StudentStats from '@/components/StudentStats.vue'
import StudentDialog from '@/components/StudentDialog.vue'
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students'
const store = useStudentsStore()
const { students } = storeToRefs(store)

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
    name: 'enrollmentDate',
    label: 'Поступление',
    field: 'enrollmentDate',
    align: 'left',
    sortable: true,
    format: v => (v ? v.split('-').reverse().join('.') : '—')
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
    label: 'Зачёт',
    field: s => (s.grade >= PASS_GRADE ? 'Сдал' : 'Не сдал'),
    align: 'center'
  },
  {
    name: 'enrollmentStatus',
    label: 'Статус обучения',
    field: 'status',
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
watch(students, () => {
  selected.value = selected.value.filter(row => students.value.includes(row))
})
const open = ref(false)
const formError = ref('')
const editing = ref(null)
const filteredStudents = computed(() => {
  const query = (search.value || '').trim().toLowerCase()
  return students.value.filter(student =>
    student.name.toLowerCase().includes(query)
  )
})
function edit(student) {
  formError.value = ''
  editing.value = student
  open.value = true
}
async function save(data) {
  formError.value = ''
  const success = editing.value
    ? await store.updateStudent(editing.value.id, data)
    : await store.addStudent(data)
  if (!success) {
    formError.value = store.error
    return
  }
  open.value = false
  $q.notify({
    type: 'positive',
    message: editing.value ? 'Данные сохранены' : 'Студент добавлен'
  })
}
function quick(student) {
  $q.dialog({
    title: 'Новая оценка',
    prompt: { model: String(student.grade), type: 'text' },
    cancel: true
  }).onOk(async value => {
    if (!validGrade(value)) {
      $q.notify({ type: 'negative', message: 'Введите число от 0 до 100' })
      return
    }
    if (!(await store.setGrade(student.id, Number(value)))) return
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
  }).onOk(async () => {
    const success =
      items.length === 1
        ? await store.removeStudent(items[0].id)
        : await store.removeStudents(ids)
    if (!success) return
    selected.value = []
    $q.notify({ type: 'positive', message: 'Удалено записей: ' + ids.size })
  })
}
</script>
<style scoped>
.page {
  max-width: 1080px;
  margin: 0 auto;
}
:deep(.q-table th),
:deep(.q-table td) {
  padding-inline: 8px;
}
</style>
