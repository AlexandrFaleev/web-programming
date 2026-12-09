<template>
  <q-card flat bordered class="q-mb-md">
    <q-card-section>
      <q-form
        ref="formRef"
        class="row q-col-gutter-md"
        @submit="onSubmit"
        @reset="onReset"
      >
        <div class="col-12 col-sm-5">
          <q-input
            v-model="name"
            label="Имя"
            outlined
            dense
            lazy-rules
            :rules="nameRules"
          />
        </div>
        <div class="col-12 col-sm-3">
          <q-input
            v-model.number="grade"
            type="number"
            label="Оценка"
            outlined
            dense
            lazy-rules
            :rules="gradeRules"
          />
        </div>
        <div class="col-12 col-sm-4 q-gutter-sm">
          <q-btn type="submit" color="primary" label="Добавить" no-caps />
          <q-btn type="reset" flat label="Очистить" no-caps />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { ref, nextTick } from 'vue'

const emit = defineEmits(['add'])

const formRef = ref(null)
const name = ref('')
const grade = ref(null)

const nameRules = [
  (val) => (val && val.trim().length >= 2) || 'Имя: минимум 2 символа',
]

const gradeRules = [
  (val) =>
    (val !== null && val !== '' && val >= 0 && val <= 100) ||
    'Оценка: число от 0 до 100',
]

function onReset() {
  name.value = ''
  grade.value = null
}

function onSubmit() {
  emit('add', {
    name: name.value.trim(),
    grade: grade.value,
  })
  onReset()
  nextTick(() => formRef.value.resetValidation())
}
</script>
