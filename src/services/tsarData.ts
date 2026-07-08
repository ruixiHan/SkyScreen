import type {
  ActivityItem,
  CategoryItem,
  GaugeItem,
  HostInfo,
  HostSnapshot,
  HostStatus,
  Kpi,
  ModInfo,
  MonitorData,
  RankingItem,
  RadarItem,
  TrendPoint,
} from '@/types/dashboard'

interface RawRow {
  ts: number
  hostid: string
  mod: string
  value: number
  tag: string
}

function parseTsv(text: string): RawRow[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== '')
  if (lines.length === 0) return []
  const rows: RawRow[] = []
  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split('\t')
    if (cols.length < 5) continue
    const ts = Number(cols[0])
    const value = Number(cols[4])
    if (!Number.isFinite(ts) || !Number.isFinite(value)) continue
    rows.push({
      ts,
      hostid: cols[1],
      mod: cols[3],
      value,
      tag: cols[5] ?? '',
    })
  }
  return rows
}

function parseHosts(text: string): HostInfo[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== '')
  const hosts: HostInfo[] = []
  for (let i = 1; i < lines.length; i++) {
    const c = lines[i].split('\t')
    if (c.length < 6) continue
    hosts.push({
      hostid: c[0],
      hostname: c[1],
      owner: c[2],
      model: c[3],
      location1: c[4],
      location2: c[5],
    })
  }
  return hosts
}

function parseMods(text: string): Map<string, ModInfo> {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== '')
  const map = new Map<string, ModInfo>()
  for (let i = 1; i < lines.length; i++) {
    const c = lines[i].split('\t')
    if (c.length < 5) continue
    map.set(c[0], {
      mod: c[0],
      type: c[1],
      desc: c[2],
      unit: c[3],
      tag: c[4],
    })
  }
  return map
}

function statusOf(score: number): HostStatus {
  if (score >= 85) return 'critical'
  if (score >= 70) return 'warning'
  return 'healthy'
}

