<template>
  <q-page class="q-pa-lg">
    <!-- Header -->
    <div class="row items-center justify-between q-mb-lg">
      <div>
        <h1 class="text-h4 text-weight-bold font-display text-gradient q-my-none">Comparador de Colaboradores</h1>
        <p class="text-grey-5 q-mt-xs q-mb-none font-body">Comparación paralela y detallada de características entre colaboradores.</p>
      </div>
      <q-btn
        v-if="colaboradorStore.selectedForComparison.length > 0"
        label="Limpiar Selección"
        icon="clear_all"
        flat
        color="negative"
        @click="colaboradorStore.clearComparison()"
      />
    </div>

    <!-- Empty State: Not enough selected collaborators -->
    <q-card v-if="colaboradorStore.selectedForComparison.length < 2" class="glass-card q-pa-xl text-center q-my-lg">
      <q-icon name="group_add" size="80px" color="primary" class="q-mb-md shadow-glow-primary icon-glow" />
      <div class="text-h5 text-weight-bold font-display text-white q-mb-sm">Comparador Vacío</div>
      <p class="text-subtitle1 text-grey-5 q-mb-lg max-w-500">
        Para realizar una comparación lado a lado, debes seleccionar exactamente 2 colaboradores en el listado del directorio principal.
      </p>
      <q-btn
        label="Ir al Directorio"
        icon="arrow_back"
        color="primary"
        unelevated
        to="/"
        class="q-px-lg text-weight-bold"
      />
    </q-card>

    <!-- Comparison View (Exactly 2 selected) -->
    <div v-else class="comparison-container">
      <div class="row q-col-gutter-lg q-mb-lg">
        <!-- Collaborator 1 Profile Card -->
        <div class="col-12 col-md-6">
          <q-card class="glass-card profile-comparison-card row items-center q-pa-md">
            <q-avatar size="72px" class="profile-avatar border-glow-purple">
              <q-img :src="user1.image || 'https://cdn.quasar.dev/img/avatar.png'" />
            </q-avatar>
            <div class="q-ml-md">
              <div class="text-h6 text-weight-bold text-white">{{ user1.firstName }} {{ user1.lastName }}</div>
              <div class="text-subtitle2 text-accent">{{ user1.company?.title || 'N/A' }}</div>
              <div class="text-caption text-grey-5">{{ user1.company?.name || 'N/A' }}</div>
            </div>
            <q-badge color="primary" floating class="comparison-badge">Colaborador A</q-badge>
          </q-card>
        </div>

        <!-- Collaborator 2 Profile Card -->
        <div class="col-12 col-md-6">
          <q-card class="glass-card profile-comparison-card row items-center q-pa-md">
            <q-avatar size="72px" class="profile-avatar border-glow-cyan">
              <q-img :src="user2.image || 'https://cdn.quasar.dev/img/avatar.png'" />
            </q-avatar>
            <div class="q-ml-md">
              <div class="text-h6 text-weight-bold text-white">{{ user2.firstName }} {{ user2.lastName }}</div>
              <div class="text-subtitle2 text-secondary">{{ user2.company?.title || 'N/A' }}</div>
              <div class="text-caption text-grey-5">{{ user2.company?.name || 'N/A' }}</div>
            </div>
            <q-badge color="secondary" text-color="black" floating class="comparison-badge">Colaborador B</q-badge>
          </q-card>
        </div>
      </div>

      <!-- Comparative Characteristics Table (Pregunta 8) -->
      <q-card class="glass-card table-container">
        <q-markup-table dark class="comparison-table text-left" flat>
          <thead>
            <tr>
              <th style="width: 30%">Característica</th>
              <th style="width: 35%" class="text-center font-display text-primary">Colaborador A</th>
              <th style="width: 35%" class="text-center font-display text-secondary">Colaborador B</th>
            </tr>
          </thead>
          <tbody>
            <!-- Nombre Completo -->
            <tr>
              <td class="text-weight-bold">Nombre Completo</td>
              <td class="text-center font-body text-white">{{ user1.firstName }} {{ user1.lastName }}</td>
              <td class="text-center font-body text-white">{{ user2.firstName }} {{ user2.lastName }}</td>
            </tr>

            <!-- Edad -->
            <tr>
              <td class="text-weight-bold">Edad</td>
              <td class="text-center font-mono" :class="ageHighlight.user1">
                {{ user1.age }} años
                <q-icon v-if="user1.age < user2.age" name="arrow_downward" color="positive" size="14px" />
              </td>
              <td class="text-center font-mono" :class="ageHighlight.user2">
                {{ user2.age }} años
                <q-icon v-if="user2.age < user1.age" name="arrow_downward" color="positive" size="14px" />
              </td>
            </tr>

            <!-- Género -->
            <tr>
              <td class="text-weight-bold">Género</td>
              <td class="text-center text-capitalize">
                <q-icon
                  :name="user1.gender === 'male' ? 'male' : 'female'"
                  :color="user1.gender === 'male' ? 'blue-4' : 'pink-4'"
                  size="18px"
                  class="q-mr-xs"
                />
                {{ user1.gender === 'male' ? 'Masculino' : user1.gender === 'female' ? 'Femenino' : user1.gender }}
              </td>
              <td class="text-center text-capitalize">
                <q-icon
                  :name="user2.gender === 'male' ? 'male' : 'female'"
                  :color="user2.gender === 'male' ? 'blue-4' : 'pink-4'"
                  size="18px"
                  class="q-mr-xs"
                />
                {{ user2.gender === 'male' ? 'Masculino' : user2.gender === 'female' ? 'Femenino' : user2.gender }}
              </td>
            </tr>

            <!-- Empresa -->
            <tr>
              <td class="text-weight-bold">Empresa</td>
              <td class="text-center">{{ user1.company?.name || 'N/A' }}</td>
              <td class="text-center">{{ user2.company?.name || 'N/A' }}</td>
            </tr>

            <!-- Cargo -->
            <tr>
              <td class="text-weight-bold">Cargo</td>
              <td class="text-center text-accent text-weight-medium">{{ user1.company?.title || 'N/A' }}</td>
              <td class="text-center text-secondary text-weight-medium">{{ user2.company?.title || 'N/A' }}</td>
            </tr>

            <!-- Universidad -->
            <tr>
              <td class="text-weight-bold">Universidad</td>
              <td class="text-center text-caption-custom">{{ user1.university || 'N/A' }}</td>
              <td class="text-center text-caption-custom">{{ user2.university || 'N/A' }}</td>
            </tr>

            <!-- País -->
            <tr>
              <td class="text-weight-bold">País</td>
              <td class="text-center">{{ user1.address?.country || 'USA' }}</td>
              <td class="text-center">{{ user2.address?.country || 'USA' }}</td>
            </tr>

            <!-- Ciudad -->
            <tr>
              <td class="text-weight-bold">Ciudad</td>
              <td class="text-center">{{ user1.address?.city || 'N/A' }}</td>
              <td class="text-center">{{ user2.address?.city || 'N/A' }}</td>
            </tr>

            <!-- Altura -->
            <tr>
              <td class="text-weight-bold">Altura</td>
              <td class="text-center font-mono">
                {{ user1.height }} cm
                <q-icon v-if="user1.height > user2.height" name="arrow_upward" color="positive" size="14px" />
              </td>
              <td class="text-center font-mono">
                {{ user2.height }} cm
                <q-icon v-if="user2.height > user1.height" name="arrow_upward" color="positive" size="14px" />
              </td>
            </tr>

            <!-- Peso -->
            <tr>
              <td class="text-weight-bold">Peso</td>
              <td class="text-center font-mono">{{ user1.weight }} kg</td>
              <td class="text-center font-mono">{{ user2.weight }} kg</td>
            </tr>

            <!-- Grupo Sanguíneo -->
            <tr>
              <td class="text-weight-bold">Grupo Sanguíneo</td>
              <td class="text-center font-mono text-weight-bold text-accent">{{ user1.bloodGroup }}</td>
              <td class="text-center font-mono text-weight-bold text-secondary">{{ user2.bloodGroup }}</td>
            </tr>
          </tbody>
        </q-markup-table>
      </q-card>
    </div>
  </q-page>
