<template>
  <q-page padding class="flex flex-center">
    <ProfileCard
      name="Александр Фалеев"
      specialty="Веб-программирование"
      :skills="skills"
      :subscribed="subscribed"
      @toggle-subscribe="subscribed = !subscribed"
    />
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import ProfileCard from '@/components/ProfileCard.vue'

const subscribed = ref(false)
const skills = ['Vue', 'Quasar', 'JavaScript']
</script>
