<template>
  <q-item>
    <q-item-section>
      <q-item-label>{{ student.name }}</q-item-label>
    </q-item-section>
    <q-item-section side>
      <q-badge
        :color="student.grade >= passGrade ? 'positive' : 'negative'"
        :label="student.grade"
      />
    </q-item-section>
    <q-item-section side>
      <div class="row no-wrap items-center">
        <q-btn
          flat
          dense
          round
          icon="remove"
          aria-label="Минус 5"
          @click="$emit('change-grade', student, -5)"
        />
        <q-btn
          flat
          dense
          round
          icon="add"
          aria-label="Плюс 5"
          @click="$emit('change-grade', student, 5)"
        />
        <q-btn
          flat
          dense
          round
          color="negative"
          icon="delete"
          aria-label="Удалить"
          @click="$emit('remove', student.id)"
        />
      </div>
    </q-item-section>
  </q-item>
</template>

<script setup>
defineProps({
  student: {
    type: Object,
    required: true,
  },
  passGrade: {
    type: Number,
    required: true,
  },
})

defineEmits(['change-grade', 'remove'])
</script>
