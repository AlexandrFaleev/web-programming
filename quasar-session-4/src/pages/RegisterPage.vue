<template>
  <q-page padding>
    <div class="page">
      <h1 class="text-h5 q-mt-none q-mb-md">Регистрация</h1>
      <RegisterForm />
    </div>
  </q-page>
</template>

<script setup>
import RegisterForm from '@/components/RegisterForm.vue'
</script>

<style scoped>
.page {
  max-width: 520px;
  margin: 0 auto;
}
</style>
