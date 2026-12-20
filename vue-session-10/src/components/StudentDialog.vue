<template>
  <q-dialog v-model="open" :persistent="saving" @before-show="reset">
    <q-card class="q-pa-md" style="width: 520px">
      <div class="text-h6 q-mb-md">{{
        student ? 'Редактирование студента' : 'Новый студент'
      }}</div>

      <q-stepper
        v-model="step"
        flat
        animated
        :contracted="$q.screen.lt.sm"
        alternative-labels
      >
        <q-step :name="1" title="Личные данные" icon="person" :done="step > 1">
          <q-form @submit="step = 2">
            <q-input
              outlined
              dense
              autofocus
              v-model.trim="draft.name"
              label="Имя"
              :rules="[v => v.trim().length >= 2 || 'Минимум 2 символа']"
            />
            <q-stepper-navigation
              ><q-btn no-caps color="primary" type="submit" label="Далее"
            /></q-stepper-navigation>
          </q-form>
        </q-step>
        <q-step :name="2" title="Учебные данные" icon="school" :done="step > 2">
          <q-form @submit="step = 3" class="q-gutter-sm">
            <EnrollmentFields v-model="draft" />
            <q-stepper-navigation>
              <q-btn flat no-caps label="Назад" @click="step = 1" />
              <q-btn no-caps color="primary" type="submit" label="Далее" />
            </q-stepper-navigation>
          </q-form>
        </q-step>
        <q-step :name="3" title="Подтверждение" icon="check">
          <div class="text-h6">{{ draft.name }}</div>
          <p>Группа {{ draft.group }} · {{ draft.grade }} из 100</p>
          <p>Дата поступления — {{ draft.enrollmentDate }}</p>
          <p>{{ statuses[draft.status] }}</p>
          <p v-if="draft.status === 'expelled'">{{ draft.expelledReason }}</p>
          <p v-if="draft.status === 'leave'">До {{ draft.leaveUntil }}</p>
          <q-banner
            rounded
            role="alert"
            v-if="error"
            class="bg-negative text-white"
            >{{ error }}</q-banner
          >
          <q-stepper-navigation>
            <q-btn
              flat
              no-caps
              label="Назад"
              :disable="saving"
              @click="step = 2"
            />
            <q-btn
              no-caps
              color="primary"
              label="Сохранить"
              :loading="saving"
              @click="save"
            />
          </q-stepper-navigation>
        </q-step>
      </q-stepper>
      <q-btn flat no-caps label="Отмена" :disable="saving" v-close-popup />
      <q-inner-loading :showing="saving" />
    </q-card>
  </q-dialog>
</template>
<script setup>
import { ref } from 'vue'
import EnrollmentFields from './EnrollmentFields.vue'
import { statuses } from '@/constants'
const step = ref(1)
const open = defineModel({ type: Boolean })
const props = defineProps({ student: Object, saving: Boolean, error: String })
const emit = defineEmits(['save'])
const draft = ref({})
function reset() {
  step.value = 1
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
