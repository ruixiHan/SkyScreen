export interface DashboardMetrics {
  todayVisits: number
  realtimeOrders: number
  activeUsers: number
  systemHealth: number
}

export interface TrendPoint {
  time: string
  value: number
}

export interface CategoryItem {
  name: string
  value: number
}

export interface RankingItem {
  city: string
  value: number
}

export interface RadarAxis {
  name: string
  max: number
  value: number
}

export interface ActivityItem {
  id: number
  time: string
  content: string
  type: 'info' | 'warning' | 'error'
}

export interface DashboardData {
  metrics: DashboardMetrics
  trend: TrendPoint[]
  category: CategoryItem[]
  ranking: RankingItem[]
  radar: RadarAxis[]
  activity: ActivityItem[]
}
