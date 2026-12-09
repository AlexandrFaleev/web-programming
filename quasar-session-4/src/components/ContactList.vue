<template>
  <q-list bordered separator>
    <q-item v-for="item in contacts" :key="item.label">
      <q-item-section avatar>
        <q-icon :name="item.icon" color="primary" />
      </q-item-section>
      <q-item-section>
        <q-item-label>{{ item.value }}</q-item-label>
        <q-item-label caption>{{ item.label }}</q-item-label>
      </q-item-section>
    </q-item>
  </q-list>
</template>

<script setup>
defineProps({
  contacts: {
    type: Array,
    required: true,
  },
})
</script>
