import axios from 'axios'
import type { DashboardData } from '@/types/dashboard'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api',
  timeout: 15000,
})

http.interceptors.request.use((config) => {
  return config
})

http.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('API Error:', error)
    return Promise.reject(error)
  },
)

export const getDashboardData = (): Promise<DashboardData> => {
  return http.get('/dashboard')
}

export default http
