<template>
  <q-dialog v-model="isOpen" persistent max-width="850px" width="100%">
    <q-card class="detail-card glass-card">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6 font-display text-gradient">Detalle del Colaborador</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>
      <q-card-section>
        <div class="text-h6">{{ user.firstName }} {{ user.lastName }}</div>
        <div class="text-subtitle2">{{ user.company?.title }}</div>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { computed } from 'vue'
const props = defineProps({ modelValue: Boolean, user: Object })
const emit = defineEmits(['update:modelValue'])
const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
</script>
