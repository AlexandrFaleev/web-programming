<template>
  <q-layout view="hHh lpR fFf"
    ><q-page-container>
      <q-page padding class="flex flex-center">
        <q-card
          flat
          bordered
          class="q-pa-lg full-width"
          style="max-width: 400px"
        >
          <div class="float-right"><ThemeMenu /></div>
          <q-icon name="school" size="40px" color="primary" />
          <h1 class="text-h5 q-my-md">Вход в журнал</h1>
          <q-form class="q-gutter-md" @submit="submit">
            <q-input
              outlined
              autocomplete="username"
              label="Логин"
              v-model.trim="username"
              :rules="[v => !!v || 'Введите логин']"
            />
            <q-input
              outlined
              autocomplete="current-password"
              type="password"
              label="Пароль"
              v-model="password"
              :rules="[v => !!v || 'Введите пароль']"
            />
            <q-banner
              rounded
              role="alert"
              v-if="auth.error"
              class="bg-negative text-white"
              >{{ auth.error }}</q-banner
            >
            <q-btn
              unelevated
              no-caps
              color="primary"
              type="submit"
              :loading="auth.loading"
              :disable="auth.remaining > 0"
              :label="
                auth.remaining
                  ? 'Повторите через ' + auth.remaining + ' с'
                  : 'Войти'
              "
            />
          </q-form>
        </q-card>
      </q-page> </q-page-container
  ></q-layout>
</template>
<script setup>
import ThemeMenu from '@/components/ThemeMenu.vue'
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const username = ref('')
const password = ref('')
async function submit() {
  if (!(await auth.login(username.value, password.value))) return
  const path = route.query.redirect
  router.replace(
    typeof path === 'string' && path.startsWith('/') && !path.startsWith('//')
      ? path
      : '/students'
  )
}
</script>
