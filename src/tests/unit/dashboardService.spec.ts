import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchDashboardData } from '@/services/dashboardService'
import { loadDashboardMock } from '@/mocks/browser'

vi.mock('@/mocks/browser')

describe('dashboardService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('fetchDashboardData returns mock data when in mock mode', async () => {
    const mockData = {
      metrics: {
        todayVisits: 1000,
        realtimeOrders: 50,
        activeUsers: 500,
        systemHealth: 99.5,
      },
      trend: [],
      category: [],
      ranking: [],
      radar: [],
      activity: [],
    }
    vi.mocked(loadDashboardMock).mockResolvedValue(mockData)

    const result = await fetchDashboardData()
    expect(result).toEqual(mockData)
    expect(loadDashboardMock).toHaveBeenCalled()
  })
})