function mean(values: number[]): number {
  if (values.length === 0) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

function fmtTime(ts: number): string {
  const d = new Date(ts)
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:00`
}

export function aggregateMonitorData(
  prefText: string,
  diskText: string,
  hostText: string,
  modText: string,
): MonitorData {
  const hosts = parseHosts(hostText)
  const mods = parseMods(modText)
  const prefRows = parseTsv(prefText)
  const diskRows = parseTsv(diskText)

  const hostIndex = new Map<string, HostInfo>()
  hosts.forEach((h) => hostIndex.set(h.hostid, h))

  const allTs = prefRows.concat(diskRows).map((r) => r.ts)
  let minTs = Infinity
  let maxTs = -Infinity
  for (const t of allTs) {
    if (t < minTs) minTs = t
    if (t > maxTs) maxTs = t
  }
  const bucketCount = Math.max(1, Math.floor((maxTs - minTs) / 3600000) + 1)
  const bucketOf = (ts: number) => {
    const b = Math.floor((ts - minTs) / 3600000)
    return Math.min(bucketCount - 1, Math.max(0, b))
  }

  // Per-host pref samples keyed by hostid -> mod -> ts -> value (latest wins)
  const prefByHost = new Map<string, Map<string, Map<number, number>>>()
  for (const r of prefRows) {
    if (!prefByHost.has(r.hostid)) prefByHost.set(r.hostid, new Map())
    const byMod = prefByHost.get(r.hostid)!
    if (!byMod.has(r.mod)) byMod.set(r.mod, new Map())
    byMod.get(r.mod)!.set(r.ts, r.value)
  }

  const latestOf = (hostid: string, mod: string): number => {
    const m = prefByHost.get(hostid)?.get(mod)
    if (!m || m.size === 0) return 0
    let best = -1
    let val = 0
    for (const [ts, v] of m) {
      if (ts >= best) {
        best = ts
        val = v
      }
    }
    return val
  }

  // Per-host disk aggregates (mean over all samples / disks)
  const diskUtil: Record<string, number[]> = {}
  const diskRead: Record<string, number[]> = {}
  const diskWrite: Record<string, number[]> = {}
  for (const r of diskRows) {
    if (!diskUtil[r.hostid]) {
      diskUtil[r.hostid] = []
      diskRead[r.hostid] = []
      diskWrite[r.hostid] = []
    }
    if (r.mod.endsWith('_util')) diskUtil[r.hostid].push(r.value)
    else if (r.mod.endsWith('_read')) diskRead[r.hostid].push(r.value)
    else if (r.mod.endsWith('_write')) diskWrite[r.hostid].push(r.value)
  }

  const snapshots: HostSnapshot[] = hosts.map((h) => {
    const cpu = latestOf(h.hostid, 'cpu_usage')
    const memUsed = latestOf(h.hostid, 'mem_used')
    const memFree = latestOf(h.hostid, 'mem_free')
    const memBuff = latestOf(h.hostid, 'mem_buff')
    const memCache = latestOf(h.hostid, 'mem_cache')
    const memTotal = memUsed + memFree + memBuff + memCache
    const mem = memTotal > 0 ? (memUsed / memTotal) * 100 : 0
    const netIn = latestOf(h.hostid, 'net_in')
    const netOut = latestOf(h.hostid, 'net_out')
    const load = latestOf(h.hostid, 'load1')
    const procs = latestOf(h.hostid, 'proc_run')
    const du = mean(diskUtil[h.hostid] ?? [])
    const dr = mean(diskRead[h.hostid] ?? [])
    const dw = mean(diskWrite[h.hostid] ?? [])
    const score = Math.max(cpu, mem, du, Math.min(load * 12, 100))
    return {
      hostid: h.hostid,
      hostname: h.hostname,
      owner: h.owner,
      model: h.model,
      location1: h.location1,
      location2: h.location2,
      cpu,
      mem,
      memUsedMB: memUsed,
      memTotalMB: memTotal,
      diskUtil: du,
      diskRead: dr,
      diskWrite: dw,
      netIn,
      netOut,
      load,
      procs,
      score,
      status: statusOf(score),
    }
  })

  // KPIs
  const avgCpu = mean(snapshots.map((s) => s.cpu))
  const avgMem = mean(snapshots.map((s) => s.mem))
  const avgDisk = mean(snapshots.map((s) => s.diskUtil))
  const netTotalIn = snapshots.reduce((a, s) => a + s.netIn, 0)
  const netTotalOut = snapshots.reduce((a, s) => a + s.netOut, 0)
  const runningProcs = snapshots.reduce((a, s) => a + s.procs, 0)
  const criticalCount = snapshots.filter((s) => s.status === 'critical').length
  const warningCount = snapshots.filter((s) => s.status === 'warning').length
  const alertCount = criticalCount + warningCount
  const healthScore = Math.max(
    0,
    Math.min(100, Math.round(100 - criticalCount * 4 - warningCount * 1.5)),
  )

  const kpi: Kpi = {
    hostCount: hosts.length,
    avgCpu,
    avgMem,
    avgDisk,
    netTotalIn,
    netTotalOut,
    runningProcs,
    alertCount,
    healthScore,
  }

  // Trends (per hourly bucket, averaged across hosts)
  const cpuBuckets: number[][] = Array.from({ length: bucketCount }, () => [])
  const memBuckets: number[][] = Array.from({ length: bucketCount }, () => [])
  const loadBuckets: number[][] = Array.from({ length: bucketCount }, () => [])
  const netBuckets: number[][] = Array.from({ length: bucketCount }, () => [])
  const diskBuckets: number[][] = Array.from({ length: bucketCount }, () => [])
  for (const r of prefRows) {
    const b = bucketOf(r.ts)
    if (r.mod === 'cpu_usage') cpuBuckets[b].push(r.value)
    else if (r.mod === 'mem_used') {
      const total =
        latestOf(r.hostid, 'mem_used') +
        latestOf(r.hostid, 'mem_free') +
        latestOf(r.hostid, 'mem_buff') +
        latestOf(r.hostid, 'mem_cache')
      memBuckets[b].push(total > 0 ? (r.value / total) * 100 : 0)
    } else if (r.mod === 'load1') loadBuckets[b].push(r.value)
    else if (r.mod === 'net_in' || r.mod === 'net_out') netBuckets[b].push(r.value)
  }
  for (const r of diskRows) {
    if (r.mod.endsWith('_util')) diskBuckets[bucketOf(r.ts)].push(r.value)
  }
  const trends: TrendPoint[] = []
  for (let b = 0; b < bucketCount; b++) {
    const ts = minTs + b * 3600000
    trends.push({
      time: fmtTime(ts),
      cpu: mean(cpuBuckets[b]),
      mem: mean(memBuckets[b]),
      disk: mean(diskBuckets[b]),
      net: mean(netBuckets[b]),
      load: mean(loadBuckets[b]),
    })
  }

  // Distributions
  const countBy = (sel: (h: HostInfo) => string): CategoryItem[] => {
    const map = new Map<string, number>()
    for (const h of hosts) {
      const k = sel(h)
      map.set(k, (map.get(k) ?? 0) + 1)
    }
    return [...map.entries()]
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }
  const statusDist: CategoryItem[] = [
    { name: '正常', value: snapshots.filter((s) => s.status === 'healthy').length },
    { name: '预警', value: warningCount },
    { name: '严重', value: criticalCount },
  ]
  const modelDist = countBy((h) => h.model)
  const locationDist = countBy((h) => h.location1)
  const ownerDist = countBy((h) => h.owner)

  // Rankings (top 10)
  const toRanking = (sel: (s: HostSnapshot) => number): RankingItem[] =>
    [...snapshots]
      .sort((a, b) => sel(b) - sel(a))
      .slice(0, 10)
      .map((s) => ({
        name: s.hostname,
        hostid: s.hostid,
        value: Number(sel(s).toFixed(1)),
        status: s.status,
      }))
  const cpuRanking = toRanking((s) => s.cpu)
  const memRanking = toRanking((s) => s.mem)
  const diskRanking = toRanking((s) => s.diskUtil)

  // Gauges (cluster average utilization)
  const gauges: GaugeItem[] = [
    { name: 'CPU', value: Number(avgCpu.toFixed(1)), max: 100 },
    { name: '内存', value: Number(avgMem.toFixed(1)), max: 100 },
    { name: '磁盘', value: Number(avgDisk.toFixed(1)), max: 100 },
  ]

  // Radar (cluster resource profile)
  const avgLoad = mean(snapshots.map((s) => s.load))
  const avgNetPerHost = (netTotalIn + netTotalOut) / Math.max(1, hosts.length)
  const radar: RadarItem[] = [
    { name: 'CPU', max: 100, value: Number(avgCpu.toFixed(1)) },
    { name: '内存', max: 100, value: Number(avgMem.toFixed(1)) },
    { name: '磁盘', max: 100, value: Number(avgDisk.toFixed(1)) },
    { name: '网络', max: 100, value: Number(Math.min(100, (avgNetPerHost / 20) * 100).toFixed(1)) },
    { name: '负载', max: 100, value: Number(Math.min(100, (avgLoad / 8) * 100).toFixed(1)) },
    {
      name: '进程',
      max: 100,
      value: Number(Math.min(100, (runningProcs / hosts.length / 50) * 100).toFixed(1)),
    },
  ]

  // Alerts
  const alerts: ActivityItem[] = []
  let aid = 1
  const sortedByScore = [...snapshots].sort((a, b) => b.score - a.score)
  for (const s of sortedByScore) {
    if (s.status === 'healthy') continue
    const metric =
      s.cpu >= s.mem && s.cpu >= s.diskUtil
        ? `CPU使用率 ${s.cpu.toFixed(1)}%`
        : s.mem >= s.diskUtil
          ? `内存使用率 ${s.mem.toFixed(1)}%`
          : `磁盘使用率 ${s.diskUtil.toFixed(1)}%`
    alerts.push({
      id: aid++,
      time: fmtTime(maxTs),
      content: `${s.hostname}(${s.owner}) ${metric} 超过阈值`,
      type: s.status === 'critical' ? 'error' : 'warning',
    })
  }
  if (alerts.length === 0) {
    alerts.push({ id: aid++, time: fmtTime(maxTs), content: '集群所有主机运行正常', type: 'info' })
  }

  const updatedAt = maxTs
  return {
    kpi,
    trends,
    statusDist,
    modelDist,
    locationDist,
    ownerDist,
    cpuRanking,
    memRanking,
    diskRanking,
    gauges,
    radar,
    hosts: snapshots,
    alerts,
    mods: Object.fromEntries(mods),
    timeRange: { start: fmtTime(minTs), end: fmtTime(maxTs) },
    updatedAt,
  }
}
