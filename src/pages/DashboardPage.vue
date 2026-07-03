<template>
  <q-page class="q-pa-lg">
    <h1 class="text-h4 text-weight-bold font-display text-gradient q-my-none">Dashboard General</h1>
    <div class="row q-col-gutter-md q-mt-lg">
      <div class="col-12 col-sm-6">
        <q-card class="stat-card glass-card q-pa-md">
          <div>Total Colaboradores: {{ colaboradorStore.colaboradores.length }}</div>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
<script setup>
import { onMounted } from 'vue'
import { useColaboradorStore } from '@/stores/colaboradorStore'
const colaboradorStore = useColaboradorStore()
onMounted(async () => {
  await colaboradorStore.cargarTodos()
})
</script>
