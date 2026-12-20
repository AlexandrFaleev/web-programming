<template>
  <q-page padding>
    <div style="max-width: 800px; margin: auto">
      <h1 class="text-h5 q-mt-none q-mb-md">О проекте</h1>
      <p
        >Учебный журнал на Vue, Quasar и Vue Router. Здесь можно найти студента
        по имени, изменить оценку и посмотреть статистику группы.</p
      >
      <p
        >Для зачёта нужно набрать не менее {{ PASS_GRADE }} баллов из 100.
        Список студентов хранится на JSON Server, а каталог книг сохраняется в
        браузере.</p
      >
      <router-link to="/">На главную</router-link>
    </div>
  </q-page>
</template>
<script setup>
import { PASS_GRADE } from '@/constants'
</script>
