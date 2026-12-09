<template>
  <q-card flat bordered class="full-height">
    <q-card-section>
      <div class="text-h6">{{ course.title }}</div>
      <div class="text-subtitle2 text-grey-7">{{ course.category }}</div>
    </q-card-section>
  </q-card>
</template>

<script setup>
defineProps({
  course: {
    type: Object,
    required: true,
  },
})
</script>
