import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DashboardData } from '@/types/dashboard'
import { fetchDashboardData } from '@/services/dashboardService'
import { logger } from '@/logs/logger'

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<DashboardData | null>(null)
  const loading = ref(false)
  const lastUpdated = ref<Date | null>(null)

  async function load() {
    loading.value = true
    try {
      data.value = await fetchDashboardData()
      lastUpdated.value = new Date()
      logger.info('Dashboard data loaded successfully')
    } catch (error) {
      logger.error('Failed to load dashboard data', error)
    } finally {
      loading.value = false
    }
  }

  function getMetrics() {
    return data.value?.metrics ?? null
  }

  function getTrend() {
    return data.value?.trend ?? []
  }

  function getCategory() {
    return data.value?.category ?? []
  }

  function getRanking() {
    return data.value?.ranking ?? []
  }

  function getRadar() {
    return data.value?.radar ?? []
  }

  function getActivity() {
    return data.value?.activity ?? []
  }

  return {
    data,
    loading,
    lastUpdated,
    load,
    getMetrics,
    getTrend,
    getCategory,
    getRanking,
    getRadar,
    getActivity,
  }
})
