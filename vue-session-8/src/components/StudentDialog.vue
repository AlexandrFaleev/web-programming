<template>
  <q-dialog v-model="open" :persistent="saving" @before-show="reset">
    <q-card style="width: 420px" class="q-pa-md">
      <q-form @submit="save" class="q-gutter-md">
        <div class="text-h6">{{
          student ? 'Редактирование студента' : 'Новый студент'
        }}</div>
        <q-input
          :disable="saving"
          outlined
          dense
          autofocus
          v-model.trim="draft.name"
          label="Имя"
          lazy-rules
          :rules="[v => v.trim().length >= 2 || 'Минимум 2 символа']"
        />
        <q-input
          :disable="saving"
          outlined
          dense
          v-model.trim="draft.group"
          label="Группа"
          lazy-rules
          :rules="[v => !!v.trim() || 'Введите группу']"
        />
        <q-input
          :disable="saving"
          outlined
          dense
          v-model.number="draft.grade"
          label="Оценка"
          type="number"
          step="any"
          lazy-rules
          :rules="[v => validGrade(v) || 'Введите число от 0 до 100']"
        />
        <div v-if="error" role="alert" class="text-negative">{{ error }}</div>
        <div class="row justify-end"
          ><q-btn
            flat
            no-caps
            label="Отмена"
            :disable="saving"
            v-close-popup /><q-btn
            no-caps
            color="primary"
            label="Сохранить"
            :loading="saving"
            type="submit"
        /></div> </q-form></q-card
  ></q-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { validGrade } from '@/constants'
const open = defineModel({ type: Boolean })
const props = defineProps({ student: Object, saving: Boolean, error: String })
const emit = defineEmits(['save'])
const draft = ref({})
function reset() {
  draft.value = props.student
    ? { ...props.student }
    : { name: '', group: '', grade: null }
}
function save() {
  const { name, group, grade } = draft.value
  emit('save', { name, group, grade })
}
</script>
