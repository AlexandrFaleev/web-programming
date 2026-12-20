<template>
  <q-page padding>
    <div style="max-width: 600px; margin: auto">
      <q-btn
        no-caps
        flat
        color="primary"
        icon="arrow_back"
        label="Назад к списку"
        class="q-mb-md"
        @click="router.push('/students')"
      />
      <p v-if="store.loading">Загрузка данных студента…</p>
      <template v-else-if="student">
        <q-card flat bordered>
          <q-tabs v-model="tab" no-caps active-color="primary" mobile-arrows>
            <q-tab name="info" label="Информация" /><q-tab
              name="history"
              label="История изменений"
            /> </q-tabs
          ><q-separator />
          <q-tab-panels v-model="tab" animated>
            <q-tab-panel name="info" class="q-pa-none">
              <q-card-section>
                <div class="text-caption text-grey-7"
                  >Группа {{ student.group }}</div
                >
                <h1 class="text-h5 q-my-sm">{{ student.name }}</h1>
                <p>Дата поступления — {{ student.enrollmentDate }}</p>
                <p>Статус — <EnrollmentBadge :status="student.status" /></p>
                <p v-if="student.status === 'leave'"
                  >Отпуск до {{ student.leaveUntil }}</p
                >
                <p v-if="student.status === 'expelled'"
                  >Причина отчисления — {{ student.expelledReason }}</p
                >
                <div class="row items-center justify-between">
                  <span>Оценка: {{ student.grade }} из 100</span>
                  <q-badge
                    :color="passed ? 'positive' : 'negative'"
                    :label="passed ? 'Сдал' : 'Не сдал'"
                  />
                </div>
                <q-linear-progress
                  class="q-mt-md"
                  rounded
                  size="8px"
                  :value="student.grade / 100"
                  :color="passed ? 'positive' : 'negative'"
                />
              </q-card-section>
              <q-card-actions class="q-px-md q-pb-md">
                <q-btn
                  color="primary"
                  no-caps
                  icon="add"
                  label="Повысить оценку на 5"
                  :loading="store.saving"
                  :disable="store.busy || student.grade >= 100"
                  @click="store.increaseGrade(student.id)"
                /> </q-card-actions
            ></q-tab-panel>
            <q-tab-panel name="history">
              <h2 class="text-h6 q-mt-none">{{ student.name }}</h2>
              <q-list separator>
                <q-item
                  ><q-item-section
                    >Поступление<q-item-label caption>{{
                      student.enrollmentDate
                    }}</q-item-label></q-item-section
                  ></q-item
                >
                <q-item v-for="entry in student.history" :key="entry.time"
                  ><q-item-section
                    >{{ entry.text
                    }}<q-item-label caption>{{
                      new Date(entry.time).toLocaleString('ru-RU')
                    }}</q-item-label></q-item-section
                  ></q-item
                >
              </q-list>
            </q-tab-panel></q-tab-panels
          >
        </q-card>
        <div class="row justify-between q-mt-md">
          <q-btn
            flat
            no-caps
            color="primary"
            icon="chevron_left"
            label="Предыдущий"
            :disable="!previous"
            @click="go(previous)"
          />
          <q-btn
            flat
            no-caps
            color="primary"
            icon-right="chevron_right"
            label="Следующий"
            :disable="!next"
            @click="go(next)"
          />
        </div>
      </template>
      <q-banner
        v-else-if="store.loaded"
        rounded
        class="bg-negative text-white"
        role="alert"
      >
        Студент не найден. Через 3 секунды откроется список студентов.
      </q-banner>
    </div>
  </q-page>
</template>
<script setup>
import EnrollmentBadge from '@/components/EnrollmentBadge.vue'
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useStudentsStore } from '@/stores/students'
import { PASS_GRADE } from '@/constants'
const store = useStudentsStore()
const { orderedStudents } = storeToRefs(store)

const route = useRoute()
const router = useRouter()
const tab = computed({
  get: () => (route.query.tab === 'history' ? 'history' : 'info'),
  set: value => router.replace({ query: { ...route.query, tab: value } })
})
const index = computed(() =>
  orderedStudents.value.findIndex(s => String(s.id) === route.params.id)
)
const student = computed(() => orderedStudents.value[index.value])
const passed = computed(() => student.value?.grade >= PASS_GRADE)
const previous = computed(() => orderedStudents.value[index.value - 1])
const next = computed(() => orderedStudents.value[index.value + 1])
function go(target) {
  if (target) router.push({ name: 'student', params: { id: target.id } })
}
watch(
  [() => route.params.id, student, () => store.loaded, () => store.loading],
  ([id, current], _, onCleanup) => {
    if (!id || current || !store.loaded || store.loading) return
    const timer = setTimeout(() => router.push('/students'), 3000)
    onCleanup(() => clearTimeout(timer))
  },
  { immediate: true }
)
</script>
