<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Контакты</h1>
      <ContactList :contacts="contacts" />
    </div>
  </q-page>
</template>

<script setup>
import ContactList from '@/components/ContactList.vue'

const contacts = [
  {
    label: 'Почта',
    value: 'aaffaleev@gmail.com',
    icon: 'email',
  },
  {
    label: 'Телефон',
    value: '+7 (999) 123-45-67',
    icon: 'phone',
  },
]
</script>

<style scoped>
.page {
  max-width: 720px;
  margin: 0 auto;
}
</style>
