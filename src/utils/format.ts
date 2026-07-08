export function formatNumber(value: number): string {
  if (!Number.isFinite(value)) return '-'
  if (value >= 100000000) {
    return (value / 100000000).toFixed(2) + '亿'
  }
  if (value >= 10000) {
    return (value / 10000).toFixed(2) + '万'
  }
  return value.toLocaleString('zh-CN', { maximumFractionDigits: 1 })
}

export function formatPercent(value: number): string {
  if (!Number.isFinite(value)) return '-'
  return value.toFixed(1) + '%'
}

export function formatMB(value: number): string {
  if (!Number.isFinite(value)) return '-'
  if (value >= 1024) {
    return (value / 1024).toFixed(2) + ' GB'
  }
  return value.toFixed(0) + ' MB'
}

export function formatSpeed(value: number): string {
  if (!Number.isFinite(value)) return '-'
  if (value >= 1024) {
    return (value / 1024).toFixed(2) + ' GB/s'
  }
  return value.toFixed(1) + ' MB/s'
}

export function formatDateTime(date: Date = new Date()): string {
  const pad = (n: number) => n.toString().padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}
