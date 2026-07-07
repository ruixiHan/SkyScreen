export interface DashboardData {
  metrics: {
    todayVisits: number
    realtimeOrders: number
    activeUsers: number
    systemHealth: number
  }
  trend: { time: string; value: number }[]
  category: { name: string; value: number }[]
  ranking: { city: string; value: number }[]
  radar: { name: string; max: number; value: number }[]
  activity: { id: number; time: string; content: string; type: 'info' | 'warning' | 'error' }[]
}

function generateTrendData(): { time: string; value: number }[] {
  const data: { time: string; value: number }[] = []
  const now = new Date()
  for (let i = 23; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 3600000)
    const h = d.getHours().toString().padStart(2, '0')
    data.push({
      time: `${h}:00`,
      value: Math.floor(Math.random() * 800 + 200),
    })
  }
  return data
}

function generateCategoryData(): { name: string; value: number }[] {
  const categories = [
    { name: '电商平台', value: 35 },
    { name: '企业服务', value: 25 },
    { name: '在线教育', value: 20 },
    { name: '金融科技', value: 12 },
    { name: '其他', value: 8 },
  ]
  return categories
}

function generateRankingData(): { city: string; value: number }[] {
  const cities = [
    { city: '北京', value: 9850 },
    { city: '上海', value: 8720 },
    { city: '深圳', value: 7650 },
    { city: '广州', value: 6340 },
    { city: '杭州', value: 5210 },
    { city: '成都', value: 4580 },
    { city: '武汉', value: 3920 },
    { city: '西安', value: 3100 },
  ]
  return cities
}

function generateRadarData(): { name: string; max: number; value: number }[] {
  const items = [
    { name: '稳定性', max: 100, value: 92 },
    { name: '性能', max: 100, value: 88 },
    { name: '安全性', max: 100, value: 95 },
    { name: '可用性', max: 100, value: 90 },
    { name: '扩展性', max: 100, value: 85 },
    { name: '易用性', max: 100, value: 78 },
  ]
  return items
}

function generateActivityData(): {
  id: number
  time: string
  content: string
  type: 'info' | 'warning' | 'error'
}[] {
  const activities: {
    id: number
    time: string
    content: string
    type: 'info' | 'warning' | 'error'
  }[] = []
  const now = new Date()
  const contents: { content: string; type: 'info' | 'warning' | 'error' }[] = [
    { content: '系统完成自动备份', type: 'info' },
    { content: '订单量较昨日增长 15%', type: 'info' },
    { content: 'API 响应时间偏高，请注意', type: 'warning' },
    { content: '新用户注册量突破 1000', type: 'info' },
    { content: '数据库连接池使用率达到 80%', type: 'warning' },
    { content: '支付服务短暂不可用', type: 'error' },
    { content: '缓存服务已自动扩容', type: 'info' },
    { content: '用户反馈处理完成 98%', type: 'info' },
  ]
  for (let i = 0; i < 8; i++) {
    const t = new Date(now.getTime() - i * 600000)
    const h = t.getHours().toString().padStart(2, '0')
    const m = t.getMinutes().toString().padStart(2, '0')
    const s = t.getSeconds().toString().padStart(2, '0')
    activities.push({
      id: i + 1,
      time: `${h}:${m}:${s}`,
      ...contents[i],
    })
  }
  return activities
}

export function createMockData(): DashboardData {
  return {
    metrics: {
      todayVisits: 128560,
      realtimeOrders: 3245,
      activeUsers: 8762,
      systemHealth: 98.6,
    },
    trend: generateTrendData(),
    category: generateCategoryData(),
    ranking: generateRankingData(),
    radar: generateRadarData(),
    activity: generateActivityData(),
  }
}
