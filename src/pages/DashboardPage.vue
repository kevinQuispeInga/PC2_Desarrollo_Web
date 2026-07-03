<template>
  <q-page class="q-pa-lg">
    <!-- Header -->
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h1 class="text-h4 text-weight-bold font-display text-gradient q-my-none">Dashboard General</h1>
        <p class="text-grey-5 q-mt-xs q-mb-none font-body">Estadísticas y análisis demográficos calculados en tiempo real.</p>
      </div>
      <q-btn
        icon="refresh"
        label="Recargar"
        flat
        color="primary"
        @click="reloadStats"
        :loading="colaboradorStore.loading"
      />
    </div>

    <!-- Spinner Loading -->
    <div v-if="colaboradorStore.loading" class="row justify-center items-center q-py-xl" style="min-height: 300px">
      <q-spinner-gears size="60px" color="primary" />
      <div class="q-ml-md text-h6 text-grey-5">Calculando indicadores...</div>
    </div>

    <div v-else class="dashboard-content">
      <!-- Grid de Indicadores Principales (Pregunta 5) -->
      <div class="row q-col-gutter-md q-mb-lg">
        <!-- Total de Usuarios -->
        <div class="col-12 col-sm-6 col-md-4">
          <q-card class="stat-card glass-card row no-wrap items-center q-pa-md">
            <div class="stat-icon-box bg-primary-transparent shadow-glow-primary">
              <q-icon name="people" size="32px" color="primary" />
            </div>
            <div class="q-ml-md">
              <div class="stat-label text-grey-5">Total Colaboradores</div>
              <div class="stat-value text-h4 text-weight-bold font-display text-white">{{ stats.total }}</div>
            </div>
          </q-card>
        </div>

        <!-- Hombres -->
        <div class="col-12 col-sm-6 col-md-4">
          <q-card class="stat-card glass-card row no-wrap items-center q-pa-md">
            <div class="stat-icon-box bg-info-transparent shadow-glow-info">
              <q-icon name="male" size="32px" color="info" />
            </div>
            <div class="q-ml-md">
              <div class="stat-label text-grey-5">Cantidad de Hombres</div>
              <div class="stat-value text-h4 text-weight-bold font-display text-white">
                {{ stats.hombres }}
                <span class="percentage text-subtitle2 text-grey-5 q-ml-xs">({{ stats.pctHombres }}%)</span>
              </div>
            </div>
          </q-card>
        </div>

        <!-- Mujeres -->
        <div class="col-12 col-sm-6 col-md-4">
          <q-card class="stat-card glass-card row no-wrap items-center q-pa-md">
            <div class="stat-icon-box bg-negative-transparent shadow-glow-negative">
              <q-icon name="female" size="32px" color="negative" />
            </div>
            <div class="q-ml-md">
              <div class="stat-label text-grey-5">Cantidad de Mujeres</div>
              <div class="stat-value text-h4 text-weight-bold font-display text-white">
                {{ stats.mujeres }}
                <span class="percentage text-subtitle2 text-grey-5 q-ml-xs">({{ stats.pctMujeres }}%)</span>
              </div>
            </div>
          </q-card>
        </div>

        <!-- Promedio de Edad -->
        <div class="col-12 col-sm-6 col-md-4">
          <q-card class="stat-card glass-card row no-wrap items-center q-pa-md">
            <div class="stat-icon-box bg-accent-transparent shadow-glow-accent">
              <q-icon name="cake" size="32px" color="accent" />
            </div>
            <div class="q-ml-md">
              <div class="stat-label text-grey-5">Promedio de Edad</div>
              <div class="stat-value text-h4 text-weight-bold font-display text-white">{{ stats.promedioEdad }} <span class="text-subtitle1 text-grey-5 font-body">años</span></div>
            </div>
          </q-card>
        </div>

        <!-- Empresas Distintas -->
        <div class="col-12 col-sm-6 col-md-4">
          <q-card class="stat-card glass-card row no-wrap items-center q-pa-md">
            <div class="stat-icon-box bg-warning-transparent shadow-glow-warning">
              <q-icon name="business" size="32px" color="warning" />
            </div>
            <div class="q-ml-md">
              <div class="stat-label text-grey-5">Empresas Distintas</div>
              <div class="stat-value text-h4 text-weight-bold font-display text-white">{{ stats.empresas }}</div>
            </div>
          </q-card>
        </div>

        <!-- Ciudades Distintas -->
        <div class="col-12 col-sm-6 col-md-4">
          <q-card class="stat-card glass-card row no-wrap items-center q-pa-md">
            <div class="stat-icon-box bg-positive-transparent shadow-glow-positive">
              <q-icon name="location_city" size="32px" color="positive" />
            </div>
            <div class="q-ml-md">
              <div class="stat-label text-grey-5">Ciudades Distintas</div>
              <div class="stat-value text-h4 text-weight-bold font-display text-white">{{ stats.ciudades }}</div>
            </div>
          </q-card>
        </div>
      </div>

      <!-- Sección de Gráficos y Listados Demográficos -->
      <div class="row q-col-gutter-lg">
        <!-- Distribución Demográfica -->
        <div class="col-12 col-md-6">
          <q-card class="glass-card q-pa-lg chart-container">
            <div class="text-h6 text-weight-bold font-display text-white q-mb-md">
              <q-icon name="donut_large" color="accent" class="q-mr-xs" /> Distribución de Género
            </div>
            
            <div class="gender-bar-wrapper q-my-lg">
              <div class="row justify-between text-caption text-grey-5 q-mb-xs">
                <span>Hombres: {{ stats.hombres }} ({{ stats.pctHombres }}%)</span>
                <span>Mujeres: {{ stats.mujeres }} ({{ stats.pctMujeres }}%)</span>
              </div>
              <div class="gender-progress-bar">
                <div class="progress-male" :style="{ width: stats.pctHombres + '%' }"></div>
                <div class="progress-female" :style="{ width: stats.pctMujeres + '%' }"></div>
              </div>
            </div>

            <div class="text-h6 text-weight-bold font-display text-white q-mt-xl q-mb-md">
              <q-icon name="bar_chart" color="accent" class="q-mr-xs" /> Grupos de Edad
            </div>

            <div class="age-distribution-list">
              <div v-for="(group, idx) in ageGroups" :key="idx" class="q-mb-md">
                <div class="row justify-between text-caption text-grey-4 q-mb-xs">
                  <span>{{ group.label }}</span>
                  <span class="text-weight-bold">{{ group.count }} colaboradores ({{ group.pct }}%)</span>
                </div>
                <q-linear-progress :value="group.pct / 100" color="accent" track-color="dark-page" class="progress-round" />
              </div>
            </div>
          </q-card>
        </div>

        <!-- Empresas y Ciudades Más Frecuentes -->
        <div class="col-12 col-md-6">
          <q-card class="glass-card q-pa-lg chart-container">
            <div class="text-h6 text-weight-bold font-display text-white q-mb-md">
              <q-icon name="leaderboard" color="warning" class="q-mr-xs" /> Empresas con Mayor Presencia
            </div>
            <q-list class="q-mb-lg" dense dark>
              <q-item v-for="(comp, idx) in topCompanies" :key="idx" class="ranking-row">
                <q-item-section avatar>
                  <q-avatar size="24px" color="warning" text-color="black" class="text-weight-bold">
                    {{ idx + 1 }}
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-white text-weight-medium">{{ comp.name }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-badge color="warning" text-color="black" class="text-weight-bold">
                    {{ comp.count }} empleados
                  </q-badge>
                </q-item-section>
              </q-item>
            </q-list>

            <div class="text-h6 text-weight-bold font-display text-white q-mb-md">
              <q-icon name="place" color="positive" class="q-mr-xs" /> Ciudades con Más Colaboradores
            </div>
            <q-list dense dark>
              <q-item v-for="(city, idx) in topCities" :key="idx" class="ranking-row">
                <q-item-section avatar>
                  <q-avatar size="24px" color="positive" text-color="black" class="text-weight-bold">
                    {{ idx + 1 }}
                  </q-avatar>
                </q-item-section>
                <q-item-section>
                  <q-item-label class="text-white text-weight-medium">{{ city.name }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-badge color="positive" text-color="black" class="text-weight-bold">
                    {{ city.count }}
                  </q-badge>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card>
        </div>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useColaboradorStore } from '@/stores/colaboradorStore'

