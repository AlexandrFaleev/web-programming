<template>
  <q-page padding>
    <div style="max-width: 800px; margin: auto">
      <h1 class="text-h5 q-mt-none q-mb-md">Успеваемость студентов</h1>
      <StudentStats
        :total="students.length"
        :passed-count="passed"
        :average-label="average"
      />
      <q-btn
        no-caps
        color="primary"
        icon="school"
        label="Список студентов"
        to="/students"
      />
      <q-btn no-caps flat color="primary" label="О проекте" to="/about" />
    </div>
  </q-page>
</template>
<script setup>
import StudentStats from '@/components/StudentStats.vue'
import { students, passed, average } from '@/composables/students'
</script>
