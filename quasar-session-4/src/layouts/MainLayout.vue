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
          @click="toggleLeftDrawer"
        />

        <q-toolbar-title>Student Management</q-toolbar-title>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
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
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

const links = [
  { title: 'Студенты', to: '/', icon: 'school' },
  { title: 'О проекте', to: '/about', icon: 'info' },
  { title: 'Контакты', to: '/contacts', icon: 'contact_mail' },
  { title: 'Профиль', to: '/profile', icon: 'person' },
  { title: 'Регистрация', to: '/register', icon: 'person_add' },
  { title: 'Курсы', to: '/courses', icon: 'menu_book' },
]

const leftDrawerOpen = ref(false)

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}
</script>
