<template>
  <q-dialog v-model="isOpen" persistent max-width="850px" width="100%">
    <q-card class="detail-card glass-card">
      <q-card-section class="q-pt-md">
        <q-tabs v-model="activeTab" dense align="justify">
          <q-tab name="info" label="Información General" />
          <q-tab name="compras" label="Compras" />
        </q-tabs>
        <q-tab-panels v-model="activeTab" animated class="bg-transparent">
          <q-tab-panel name="compras">
            <div v-for="cart in carts" :key="cart.id" class="q-mb-md">
              <div>Carrito ID: {{ cart.id }}</div>
              <q-markup-table dark dense>
                <tbody>
                  <tr v-for="prod in cart.products" :key="prod.id">
                    <td>{{ prod.title }}</td>
                    <td>Cant: {{ prod.quantity }}</td>
                    <td>Precio: ${{ prod.price }}</td>
                  </tr>
                </tbody>
              </q-markup-table>
            </div>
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
const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
const loadUserCarts = async (id) => {
  const res = await api.get('/users/' + id + '/carts')
  carts.value = res.data.carts || []
}
watch(() => props.user.id, (id) => { if (id) loadUserCarts(id) }, { immediate: true })
</script>
