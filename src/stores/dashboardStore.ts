import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { MonitorData } from '@/types/dashboard'
import { fetchDashboardData } from '@/services/dashboardService'
import { logger } from '@/logs/logger'

export const useDashboardStore = defineStore('dashboard', () => {
  const data = ref<MonitorData | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const lastUpdated = ref<Date | null>(null)

  async function load() {
    loading.value = true
    error.value = null
    try {
      data.value = await fetchDashboardData()
      lastUpdated.value = new Date()
      logger.info('Dashboard data loaded successfully')
    } catch (e) {
      error.value = e instanceof Error ? e.message : '未知错误'
      logger.error('Failed to load dashboard data', e)
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    lastUpdated,
    load,
  }
})
