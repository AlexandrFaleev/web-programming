<template>
  <q-page padding>
    <div style="max-width: 800px; margin: auto">
      <h1 class="text-h5 q-mt-none q-mb-md">Успеваемость студентов</h1>
      <template v-if="store.loaded">
        <StudentStats />
        <q-card flat bordered class="q-mb-md">
          <q-card-section class="row items-center q-gutter-sm">
            <q-icon name="emoji_events" color="amber-8" size="28px" />
            <div class="col">
              <div class="text-caption text-grey-7">Лучший студент</div>
              <div v-if="bestStudent" class="text-h6"
                >{{ bestStudent.name }} · {{ bestStudent.grade }} из 100</div
              >
              <div v-else>Список студентов пуст</div>
            </div>
            <q-btn
              v-if="bestStudent"
              no-caps
              flat
              color="primary"
              label="Подробнее"
              :to="{ name: 'student', params: { id: bestStudent.id } }"
            />
          </q-card-section>
        </q-card>
      </template>
      <p v-else-if="store.loading">Загрузка статистики…</p>
      <q-btn
        no-caps
        color="primary"
        icon="school"
        label="Список студентов"
        to="/students"
      />
      <q-btn no-caps flat color="primary" label="О проекте" to="/about" />
    </div>
  </q-page>
</template>
<script setup>
import StudentStats from '@/components/StudentStats.vue'
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students'
const store = useStudentsStore()
const { bestStudent } = storeToRefs(store)
</script>