const colaboradorStore = useColaboradorStore()

const stats = computed(() => {
  const users = colaboradorStore.colaboradores
  const total = users.length
  
  if (total === 0) {
    return { total: 0, hombres: 0, mujeres: 0, pctHombres: 0, pctMujeres: 0, promedioEdad: 0, empresas: 0, ciudades: 0 }
  }

  const hombres = users.filter(u => u.gender === 'male').length
  const mujeres = users.filter(u => u.gender === 'female').length
  const pctHombres = ((hombres / total) * 100).toFixed(1)
  const pctMujeres = ((mujeres / total) * 100).toFixed(1)

  const promedioEdad = (users.reduce((sum, u) => sum + u.age, 0) / total).toFixed(1)
  
  const empresas = new Set(users.map(u => u.company?.name).filter(Boolean)).size
  const ciudades = new Set(users.map(u => u.address?.city).filter(Boolean)).size

  return { total, hombres, mujeres, pctHombres, pctMujeres, promedioEdad, empresas, ciudades }
})

// Grupos de Edad
const ageGroups = computed(() => {
  const users = colaboradorStore.colaboradores
  const total = users.length
  if (total === 0) return []

  const ranges = [
    { label: 'Jóvenes (18-30 años)', min: 18, max: 30, count: 0 },
    { label: 'Adulto Joven (31-45 años)', min: 31, max: 45, count: 0 },
    { label: 'Adulto Maduro (46-60 años)', min: 46, max: 60, count: 0 },
    { label: 'Senior (60+ años)', min: 61, max: 120, count: 0 }
  ]

  users.forEach(u => {
    const range = ranges.find(r => u.age >= r.min && u.age <= r.max)
    if (range) range.count++
  })

  return ranges.map(r => ({
    label: r.label,
    count: r.count,
    pct: ((r.count / total) * 100).toFixed(1)
  }))
})

