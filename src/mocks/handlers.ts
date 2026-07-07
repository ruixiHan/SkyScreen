import { http, HttpResponse } from 'msw'

export const handlers = [
  http.get('/dashboard', () => {
    return HttpResponse.json({
      metrics: {
        todayVisits: 128560,
        realtimeOrders: 3245,
        activeUsers: 8762,
        systemHealth: 98.6,
      },
      trend: Array.from({ length: 24 }, (_, i) => ({
        time: `${i.toString().padStart(2, '0')}:00`,
        value: Math.floor(Math.random() * 800 + 200),
      })),
      category: [
        { name: '电商平台', value: 35 },
        { name: '企业服务', value: 25 },
        { name: '在线教育', value: 20 },
        { name: '金融科技', value: 12 },
        { name: '其他', value: 8 },
      ],
      ranking: [
        { city: '北京', value: 9850 },
        { city: '上海', value: 8720 },
        { city: '深圳', value: 7650 },
        { city: '广州', value: 6340 },
        { city: '杭州', value: 5210 },
        { city: '成都', value: 4580 },
        { city: '武汉', value: 3920 },
        { city: '西安', value: 3100 },
      ],
      radar: [
        { name: '稳定性', max: 100, value: 92 },
        { name: '性能', max: 100, value: 88 },
        { name: '安全性', max: 100, value: 95 },
        { name: '可用性', max: 100, value: 90 },
        { name: '扩展性', max: 100, value: 85 },
        { name: '易用性', max: 100, value: 78 },
      ],
      activity: [
        { id: 1, time: '10:30:00', content: '系统完成自动备份', type: 'info' },
        { id: 2, time: '10:25:00', content: '订单量较昨日增长 15%', type: 'info' },
        { id: 3, time: '10:20:00', content: 'API 响应时间偏高', type: 'warning' },
        { id: 4, time: '10:15:00', content: '新用户注册量突破 1000', type: 'info' },
        { id: 5, time: '10:10:00', content: '数据库连接池使用率 80%', type: 'warning' },
        { id: 6, time: '10:05:00', content: '支付服务短暂不可用', type: 'error' },
        { id: 7, time: '10:00:00', content: '缓存服务已自动扩容', type: 'info' },
        { id: 8, time: '09:55:00', content: '用户反馈处理完成 98%', type: 'info' },
      ],
    })
  }),
]
