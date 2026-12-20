<template>
  <div class="row items-center justify-end"
    ><q-btn
      flat
      dense
      no-caps
      color="primary"
      label="Подробнее"
      :to="{ name: 'student', params: { id: student.id } }"
    />
    <q-btn
      flat
      dense
      round
      icon="remove"
      aria-label="Минус 5"
      :disable="store.busy || student.grade === 0"
      @click="store.setGrade(student.id, student.grade - 5)"
    />
    <q-btn
      flat
      dense
      round
      icon="add"
      aria-label="Плюс 5"
      :disable="store.busy || student.grade === 100"
      @click="store.increaseGrade(student.id)"
    />
    <q-btn
      flat
      dense
      round
      icon="grade"
      aria-label="Изменить оценку"
      title="Изменить оценку"
      :disable="store.busy || !store.loaded"
      @click="$emit('quick', student)"
    />
    <q-btn
      flat
      dense
      round
      icon="edit"
      aria-label="Редактировать"
      :disable="store.busy || !store.loaded"
      @click="$emit('edit', student)"
    />
    <q-btn
      flat
      dense
      round
      color="negative"
      icon="delete"
      aria-label="Удалить"
      :disable="store.busy || !store.loaded"
      @click="$emit('remove', [student])"
    />
  </div>
</template>
<script setup>
import { useStudentsStore } from '@/stores/students'
const store = useStudentsStore()
defineProps({ student: Object })
defineEmits(['edit', 'quick', 'remove'])
</script>
