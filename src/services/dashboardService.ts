import { aggregateMonitorData } from './tsarData'
import type { MonitorData } from '@/types/dashboard'
import { logger } from '@/logs/logger'

const DATA_BASE = '/data'

async function fetchText(file: string): Promise<string> {
  const res = await fetch(`${DATA_BASE}/${file}`)
  if (!res.ok) {
    throw new Error(`加载数据失败: ${file} (${res.status})`)
  }
  return res.text()
}

export async function fetchDashboardData(): Promise<MonitorData> {
  const [prefText, diskText, hostText, modText] = await Promise.all([
    fetchText('pref_tsar.dat'),
    fetchText('disk_tsar.dat'),
    fetchText('host_detail.dat'),
    fetchText('mod_detail.dat'),
  ])
  const data = aggregateMonitorData(prefText, diskText, hostText, modText)
  logger.info('监控数据聚合完成', {
    hosts: data.kpi.hostCount,
    alertCount: data.kpi.alertCount,
  })
  return data
}
