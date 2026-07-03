<template>
  <q-page class="q-pa-lg">
    <!-- Header -->
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h1 class="text-h4 text-weight-bold font-display text-gradient q-my-none">Directorio Corporativo</h1>
        <p class="text-grey-5 q-mt-xs q-mb-none font-body">Consulta, filtra y compara la información de los colaboradores.</p>
      </div>
      
      <!-- Comparison Sticky Banner -->
      <div v-if="colaboradorStore.selectedForComparison.length > 0" class="comparison-banner row items-center q-pa-sm q-px-md shadow-glow">
        <q-icon name="compare_arrows" color="accent" size="24px" class="q-mr-sm" />
        <span class="text-subtitle2 text-white">
          {{ colaboradorStore.selectedForComparison.length }}/2 colaboradores seleccionados
        </span>
        <q-btn
          flat
          label="Limpiar"
          size="sm"
          color="grey-4"
          class="q-ml-md"
          @click="colaboradorStore.clearComparison()"
        />
        <q-btn
          label="Comparar"
          size="sm"
          color="accent"
          unelevated
          class="q-ml-sm text-weight-bold"
          to="/comparador"
          :disabled="colaboradorStore.selectedForComparison.length < 2"
        />
      </div>
    </div>

    <!-- Search and Filters Panel -->
    <q-card class="glass-card q-mb-lg q-pa-md">
      <div class="row q-col-gutter-md items-center">
        <!-- Search input (Pregunta 2) -->
        <div class="col-12 col-md-8">
          <q-input
            v-model="searchText"
            placeholder="Buscar colaborador por nombre o apellido..."
            dark
            outlined
            dense
            clearable
            @update:model-value="onSearchInput"
          >
            <template v-slot:prepend>
              <q-icon name="search" color="primary" />
            </template>
          </q-input>
        </div>

        <!-- Toggle Filters Button -->
        <div class="col-12 col-md-4 text-right">
          <q-btn
            :label="showFilters ? 'Ocultar Filtros' : 'Mostrar Filtros'"
            :icon="showFilters ? 'expand_less' : 'tune'"
            color="primary"
            flat
            no-caps
            class="full-width-mobile"
            @click="showFilters = !showFilters"
          />
        </div>
      </div>

      <!-- Advanced Combined Filters (Pregunta 7) -->
      <q-slide-transition>
        <div v-show="showFilters" class="q-mt-lg border-top-glow q-pt-md">
          <div class="row q-col-gutter-md">
            <!-- Gender Filter -->
            <div class="col-12 col-sm-6 col-md-3">
              <q-select
                v-model="filters.gender"
                :options="genderOptions"
                label="Género"
                dark
                outlined
                dense
                emit-value
                map-options
              />
            </div>

            <!-- Company Filter -->
            <div class="col-12 col-sm-6 col-md-3">
              <q-select
                v-model="filters.company"
                :options="companyOptions"
                label="Empresa"
                dark
                outlined
                dense
                clearable
                use-input
                input-debounce="0"
                @filter="filterCompanyFn"
              />
            </div>

            <!-- Country Filter -->
            <div class="col-12 col-sm-6 col-md-3">
              <q-select
                v-model="filters.country"
                :options="countryOptions"
                label="País"
                dark
                outlined
                dense
                clearable
              />
            </div>

            <!-- City Filter -->
            <div class="col-12 col-sm-6 col-md-3">
              <q-select
                v-model="filters.city"
                :options="cityOptions"
                label="Ciudad"
                dark
                outlined
                dense
                clearable
                use-input
                input-debounce="0"
                @filter="filterCityFn"
              />
            </div>

            <!-- Age Slider -->
            <div class="col-12 col-md-6 q-px-md">
              <div class="text-caption text-grey-5 q-mb-xs">Rango de Edad: {{ filters.age.min }} - {{ filters.age.max }} años</div>
              <q-range
                v-model="filters.age"
                :min="18"
                :max="80"
                color="accent"
                label-always
                dark
              />
            </div>

            <!-- Reset Filters -->
            <div class="col-12 col-md-6 row items-end justify-end">
              <q-btn
                label="Restablecer Filtros"
                color="negative"
                flat
                no-caps
                @click="resetFilters"
              />
            </div>
          </div>
        </div>
      </q-slide-transition>
    </q-card>

    <!-- Collaborators Table (Pregunta 1) -->
    <q-card class="glass-card q-pa-none table-container">
      <q-table
        :rows="filteredColaboradores"
        :columns="columns"
        row-key="id"
        dark
        flat
        :loading="loading"
        :pagination="pagination"
        class="custom-table"
        no-data-label="No se encontraron colaboradores que coincidan con la búsqueda o filtros."
      >
        <!-- Custom Collaborator Column (Photo + Name) -->
        <template v-slot:body-cell-fullName="props">
          <q-td :props="props">
            <div class="row items-center no-wrap">
              <q-avatar size="36px" class="q-mr-md table-avatar">
                <q-img :src="props.row.image || 'https://cdn.quasar.dev/img/avatar.png'" />
              </q-avatar>
              <div class="text-weight-medium text-white font-body">
                {{ props.row.firstName }} {{ props.row.lastName }}
              </div>
            </div>
          </q-td>
        </template>

        <!-- Custom Gender Slot -->
        <template v-slot:body-cell-gender="props">
          <q-td :props="props" class="text-capitalize">
            <q-icon
              :name="props.row.gender === 'male' ? 'male' : 'female'"
              :color="props.row.gender === 'male' ? 'blue-4' : 'pink-4'"
              size="18px"
              class="q-mr-xs"
            />
            {{ props.row.gender === 'male' ? 'Masculino' : props.row.gender === 'female' ? 'Femenino' : props.row.gender }}
          </q-td>
        </template>

        <!-- Custom Company + Title Info Slot -->
        <template v-slot:body-cell-companyInfo="props">
          <q-td :props="props">
            <div class="text-white text-weight-medium">{{ props.row.company?.name || 'N/A' }}</div>
            <div class="text-caption text-grey-5">{{ props.row.company?.title || 'N/A' }}</div>
          </q-td>
        </template>

        <!-- Custom Location Info Slot (País + Ciudad) -->
        <template v-slot:body-cell-locationInfo="props">
          <q-td :props="props">
            <div class="text-white text-weight-medium">{{ props.row.address?.country || 'USA' }}</div>
            <div class="text-caption text-grey-5">{{ props.row.address?.city || 'N/A' }}</div>
          </q-td>
        </template>

        <!-- Custom Actions Slot -->
        <template v-slot:body-cell-actions="props">
          <q-td :props="props" class="row items-center gap-xs no-wrap">
            <!-- View Detail Action (Pregunta 3) -->
            <q-btn
              flat
              round
              dense
              icon="visibility"
              color="primary"
              @click="openDetails(props.row)"
            >
              <q-tooltip>Ver Detalle</q-tooltip>
            </q-btn>

            <!-- Toggle Comparison Checkbox / Icon (Pregunta 8) -->
            <q-btn
              flat
              round
              dense
              :icon="isUserSelectedForComparison(props.row) ? 'check_circle' : 'compare_arrows'"
              :color="isUserSelectedForComparison(props.row) ? 'accent' : 'grey-5'"
              @click="toggleComparison(props.row)"
            >
              <q-tooltip>{{ isUserSelectedForComparison(props.row) ? 'Quitar de la comparación' : 'Agregar a la comparación' }}</q-tooltip>
            </q-btn>
          </q-td>
        </template>

        <!-- Custom Loading Overlay -->
        <template v-slot:loading>
          <q-inner-loading showing dark color="primary">
            <q-spinner-gears size="50px" color="primary" />
            <div class="q-mt-sm text-grey-5">Cargando directorio...</div>
          </q-inner-loading>
        </template>
      </q-table>
    </q-card>

    <!-- Details Dialog Component -->
    <DetalleColaboradorDialog
      v-if="selectedUser"
      v-model="detailDialogOpen"
      :user="selectedUser"
    />
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useColaboradorStore } from '@/stores/colaboradorStore'
import DetalleColaboradorDialog from '@/components/DetalleColaboradorDialog.vue'
import api from '@/services/api'

