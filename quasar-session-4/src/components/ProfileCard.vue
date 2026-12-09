<template>
  <q-card flat bordered style="max-width: 420px">
    <q-card-section>
      <div class="text-h6">{{ name }}</div>
      <div class="text-subtitle2 text-grey-7">{{ specialty }}</div>
    </q-card-section>

    <q-card-section class="q-pt-none">
      <div class="q-gutter-sm">
        <q-badge
          v-for="skill in skills"
          :key="skill"
          color="primary"
          :label="skill"
        />
      </div>
    </q-card-section>

    <q-separator />

    <q-card-actions align="right">
      <q-btn
        :color="subscribed ? 'grey-7' : 'primary'"
        :icon="subscribed ? 'check' : 'person_add'"
        :label="subscribed ? 'Вы подписаны' : 'Подписаться'"
        no-caps
        @click="$emit('toggle-subscribe')"
      />
      <q-btn color="secondary" icon="mail" label="Написать" flat no-caps />
    </q-card-actions>
  </q-card>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  specialty: {
    type: String,
    required: true,
  },
  skills: {
    type: Array,
    required: true,
  },
  subscribed: {
    type: Boolean,
    required: true,
  },
})

defineEmits(['toggle-subscribe'])
</script>
