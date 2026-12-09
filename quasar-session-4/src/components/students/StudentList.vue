<template>
  <div>
    <q-input
      v-model="searchModel"
      label="Поиск по имени"
      outlined
      dense
      clearable
      class="q-mb-md"
    >
      <template v-slot:prepend>
        <q-icon name="search" />
      </template>
    </q-input>

    <q-list v-if="students.length" bordered separator>
      <StudentListItem
        v-for="student in students"
        :key="student.id"
        :student="student"
        :pass-grade="passGrade"
        @change-grade="(s, delta) => $emit('change-grade', s, delta)"
        @remove="(id) => $emit('remove', id)"
      />
    </q-list>

    <q-banner v-else rounded class="bg-grey-2 text-grey-8">
      {{ emptyMessage }}
    </q-banner>
  </div>
</template>

<script setup>
import StudentListItem from '@/components/students/StudentListItem.vue'

defineProps({
  students: {
    type: Array,
    required: true,
  },
  passGrade: {
    type: Number,
    required: true,
  },
  emptyMessage: {
    type: String,
    required: true,
  },
})

defineEmits(['change-grade', 'remove'])

const searchModel = defineModel('search', { type: String, default: '' })
</script>
