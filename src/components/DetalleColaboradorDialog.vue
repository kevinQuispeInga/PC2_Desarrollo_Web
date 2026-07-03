<template>
  <q-dialog v-model="isOpen" persistent max-width="850px" width="100%">
    <q-card class="detail-card glass-card">
      <q-card-section class="row items-center q-pb-none">
        <div class="text-h6 font-display text-gradient">Detalle del Colaborador</div>
        <q-space />
        <q-btn icon="close" flat round dense v-close-popup class="close-btn" />
      </q-card-section>

      <q-card-section class="q-pt-md">
        <!-- Encabezado de perfil rápido -->
        <div class="profile-summary row items-center q-col-gutter-md q-mb-md">
          <div class="col-auto">
            <q-avatar size="80px" class="profile-avatar border-glow">
              <q-img :src="user.image || 'https://cdn.quasar.dev/img/avatar.png'" />
            </q-avatar>
          </div>
          <div class="col">
            <div class="profile-name text-h5 text-weight-bold">{{ user.firstName }} {{ user.lastName }}</div>
            <div class="profile-title text-subtitle1 text-accent">{{ user.company?.title || 'Colaborador' }}</div>
            <div class="profile-company text-subtitle2 text-grey-5">{{ user.company?.name || 'Independiente' }}</div>
          </div>
        </div>

        <!-- Pestañas -->
        <q-tabs
          v-model="activeTab"
          dense
          class="text-grey-5"
          active-color="primary"
          indicator-color="primary"
          align="justify"
          narrow-indicator
        >
          <q-tab name="info" label="Información General" icon="badge" no-caps />
          <q-tab name="compras" label="Compras" icon="shopping_cart" no-caps />
        </q-tabs>

        <q-separator dark class="q-my-sm" />

        <q-tab-panels v-model="activeTab" animated class="bg-transparent text-white">
          <!-- PESTAÑA INFORMACIÓN GENERAL -->
          <q-tab-panel name="info" class="q-pa-none">
            <div class="row q-col-gutter-md q-pt-sm">
              <!-- Datos Personales -->
              <div class="col-12 col-md-6">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="person" size="20px" color="primary" />
                    <span class="text-weight-bold q-ml-sm">Datos Personales</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Edad:</q-item-section>
                      <q-item-section side class="text-white">{{ user.age }} años</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Género:</q-item-section>
                      <q-item-section side class="text-white text-capitalize">{{ user.gender === 'male' ? 'Masculino' : user.gender === 'female' ? 'Femenino' : user.gender }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Email:</q-item-section>
                      <q-item-section side class="text-white font-mono scroll-x">{{ user.email }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Teléfono:</q-item-section>
                      <q-item-section side class="text-white">{{ user.phone }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Cumpleaños:</q-item-section>
                      <q-item-section side class="text-white">{{ user.birthDate }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>

              <!-- Información Laboral -->
              <div class="col-12 col-md-6">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="work" size="20px" color="accent" />
                    <span class="text-weight-bold q-ml-sm">Información Laboral</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Empresa:</q-item-section>
                      <q-item-section side class="text-white">{{ user.company?.name || 'N/A' }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Cargo:</q-item-section>
                      <q-item-section side class="text-white">{{ user.company?.title || 'N/A' }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Departamento:</q-item-section>
                      <q-item-section side class="text-white">{{ user.company?.department || 'N/A' }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Dirección Lab.:</q-item-section>
                      <q-item-section side class="text-white text-right">{{ user.company?.address?.address || 'N/A' }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>

              <!-- Dirección Residencia -->
              <div class="col-12 col-md-6">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="home" size="20px" color="positive" />
                    <span class="text-weight-bold q-ml-sm">Dirección</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Calle:</q-item-section>
                      <q-item-section side class="text-white text-right">{{ user.address?.address }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">País:</q-item-section>
                      <q-item-section side class="text-white">{{ user.address?.country || 'USA' }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Estado:</q-item-section>
                      <q-item-section side class="text-white">{{ user.address?.state }} ({{ user.address?.stateCode }})</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Ciudad:</q-item-section>
                      <q-item-section side class="text-white">{{ user.address?.city }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>

              <!-- Universidad -->
              <div class="col-12 col-md-6">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="school" size="20px" color="warning" />
                    <span class="text-weight-bold q-ml-sm">Universidad</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Institución:</q-item-section>
                      <q-item-section side class="text-white text-right">{{ user.university || 'N/A' }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>

              <!-- Datos del Banco -->
              <div class="col-12 col-md-6">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="credit_card" size="20px" color="info" />
                    <span class="text-weight-bold q-ml-sm">Banco / Financiero</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Tarjeta:</q-item-section>
                      <q-item-section side class="text-white font-mono">{{ user.bank?.cardNumber }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Tipo de Tarjeta:</q-item-section>
                      <q-item-section side class="text-white text-uppercase">{{ user.bank?.cardType }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Moneda Cuenta:</q-item-section>
                      <q-item-section side class="text-white">{{ user.bank?.currency }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Vence:</q-item-section>
                      <q-item-section side class="text-white">{{ user.bank?.cardExpire }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>

              <!-- Datos Físicos -->
              <div class="col-12 col-md-6">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="accessibility" size="20px" color="deep-purple-3" />
                    <span class="text-weight-bold q-ml-sm">Información Física</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Altura:</q-item-section>
                      <q-item-section side class="text-white">{{ user.height }} cm</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Peso:</q-item-section>
                      <q-item-section side class="text-white">{{ user.weight }} kg</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Color de Ojos:</q-item-section>
                      <q-item-section side class="text-white text-capitalize">{{ user.eyeColor }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Cabello:</q-item-section>
                      <q-item-section side class="text-white text-capitalize">{{ user.hair?.color }}, {{ user.hair?.type }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Grupo Sanguíneo:</q-item-section>
                      <q-item-section side class="text-white">{{ user.bloodGroup }}</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>

              <!-- Criptomonedas -->
              <div class="col-12">
                <q-card class="info-section-card">
                  <div class="section-title-row">
                    <q-icon name="currency_bitcoin" size="20px" color="amber-8" />
                    <span class="text-weight-bold q-ml-sm">Criptomonedas</span>
                  </div>
                  <q-list dense dark class="info-list">
                    <q-item>
                      <q-item-section class="text-grey-5">Billetera Crypto:</q-item-section>
                      <q-item-section side class="text-white font-mono scroll-x">{{ user.crypto?.address }}</q-item-section>
                    </q-item>
                    <q-item>
                      <q-item-section class="text-grey-5">Moneda / Red:</q-item-section>
                      <q-item-section side class="text-white">{{ user.crypto?.coin }} ({{ user.crypto?.network }})</q-item-section>
                    </q-item>
                  </q-list>
                </q-card>
              </div>
            </div>
          </q-tab-panel>

          <!-- PESTAÑA COMPRAS -->
          <q-tab-panel name="compras" class="q-pa-none">
            <div v-if="loadingCarts" class="row justify-center items-center q-py-xl">
              <q-spinner-dots size="40px" color="primary" />
              <div class="q-ml-md text-grey-5">Cargando historial de compras...</div>
            </div>

            <div v-else-if="carts.length === 0" class="empty-state text-center q-py-xl">
              <q-icon name="shopping_bag" size="64px" color="grey-7" class="q-mb-md" />
              <div class="text-h6 text-grey-5">Sin Compras</div>
              <div class="text-body2 text-grey-6">Este colaborador no registra carritos de compra asociados.</div>
            </div>

            <div v-else class="carts-container q-pt-md">
              <div v-for="(cart, idx) in carts" :key="cart.id" class="cart-box q-mb-lg">
                <div class="cart-header row items-center justify-between q-mb-sm">
                  <div class="text-subtitle1 text-weight-bold">
                    <q-icon name="shopping_cart" color="primary" class="q-mr-xs" />
                    Carrito #{{ idx + 1 }} <span class="text-grey-6 font-mono text-caption q-ml-sm">(ID: {{ cart.id }})</span>
                  </div>
                  <q-badge color="primary" class="text-weight-bold q-px-md q-py-xs">
                    Total Carrito: ${{ cart.total?.toFixed(2) }}
                  </q-badge>
                </div>

                <q-card class="table-card glass-card">
                  <q-markup-table dark dense flat class="products-table">
                    <thead>
                      <tr>
                        <th class="text-left">Producto</th>
                        <th class="text-right">Cantidad</th>
                        <th class="text-right">Precio Unitario</th>
                        <th class="text-right">Subtotal</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="prod in cart.products" :key="prod.id">
                        <td class="text-left font-body">
                          <div class="row items-center no-wrap">
                            <q-avatar size="24px" class="q-mr-xs" square>
                              <img :src="prod.thumbnail" v-if="prod.thumbnail">
                              <q-icon name="image" v-else size="16px" />
                            </q-avatar>
                            <span class="product-title text-ellipsis">{{ prod.title }}</span>
                          </div>
                        </td>
                        <td class="text-right font-mono">{{ prod.quantity }}</td>
                        <td class="text-right font-mono">${{ prod.price?.toFixed(2) }}</td>
                        <td class="text-right font-mono text-accent">${{ prod.total?.toFixed(2) }}</td>
                      </tr>
                    </tbody>
                  </q-markup-table>
                </q-card>
                <div class="row justify-end q-mt-sm text-caption text-grey-5">
                  Productos distintos: {{ cart.totalProducts }} | Cantidad de artículos: {{ cart.totalQuantity }}
                </div>
              </div>

              <!-- Resumen acumulado de todos los carritos -->
              <div class="totals-summary-box q-pa-md q-mt-md">
                <div class="row justify-between items-center">
                  <span class="text-subtitle1 text-weight-bold">Resumen Acumulado de Compras</span>
                  <div class="row items-center gap-md">
                    <div class="text-right">
                      <div class="text-caption text-grey-5">Total de Artículos:</div>
                      <div class="text-subtitle2 font-mono">{{ totalArticles }}</div>
                    </div>
                    <q-separator vertical dark class="q-mx-sm" />
                    <div class="text-right">
                      <div class="text-caption text-grey-5 text-weight-bold text-accent">Total General Gastado:</div>
                      <div class="text-h6 text-accent font-mono text-weight-bold">${{ grandTotal?.toFixed(2) }}</div>
                    </div>
                  </div>
                </div>
              </div>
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

const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  user: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update:modelValue'])

const isOpen = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const activeTab = ref('info')
const carts = ref([])
const loadingCarts = ref(false)

const loadUserCarts = async (userId) => {
  if (!userId) return
  loadingCarts.value = true
  carts.value = []
  try {
    const response = await api.get(`/users/${userId}/carts`)
    carts.value = response.data.carts || []
  } catch (error) {
    console.error('Error cargando carritos del usuario:', error)
  } finally {
    loadingCarts.value = false
  }
}

// Totales acumulados
const totalArticles = computed(() => {
  return carts.value.reduce((sum, cart) => sum + (cart.totalQuantity || 0), 0)
})

const grandTotal = computed(() => {
  return carts.value.reduce((sum, cart) => sum + (cart.total || 0), 0)
})

watch(() => props.user.id, (newId) => {
  if (newId) {
    activeTab.value = 'info'
    loadUserCarts(newId)
  }
}, { immediate: true })
</script>

<style scoped>
.detail-card {
  min-height: 500px;
  background: var(--color-surface-solid) !important;
  border: 1px solid var(--color-border);
  color: #fff;
  max-width: 850px;
  border-radius: var(--radius-lg);
}

.close-btn {
  color: var(--color-text-secondary);
}
.close-btn:hover {
  color: #fff;
}

.profile-avatar {
  background: rgba(124, 58, 237, 0.15);
  border: 2px solid var(--color-border);
  padding: 4px;
}

.border-glow {
  box-shadow: 0 0 15px rgba(124, 58, 237, 0.3);
}

.profile-name {
  color: var(--color-text);
  line-height: 1.2;
}

.info-section-card {
  background: rgba(13, 18, 37, 0.4);
  border: 1px solid rgba(124, 58, 237, 0.15);
  border-radius: var(--radius-md);
  padding: 14px;
  height: 100%;
}

.section-title-row {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  border-bottom: 1px solid rgba(124, 58, 237, 0.1);
  padding-bottom: 6px;
}

.info-list {
  padding: 0;
}

.info-list .q-item {
  padding: 6px 0;
  min-height: 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
}
.info-list .q-item:last-child {
  border-bottom: none;
}

.scroll-x {
  overflow-x: auto;
  max-width: 100%;
}

.cart-box {
  border: 1px solid rgba(124, 58, 237, 0.2);
  border-radius: var(--radius-md);
  padding: 12px;
  background: rgba(13, 18, 37, 0.3);
}

.table-card {
  border: 1px solid rgba(255, 255, 255, 0.05);
  overflow: hidden;
}

.products-table {
  background: transparent !important;
}

.products-table th {
  color: var(--color-text-muted);
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
}

.products-table td {
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
  font-size: 0.85rem;
}

.product-title {
  max-width: 250px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.totals-summary-box {
  border-radius: var(--radius-md);
  border: 1px dashed var(--color-border);
  background: rgba(124, 58, 237, 0.06);
}

.text-ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.gap-md {
  gap: 16px;
}
</style>
