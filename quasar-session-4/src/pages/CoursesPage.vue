<template>
  <q-page padding>
    <div class="page">
      <CourseGrid :courses="courses" />
    </div>
  </q-page>
</template>

<script setup>
import CourseGrid from '@/components/CourseGrid.vue'

const courses = [
  { title: 'Введение в Vue', category: 'Frontend' },
  { title: 'Компоненты и props', category: 'Frontend' },
  { title: 'Маршрутизация', category: 'Frontend' },
  { title: 'Quasar Layout', category: 'UI' },
  { title: 'Формы и валидация', category: 'UI' },
  { title: 'Адаптивные сетки', category: 'UI' },
]
</script>

<style scoped>
.page {
  max-width: 960px;
  margin: 0 auto;
}
</style>
