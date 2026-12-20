<template>
  <q-btn round flat aria-label="Тема" :icon="icons[ui.theme]">
    <q-menu>
      <q-list>
        <q-item
          v-for="(label, key) in labels"
          :key="key"
          clickable
          v-close-popup
          :active="key === ui.theme"
          @click="ui.theme = key"
        >
          <q-item-section avatar><q-icon :name="icons[key]" /></q-item-section>
          <q-item-section>{{ label }}</q-item-section>
        </q-item>
      </q-list>
    </q-menu>
  </q-btn>
</template>
<script setup>
import { useUiStore } from '@/stores/ui'
const ui = useUiStore()
const icons = {
  light: 'light_mode',
  dark: 'dark_mode',
  auto: 'brightness_auto'
}
const labels = { light: 'Светлая', dark: 'Тёмная', auto: 'Как в системе' }
</script>
