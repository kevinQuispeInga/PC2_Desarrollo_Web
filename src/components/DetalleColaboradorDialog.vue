<template>
  <q-dialog v-model="isOpen" persistent max-width="850px" width="100%">
    <q-card class="detail-card glass-card">
      <q-card-section class="q-pt-md">
        <q-tabs v-model="activeTab" dense align="justify">
          <q-tab name="info" label="Información General" />
          <q-tab name="compras" label="Compras" />
        </q-tabs>
        <q-tab-panels v-model="activeTab" animated class="bg-transparent text-white">
          <q-tab-panel name="info">
            <div>Información de usuario.</div>
          </q-tab-panel>
          <q-tab-panel name="compras">
            <div v-if="loadingCarts">Cargando compras...</div>
            <div v-else>Se encontraron {{ carts.length }} carritos.</div>
          </q-tab-panel>
        </q-tab-panels>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { ref, computed, watch } from 'vue'
import api from '@/services/api'
const props = defineProps({ modelValue: Boolean, user: Object })
const emit = defineEmits(['update:modelValue'])
const activeTab = ref('info')
const carts = ref([])
const loadingCarts = ref(false)
const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
const loadUserCarts = async (id) => {
  loadingCarts.value = true
  try {
    const res = await api.get('/users/' + id + '/carts')
    carts.value = res.data.carts || []
  } finally {
    loadingCarts.value = false
  }
}
watch(() => props.user.id, (id) => { if (id) loadUserCarts(id) }, { immediate: true })
</script>
