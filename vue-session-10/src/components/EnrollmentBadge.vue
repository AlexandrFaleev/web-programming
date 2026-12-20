<template>
  <q-badge
    :color="colors[status]"
    class="text-center"
    style="white-space: normal"
  >
    {{ statuses[status] }}
  </q-badge>
</template>
<script setup>
import { statuses } from '@/constants'
defineProps({ status: { type: String, required: true } })
const colors = { active: 'positive', leave: 'orange-10', expelled: 'negative' }
</script>
