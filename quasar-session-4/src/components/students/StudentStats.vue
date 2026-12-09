<template>
  <div class="row q-col-gutter-md q-mb-md">
    <div class="col-4">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ total }}</div>
          <div class="text-caption text-grey-7">Всего</div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-4">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ passedCount }}</div>
          <div class="text-caption text-grey-7">Сдали</div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-4">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ averageLabel }}</div>
          <div class="text-caption text-grey-7">Средний балл</div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script setup>
defineProps({
  total: {
    type: Number,
    required: true,
  },
  passedCount: {
    type: Number,
    required: true,
  },
  averageLabel: {
    type: String,
    required: true,
  },
})
</script>