// Ranking de Empresas (Top 5)
const topCompanies = computed(() => {
  const users = colaboradorStore.colaboradores
  const counts = {}
  
  users.forEach(u => {
    const name = u.company?.name
    if (name) counts[name] = (counts[name] || 0) + 1
  })

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

// Ranking de Ciudades (Top 5)
const topCities = computed(() => {
  const users = colaboradorStore.colaboradores
  const counts = {}
  
  users.forEach(u => {
    const city = u.address?.city
    if (city) counts[city] = (counts[city] || 0) + 1
  })

  return Object.entries(counts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5)
})

async function reloadStats() {
  colaboradorStore.colaboradores = [] // Limpiar cache para volver a cargar
  await colaboradorStore.cargarTodos()
}

onMounted(async () => {
  await colaboradorStore.cargarTodos()
})
</script>

<style scoped>
.stat-card {
  height: 96px;
  background: var(--color-surface) !important;
  border: 1.5px solid var(--color-border);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-glow);
}

.stat-icon-box {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.bg-primary-transparent { background: rgba(124, 58, 237, 0.15); }
.bg-info-transparent { background: rgba(34, 211, 238, 0.15); }
.bg-negative-transparent { background: rgba(244, 63, 94, 0.15); }
.bg-accent-transparent { background: rgba(34, 211, 238, 0.15); }
.bg-warning-transparent { background: rgba(245, 158, 11, 0.15); }
.bg-positive-transparent { background: rgba(16, 185, 129, 0.15); }

.shadow-glow-primary { box-shadow: 0 0 15px rgba(124, 58, 237, 0.25); }
.shadow-glow-info { box-shadow: 0 0 15px rgba(34, 211, 238, 0.25); }
.shadow-glow-negative { box-shadow: 0 0 15px rgba(244, 63, 94, 0.25); }
.shadow-glow-accent { box-shadow: 0 0 15px rgba(34, 211, 238, 0.25); }
.shadow-glow-warning { box-shadow: 0 0 15px rgba(245, 158, 11, 0.25); }
.shadow-glow-positive { box-shadow: 0 0 15px rgba(16, 185, 129, 0.25); }

.stat-label {
  font-size: 0.8rem;
  letter-spacing: 0.02em;
}

.stat-value {
  line-height: 1.1;
}

.percentage {
  font-size: 0.85rem;
}

.chart-container {
  background: var(--color-surface) !important;
  border: 1.5px solid var(--color-border);
  height: 100%;
}

.gender-bar-wrapper {
  width: 100%;
}

.gender-progress-bar {
  display: flex;
  height: 20px;
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.progress-male {
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
  height: 100%;
  transition: width 0.8s ease;
}

.progress-female {
  background: linear-gradient(90deg, #f472b6, #ec4899);
  height: 100%;
  transition: width 0.8s ease;
}

.progress-round {
  height: 8px;
  border-radius: 4px;
}

.ranking-row {
  border-bottom: 1px solid rgba(255, 255, 255, 0.03);
  padding: 8px 0;
}
.ranking-row:last-child {
  border-bottom: none;
}
</style>
