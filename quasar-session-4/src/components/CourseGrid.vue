<template>
  <div>
    <h1 class="text-h5 q-mt-none q-mb-md">Курсы ({{ courses.length }})</h1>

    <div class="row q-col-gutter-md">
      <div
        v-for="course in courses"
        :key="course.title"
        class="col-12 col-sm-6 col-md-4"
      >
        <CourseCard :course="course" />
      </div>
    </div>
  </div>
</template>

<script setup>
import CourseCard from '@/components/CourseCard.vue'

defineProps({
  courses: {
    type: Array,
    required: true,
  },
})
</script>
