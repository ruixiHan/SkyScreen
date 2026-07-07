import { createMockData } from './dashboardMock'

let mockData: ReturnType<typeof createMockData> | null = null

export function getMockData() {
  if (!mockData) {
    mockData = createMockData()
  }
  return mockData
}

export async function loadDashboardMock() {
  await new Promise((resolve) => setTimeout(resolve, 300))
  return getMockData()
}