</template>

<script setup>
import { computed } from 'vue'
import { useColaboradorStore } from '@/stores/colaboradorStore'

const colaboradorStore = useColaboradorStore()

const user1 = computed(() => colaboradorStore.selectedForComparison[0])
const user2 = computed(() => colaboradorStore.selectedForComparison[1])

// Destacar el colaborador más joven
const ageHighlight = computed(() => {
  if (!user1.value || !user2.value) return { user1: '', user2: '' }
  if (user1.value.age < user2.value.age) {
    return { user1: 'text-positive text-weight-bold', user2: 'text-grey-5' }
  } else if (user2.value.age < user1.value.age) {
    return { user1: 'text-grey-5', user2: 'text-positive text-weight-bold' }
  }
  return { user1: '', user2: '' }
})
</script>

<style scoped>
.profile-comparison-card {
  background: var(--color-surface) !important;
  border: 1.5px solid var(--color-border);
  position: relative;
}

.profile-avatar {
  background: rgba(124, 58, 237, 0.1);
}

.border-glow-purple {
  border: 2px solid var(--color-primary);
  box-shadow: 0 0 15px rgba(124, 58, 237, 0.3);
}

.border-glow-cyan {
  border: 2px solid var(--color-accent);
  box-shadow: 0 0 15px rgba(34, 211, 238, 0.3);
}

.comparison-badge {
  top: 10px;
  right: 10px;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-weight: bold;
}

.table-container {
  overflow: hidden;
  border-radius: var(--radius-lg);
  border: 1.5px solid var(--color-border);
}

.comparison-table {
  background: var(--color-surface) !important;
}

.comparison-table th {
  font-size: 0.95rem;
  font-weight: bold;
  background: rgba(13, 18, 37, 0.5);
  border-bottom: 1.5px solid var(--color-border) !important;
  text-transform: uppercase;
}

.comparison-table td {
  font-size: 0.9rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  padding: 12px 16px;
}

.comparison-table tr:hover {
  background: rgba(124, 58, 237, 0.04);
}

.text-caption-custom {
  font-size: 0.85rem;
  color: var(--color-text-secondary);
}

.icon-glow {
  filter: drop-shadow(0 0 10px rgba(124, 58, 237, 0.4));
}

.max-w-500 {
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}
</style>
