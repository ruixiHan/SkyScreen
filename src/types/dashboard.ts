export interface HostInfo {
  hostid: string
  hostname: string
  owner: string
  model: string
  location1: string
  location2: string
}

export interface ModInfo {
  mod: string
  type: string
  desc: string
  unit: string
  tag: string
}

export type HostStatus = 'healthy' | 'warning' | 'critical'

export interface HostSnapshot {
  hostid: string
  hostname: string
  owner: string
  model: string
  location1: string
  location2: string
  cpu: number
  mem: number
  memUsedMB: number
  memTotalMB: number
  diskUtil: number
  diskRead: number
  diskWrite: number
  netIn: number
  netOut: number
  load: number
  procs: number
  score: number
  status: HostStatus
}

export interface Kpi {
  hostCount: number
  avgCpu: number
  avgMem: number
  avgDisk: number
  netTotalIn: number
  netTotalOut: number
  runningProcs: number
  alertCount: number
  healthScore: number
}

export interface TrendPoint {
  time: string
  cpu: number
  mem: number
  disk: number
  net: number
  load: number
}

export interface CategoryItem {
  name: string
  value: number
}

export interface RankingItem {
  name: string
  hostid: string
  value: number
  status: HostStatus
}

export interface RadarItem {
  name: string
  max: number
  value: number
}

export interface GaugeItem {
  name: string
  value: number
  max: number
}

export interface ActivityItem {
  id: number
  time: string
  content: string
  type: 'info' | 'warning' | 'error'
}

export interface MonitorData {
  kpi: Kpi
  trends: TrendPoint[]
  statusDist: CategoryItem[]
  modelDist: CategoryItem[]
  locationDist: CategoryItem[]
  ownerDist: CategoryItem[]
  cpuRanking: RankingItem[]
  memRanking: RankingItem[]
  diskRanking: RankingItem[]
  gauges: GaugeItem[]
  radar: RadarItem[]
  hosts: HostSnapshot[]
  alerts: ActivityItem[]
  mods: Record<string, ModInfo>
  timeRange: { start: string; end: string }
  updatedAt: number
}
