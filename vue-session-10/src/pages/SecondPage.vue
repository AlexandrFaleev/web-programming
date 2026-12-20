<template>
  <q-page padding
    ><div style="max-width: 800px; margin: auto">
      <div class="row items-center justify-between q-mb-md"
        ><h1 class="text-h5 q-ma-none">Каталог книг</h1>
        <q-btn no-caps color="primary" icon="add" label="Добавить" @click="add"
      /></div>
      <q-input
        v-model="search"
        outlined
        dense
        clearable
        class="q-mb-md"
        label="Поиск по названию или жанру"
        ><template #prepend><q-icon name="search" /></template
      ></q-input>
      <q-table
        :grid="$q.screen.xs"
        flat
        bordered
        row-key="id"
        :rows="books"
        :columns="columns"
        :filter="search || ''"
        :filter-method="filterBooks"
        no-data-label="Каталог пуст"
        no-results-label="Ничего не найдено"
      >
        <template #body-cell-read="p"
          ><q-td :props="p"
            ><q-checkbox
              v-model="p.row.read"
              :aria-label="'Прочитана: ' + p.row.name" /></q-td
        ></template>
        <template #body-cell-actions="p"
          ><q-td :props="p"
            ><q-btn
              flat
              dense
              round
              color="negative"
              icon="delete"
              aria-label="Удалить"
              @click="remove(p.row)" /></q-td
        ></template>
        <template #item="{ row }"
          ><q-item class="full-width"
            ><q-item-section
              ><q-item-label>{{ row.name }}</q-item-label
              ><q-item-label caption
                >{{ row.genre }} · {{ row.pages }} стр.</q-item-label
              ></q-item-section
            ><q-item-section side
              ><q-checkbox
                v-model="row.read"
                aria-label="Прочитана" /></q-item-section
            ><q-item-section side
              ><q-btn
                flat
                round
                icon="delete"
                aria-label="Удалить"
                @click="remove(row)" /></q-item-section></q-item></template
      ></q-table>
      <q-dialog v-model="open"
        ><q-card style="width: 420px" class="q-pa-md">
          <q-form class="q-gutter-md" @submit="save">
            <div class="text-h6">Новая книга</div>
            <q-input
              autofocus
              dense
              outlined
              label="Название"
              v-model.trim="draft.name"
              lazy-rules
              :rules="[required]"
            />
            <q-input
              dense
              outlined
              label="Жанр"
              v-model.trim="draft.genre"
              lazy-rules
              :rules="[required]"
            />
            <q-input
              dense
              outlined
              label="Страниц"
              type="number"
              step="any"
              v-model.number="draft.pages"
              lazy-rules
              :rules="[
                v =>
                  (Number.isSafeInteger(v) && v > 0) ||
                  'Введите целое положительное число'
              ]"
            />
            <div class="row justify-end"
              ><q-btn flat no-caps label="Отмена" v-close-popup /><q-btn
                color="primary"
                no-caps
                label="Сохранить"
                type="submit"
            /></div> </q-form></q-card
      ></q-dialog> </div
  ></q-page>
</template>
<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useLocalStorage } from '@/composables/useLocalStorage'
const $q = useQuasar()
const books = useLocalStorage('session8-books', [
  { id: 1, name: 'Маленький принц', genre: 'Сказка', pages: 96, read: false },
  {
    id: 2,
    name: 'Таинственный остров',
    genre: 'Приключения',
    pages: 640,
    read: true
  }
])
const columns = [
  {
    name: 'name',
    label: 'Название',
    field: 'name',
    align: 'left',
    sortable: true
  },
  {
    name: 'genre',
    label: 'Жанр',
    field: 'genre',
    align: 'left',
    sortable: true
  },
  { name: 'pages', label: 'Страниц', field: 'pages', sortable: true },
  {
    name: 'read',
    label: 'Прочитана',
    field: 'read',
    align: 'center',
    sortable: true
  },
  { name: 'actions', label: '', field: 'id' }
]
const search = ref('')
const draft = ref({})
const open = ref(false)
const required = v => !!v?.trim() || 'Заполните поле'
function filterBooks(rows, term) {
  const query = term.trim().toLowerCase()
  return rows.filter(b =>
    [b.name, b.genre].some(v => v.toLowerCase().includes(query))
  )
}
function add() {
  draft.value = { name: '', genre: '', pages: null }
  open.value = true
}
function save() {
  const id = books.value.reduce((max, b) => Math.max(max, b.id), 0) + 1
  books.value.push({ ...draft.value, id, read: false })
  open.value = false
  $q.notify({ type: 'positive', message: 'Книга добавлена' })
}
function remove(book) {
  $q.dialog({
    title: 'Удалить книгу?',
    message: book.name,
    cancel: true,
    ok: 'Удалить'
  }).onOk(() => {
    books.value = books.value.filter(b => b.id !== book.id)
    $q.notify({ type: 'positive', message: 'Книга удалена' })
  })
}
</script>
