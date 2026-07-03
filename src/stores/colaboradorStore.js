import { defineStore } from 'pinia'
import api from '@/services/api'

export const useColaboradorStore = defineStore('colaborador', {
  state: () => ({
    colaboradores: [],
    loading: false,
    selectedForComparison: []
  }),

  getters: {
    totalColaboradores: (state) => state.colaboradores.length,
    
    comparableUsers: (state) => state.selectedForComparison
  },

  actions: {
    async cargarTodos() {
      if (this.colaboradores.length > 0) return
      this.loading = true
      try {
        // dummyjson permite limit=0 para obtener todos los usuarios
        const response = await api.get('/users?limit=0')
        this.colaboradores = response.data.users || []
      } catch (error) {
        console.error('Error cargando colaboradores:', error)
      } finally {
        this.loading = false
      }
    },

    toggleComparison(user) {
      const index = this.selectedForComparison.findIndex(u => u.id === user.id)
      if (index > -1) {
        this.selectedForComparison.splice(index, 1)
      } else {
        if (this.selectedForComparison.length >= 2) {
          // Si ya hay 2 seleccionados, removemos el primero e insertamos el nuevo
          this.selectedForComparison.shift()
        }
        this.selectedForComparison.push(user)
      }
    },

    clearComparison() {
      this.selectedForComparison = []
    }
  }
})
