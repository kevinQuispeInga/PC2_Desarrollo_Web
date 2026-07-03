<template>
  <q-page class="q-pa-lg">
    <h1 class="text-h4 text-weight-bold font-display text-gradient q-my-none">Directorio Corporativo</h1>
    <q-card class="glass-card q-pa-none q-mt-lg">
      <q-table :rows="colaboradorStore.colaboradores" :columns="columns" row-key="id" dark flat :loading="loading" />
    </q-card>
  </q-page>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import { useColaboradorStore } from '@/stores/colaboradorStore'
const colaboradorStore = useColaboradorStore()
const loading = ref(false)
const columns = [
  { name: 'fullName', align: 'left', label: 'Nombre Completo', field: row => `${row.firstName} ${row.lastName}` },
  { name: 'age', align: 'center', label: 'Edad', field: 'age' },
  { name: 'gender', align: 'left', label: 'Género', field: 'gender' },
  { name: 'email', align: 'left', label: 'Correo Electrónico', field: 'email' }
]
onMounted(async () => {
  loading.value = true
  await colaboradorStore.cargarTodos()
  loading.value = false
})
</script>
