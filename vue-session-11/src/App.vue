<template>
  <router-view />
</template>
<script setup>
import { useUiStore } from '@/stores/ui'
useUiStore()
</script>
