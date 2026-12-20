<template>
  <q-select
    outlined
    dense
    v-model="draft.group"
    :options="groups"
    label="Группа"
    :rules="[v => !!v || 'Выберите группу']"
  />
  <q-input
    outlined
    dense
    v-model.number="draft.grade"
    type="number"
    step="any"
    label="Оценка"
    :rules="[v => validGrade(v) || 'Введите число от 0 до 100']"
  />
  <q-input
    outlined
    dense
    v-model="draft.enrollmentDate"
    label="Дата поступления"
    mask="####-##-##"
    placeholder="ГГГГ-ММ-ДД"
    :rules="[
      validDate,
      v =>
        v <= date.formatDate(Date.now(), 'YYYY-MM-DD') ||
        'Дата не может быть в будущем'
    ]"
  >
    <template #append
      ><q-btn flat round dense icon="event" aria-label="Календарь">
        <q-popup-proxy ref="popup" cover
          ><q-date
            v-model="draft.enrollmentDate"
            mask="YYYY-MM-DD"
            @update:model-value="popup.hide()"
        /></q-popup-proxy> </q-btn
    ></template>
  </q-input>
  <div
    >Статус
    <q-option-group v-model="draft.status" :options="options" type="radio" />
  </div>
  <q-input
    v-if="draft.status === 'expelled'"
    outlined
    dense
    v-model.trim="draft.expelledReason"
    label="Причина отчисления"
    :rules="[v => !!v?.trim() || 'Укажите причину отчисления']"
  />
  <q-input
    v-if="draft.status === 'leave'"
    type="date"
    stack-label
    outlined
    dense
    v-model="draft.leaveUntil"
    label="Окончание отпуска"
    reactive-rules
    :rules="[
      validDate,
      v => v > draft.enrollmentDate || 'Укажите дату после поступления'
    ]"
  />
</template>
<script setup>
import { ref } from 'vue'
import { date } from 'quasar'
import { groups, statuses, validGrade } from '@/constants'
const draft = defineModel({ type: Object, required: true })
const popup = ref(null)
const options = Object.entries(statuses).map(([value, label]) => ({
  value,
  label
}))
function validDate(v) {
  const day = new Date(v + 'T00:00:00Z')
  return (
    (!isNaN(day.getTime()) && day.toISOString().slice(0, 10) === v) ||
    'Укажите дату в формате ГГГГ-ММ-ДД'
  )
}
</script>