const colaboradorStore = useColaboradorStore()

// State
const searchText = ref('')
const showFilters = ref(false)
const searchResults = ref(null) // Si es null, usa colaboradores totales de store. Si no, usa esta lista
const searchLoading = ref(false)
const detailDialogOpen = ref(false)
const selectedUser = ref(null)

const pagination = ref({
  sortBy: 'id',
  descending: false,
  page: 1,
  rowsPerPage: 10
})

const filters = ref({
  gender: 'all',
  age: { min: 18, max: 80 },
  company: null,
  city: null,
  country: null
})

// Options lists (computed from complete cache to support dynamic filters)
const genderOptions = [
  { label: 'Todos', value: 'all' },
  { label: 'Masculino', value: 'male' },
  { label: 'Femenino', value: 'female' }
]

// Fetch all options dynamically
const allCompanies = computed(() => {
  const list = colaboradorStore.colaboradores.map(u => u.company?.name).filter(Boolean)
  return [...new Set(list)].sort()
})

const allCities = computed(() => {
  const list = colaboradorStore.colaboradores.map(u => u.address?.city).filter(Boolean)
  return [...new Set(list)].sort()
})

const allCountries = computed(() => {
  // En dummyjson, algunos usuarios no tienen país listado o es USA por defecto.
  const list = colaboradorStore.colaboradores.map(u => u.address?.country || 'USA').filter(Boolean)
  return [...new Set(list)].sort()
})

