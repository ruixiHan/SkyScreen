export type DataSourceMode = 'mock' | 'api'

export function getDataSourceMode(): DataSourceMode {
  const mode = (import.meta.env.VITE_DATA_SOURCE ||
    import.meta.env.VITE_API_MODE ||
    'mock') as DataSourceMode
  return mode
}

export function isMockMode(): boolean {
  return getDataSourceMode() === 'mock'
}
