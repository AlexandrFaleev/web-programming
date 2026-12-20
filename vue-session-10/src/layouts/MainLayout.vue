<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn
          flat
          dense
          round
          icon="menu"
          aria-label="Меню"
          @click="toggleLeftDrawer" />

        <q-toolbar-title v-if="$q.screen.gt.xs"
          >Журнал студентов</q-toolbar-title
        ><q-space v-else /><ThemeMenu />
        <template v-if="auth.isAuthenticated"
          ><span>{{ auth.user.name }}</span>
          <q-btn
            flat
            no-caps
            icon="logout"
            aria-label="Выйти"
            :label="$q.screen.xs ? undefined : 'Выйти'"
            @click="logout" /></template
      ></q-toolbar>
    </q-header>

    <q-drawer
      v-model="leftDrawerOpen"
      show-if-above
      :width="220"
      :breakpoint="1199"
      bordered
    >
      <q-list>
        <q-item-label header>Меню</q-item-label>

        <q-item
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          exact
          clickable
        >
          <q-item-section avatar>
            <q-icon :name="link.icon" />
          </q-item-section>
          <q-item-section>{{ link.title }}</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <q-linear-progress
        v-if="store.loading"
        indeterminate
        aria-label="Загрузка студентов"
      />
      <q-banner v-if="store.error" class="bg-negative text-white" role="alert">
        {{ store.error }}
        <template #action
          ><q-btn
            flat
            no-caps
            label="Обновить данные"
            :disable="store.busy"
            @click="store.loadStudents()"
        /></template>
      </q-banner>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import ThemeMenu from '@/components/ThemeMenu.vue'
import { onMounted, ref } from 'vue'
import { useStudentsStore } from '@/stores/students'

import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
const auth = useAuthStore()
const router = useRouter()
function logout() {
  auth.logout()
  router.replace({ name: 'login' })
}
const store = useStudentsStore()
onMounted(() => store.loadStudents())

const links = [
  { title: 'Главная', to: '/', icon: 'home' },
  { title: 'Студенты', to: '/students', icon: 'school' },
  { title: 'Каталог книг', to: '/books', icon: 'menu_book' },
  { title: 'О проекте', to: '/about', icon: 'info' }
]
const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