// Dynamic options logic with simple filter search
const filteredCompanies = ref([])
const filteredCities = ref([])

const companyOptions = computed(() => {
  return filteredCompanies.value.length > 0 ? filteredCompanies.value : allCompanies.value
})

const cityOptions = computed(() => {
  return filteredCities.value.length > 0 ? filteredCities.value : allCities.value
})

const countryOptions = computed(() => allCountries.value)

function filterCompanyFn (val, update) {
  if (val === '') {
    update(() => {
      filteredCompanies.value = allCompanies.value
    })
    return
  }
  update(() => {
    const needle = val.toLowerCase()
    filteredCompanies.value = allCompanies.value.filter(v => v.toLowerCase().indexOf(needle) > -1)
  })
}

function filterCityFn (val, update) {
  if (val === '') {
    update(() => {
      filteredCities.value = allCities.value
    })
    return
  }
  update(() => {
    const needle = val.toLowerCase()
    filteredCities.value = allCities.value.filter(v => v.toLowerCase().indexOf(needle) > -1)
  })
}

// Columns definition
const columns = [
  { name: 'fullName', align: 'left', label: 'Colaborador', field: row => `${row.firstName} ${row.lastName}` },
  { name: 'age', align: 'center', label: 'Edad', field: 'age', sortable: true },
  { name: 'gender', align: 'left', label: 'Género', field: 'gender' },
  { name: 'email', align: 'left', label: 'Correo Electrónico', field: 'email' },
  { name: 'companyInfo', align: 'left', label: 'Trabajo', field: row => row.company?.name || 'N/A', sortable: true },
  { name: 'locationInfo', align: 'left', label: 'Ubicación', field: row => row.address?.country || 'USA' },
  { name: 'actions', align: 'center', label: 'Acciones' }
]

// Loading State
const loading = computed(() => {
  return colaboradorStore.loading || searchLoading.value
})

// Search Handler (Pregunta 2) - Debounced
let searchTimeout = null
function onSearchInput(val) {
  if (searchTimeout) clearTimeout(searchTimeout)
  
  searchTimeout = setTimeout(async () => {
    if (!val || val.trim() === '') {
      searchResults.value = null
      return
    }
    
    searchLoading.value = true
    try {
      const response = await api.get(`/users/search?q=${val.trim()}`)
      searchResults.value = response.data.users || []
    } catch (e) {
      console.error('Error en búsqueda de API:', e)
      searchResults.value = []
    } finally {
      searchLoading.value = false
    }
  }, 400) // 400ms debounce
}

// Filter Logic (Pregunta 7) - Combined Dynamic Filters
const filteredColaboradores = computed(() => {
  // 1. Elegimos dataset base: Resultados de búsqueda API o todos los colaboradores
  const baseData = searchResults.value !== null ? searchResults.value : colaboradorStore.colaboradores
  
  // 2. Aplicamos filtros dinámicos combinados
  return baseData.filter(user => {
    // Género
    if (filters.value.gender !== 'all' && user.gender !== filters.value.gender) {
      return false
    }
    // Edad
    if (user.age < filters.value.age.min || user.age > filters.value.age.max) {
      return false
    }
    // Empresa
    if (filters.value.company && user.company?.name !== filters.value.company) {
      return false
    }
    // Ciudad
    if (filters.value.city && user.address?.city !== filters.value.city) {
      return false
    }
    // País
    if (filters.value.country) {
      const uCountry = user.address?.country || 'USA'
      if (uCountry !== filters.value.country) {
        return false
      }
    }
    
    return true
  })
})

// Details Modal Handler
function openDetails(user) {
  selectedUser.value = user
  detailDialogOpen.value = true
}

// Comparison Handlers
function toggleComparison(user) {
  colaboradorStore.toggleComparison(user)
}

function isUserSelectedForComparison(user) {
  return colaboradorStore.selectedForComparison.some(u => u.id === user.id)
}

function resetFilters() {
  filters.value = {
    gender: 'all',
    age: { min: 18, max: 80 },
    company: null,
    city: null,
    country: null
  }
}

onMounted(async () => {
  // Carga inicial de todos los colaboradores para cache y filtros
  await colaboradorStore.cargarTodos()
})
</script>

<style scoped>
.comparison-banner {
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.95), rgba(34, 211, 238, 0.95));
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  backdrop-filter: blur(10px);
}

.table-container {
  overflow: hidden;
  border-radius: var(--radius-lg);
}

.custom-table {
  background: var(--color-surface) !important;
}

.table-avatar {
  border: 1.5px solid var(--color-border);
  background: rgba(124, 58, 237, 0.1);
}

.full-width-mobile {
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.border-top-glow {
  border-top: 1px solid rgba(124, 58, 237, 0.2);
}

.gap-xs {
  gap: 4px;
}

@media (max-width: 600px) {
  .full-width-mobile {
    width: 100%;
  }
}
</style>
