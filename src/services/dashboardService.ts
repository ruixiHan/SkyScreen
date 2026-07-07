import { getDashboardData } from './http'
import { isMockMode } from './dataSource'
import { loadDashboardMock } from '@/mocks/browser'
import type { DashboardData } from '@/types/dashboard'

export async function fetchDashboardData(): Promise<DashboardData> {
  if (isMockMode()) {
    return loadDashboardMock()
  }
  return getDashboardData()
}
