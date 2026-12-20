<template>
  <q-dialog v-model="open" :persistent="saving" @before-show="reset">
    <q-card class="q-pa-md" style="width: 520px">
      <div class="text-h6 q-mb-md">{{
        student ? 'Редактирование студента' : 'Новый студент'
      }}</div>
      <q-form @submit="save" class="q-gutter-md">
        <q-input
          outlined
          dense
          autofocus
          v-model.trim="draft.name"
          label="Имя"
          :rules="[v => v.trim().length >= 2 || 'Минимум 2 символа']"
        />
        <EnrollmentFields v-model="draft" />
        <div
          v-if="error"
          role="alert"
          class="bg-negative text-white q-pa-sm rounded-borders"
          >{{ error }}</div
        >
        <div class="row justify-end">
          <q-btn flat no-caps label="Отмена" :disable="saving" v-close-popup />
          <q-btn
            no-caps
            color="primary"
            label="Сохранить"
            :loading="saving"
            type="submit"
          />
        </div>
      </q-form>
      <q-inner-loading :showing="saving" />
    </q-card>
  </q-dialog>
</template>
<script setup>
import { ref } from 'vue'
import EnrollmentFields from './EnrollmentFields.vue'
const open = defineModel({ type: Boolean })
const props = defineProps({ student: Object, saving: Boolean, error: String })
const emit = defineEmits(['save'])
const draft = ref({})
function reset() {
  draft.value = {
    name: '',
    grade: null,
    group: '',
    enrollmentDate: '',
    status: 'active',
    expelledReason: '',
    leaveUntil: '',
    ...props.student
  }
}
function save() {
  if (props.saving) return
  const {
    name,
    grade,
    group,
    enrollmentDate,
    status,
    expelledReason,
    leaveUntil
  } = draft.value
  emit('save', {
    name,
    grade: Number(grade),
    group,
    enrollmentDate,
    status,
    expelledReason: status === 'expelled' ? expelledReason : '',
    leaveUntil: status === 'leave' ? leaveUntil : ''
  })
}
</script>
