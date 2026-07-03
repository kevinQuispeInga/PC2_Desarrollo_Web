<template>
  <q-dialog v-model="isOpen" persistent max-width="850px" width="100%">
    <q-card class="detail-card glass-card">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6 font-display text-gradient">Detalle del Colaborador</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup />
      </q-card-section>
      <q-card-section class="q-pt-md">
        <div class="profile-summary row items-center q-col-gutter-md q-mb-md">
          <div class="col-auto">
            <q-avatar size="80px"><q-img :src="user.image" /></q-avatar>
          </div>
          <div class="col">
            <div class="profile-name text-h5 text-weight-bold">{{ user.firstName }} {{ user.lastName }}</div>
            <div class="profile-title text-subtitle1 text-accent">{{ user.company?.title }}</div>
          </div>
        </div>
        <q-tabs v-model="activeTab" dense align="justify">
          <q-tab name="info" label="Información General" />
          <q-tab name="compras" label="Compras" />
        </q-tabs>
        <q-tab-panels v-model="activeTab" animated class="bg-transparent text-white">
          <q-tab-panel name="info">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <div>Datos Personales: {{ user.age }} años, {{ user.gender }}, {{ user.email }}</div>
                <div>Banco: {{ user.bank?.cardNumber }}</div>
              </div>
              <div class="col-12 col-md-6">
                <div>Dirección: {{ user.address?.address }}, {{ user.address?.country }}</div>
                <div>Física: {{ user.height }} cm, {{ user.weight }} kg, {{ user.bloodGroup }}</div>
              </div>
            </div>
          </q-tab-panel>
          <q-tab-panel name="compras">
            <div>Compras no implementadas aún.</div>
          </q-tab-panel>
        </q-tab-panels>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { ref, computed } from 'vue'
const props = defineProps({ modelValue: Boolean, user: Object })
const emit = defineEmits(['update:modelValue'])
const activeTab = ref('info')
const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
</script>
