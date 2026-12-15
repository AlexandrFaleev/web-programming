<template>
  <div class="row q-col-gutter-md q-mb-md">
    <div class="col-6 col-sm-3">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ total }}</div>
          <div class="text-caption text-grey-7">Всего</div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-6 col-sm-3">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ passedCount }}</div>
          <div class="text-caption text-grey-7">Сдали</div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-6 col-sm-3">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ failedCount }}</div>
          <div class="text-caption text-grey-7">Не сдали</div>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-6 col-sm-3">
      <q-card flat bordered>
        <q-card-section class="text-center">
          <div class="text-h5">{{ average }}</div>
          <div class="text-caption text-grey-7">Средний балл</div>
        </q-card-section>
      </q-card>
    </div>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students'
const { total, passedCount, failedCount, average } =
  storeToRefs(useStudentsStore())
</script>
