import fs from 'fs'
import path from 'path'

const base = 'E:\\SkyScreen\\src'

const files = {
  'app/App.vue': `<template>
  <DashboardView />
</template>

<script setup lang="ts">
import DashboardView from '@/views/DashboardView.vue'
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html,
body,
#app {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #050d1f;
}
</style>
`,

  'components/BasePanel.vue': `<template>
  <div class="base-panel">
    <div v-if="title" class="base-panel__header">
      <div class="base-panel__title">{{ title }}</div>
      <div class="base-panel__line" />
    </div>
    <div class="base-panel__body">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<style scoped>
.base-panel {
  background: rgba(16, 28, 58, 0.6);
  border: 1px solid rgba(64, 169, 255, 0.2);
  border-radius: 4px;
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}
.base-panel__header {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(64, 169, 255, 0.15);
  position: relative;
}
.base-panel__title {
  font-size: 16px;
  font-weight: 600;
  color: #e6f7ff;
  letter-spacing: 1px;
}
.base-panel__line {
  position: absolute;
  bottom: -1px;
  left: 16px;
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #40a9ff, transparent);
}
.base-panel__body {
  flex: 1;
  padding: 12px;
  overflow: hidden;
}
</style>
`,

  'components/MetricCard.vue': `<template>
  <div class="metric-card">
    <div class="metric-card__icon" :style="{ background: iconBg }">
      <span class="metric-card__icon-text">{{ icon }}</span>
    </div>
    <div class="metric-card__content">
      <div class="metric-card__label">{{ label }}</div>
      <div class="metric-card__value" :style="{ color: valueColor }">
        {{ formattedValue }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { formatNumber, formatPercent } from '@/utils/format'

const props = defineProps<{
  label: string
  value: number
  unit?: string
  icon?: string
  iconBg?: string
  isPercent?: boolean
}>()

const formattedValue = computed(() => {
  if (props.isPercent) {
    return formatPercent(props.value)
  }
  return formatNumber(props.value) + (props.unit ? props.unit : '')
})

const valueColor = computed(() => {
  if (props.isPercent) {
    return props.value >= 90 ? '#52c41a' : props.value >= 70 ? '#faad14' : '#ff4d4f'
  }
  return '#40a9ff'
})
</script>

<style scoped>
.metric-card {
  background: rgba(16, 28, 58, 0.6);
  border: 1px solid rgba(64, 169, 255, 0.2);
  border-radius: 4px;
  backdrop-filter: blur(8px);
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: transform 0.3s ease, border-color 0.3s ease;
}
.metric-card:hover {
  transform: translateY(-2px);
  border-color: rgba(64, 169, 255, 0.5);
}
.metric-card__icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  flex-shrink: 0;
}
.metric-card__content {
  flex: 1;
  min-width: 0;
}
.metric-card__label {
  font-size: 13px;
  color: rgba(230, 247, 255, 0.65);
  margin-bottom: 4px;
}
.metric-card__value {
  font-size: 24px;
  font-weight: 700;
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
`,

  'components/ScreenHeader.vue': `<template>
  <header class="screen-header">
    <div class="screen-header__left">
      <div class="screen-header__logo">R</div>
      <div class="screen-header__brand">
        <div class="screen-header__title">如意数据大屏</div>
        <div class="screen-header__subtitle">RuyiBigScreen</div>
      </div>
    </div>
    <div class="screen-header__center">
      <div class="screen-header__decorator" />
      <h1 class="screen-header__main-title">实时数据监控中心</h1>
      <div class="screen-header__decorator" />
    </div>
    <div class="screen-header__right">
      <div class="screen-header__time">
        <span class="screen-header__date">{{ date }}</span>
        <span class="screen-header__clock">{{ clock }}</span>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const date = ref('')
const clock = ref('')

function updateTime() {
  const now = new Date()
  const pad = (n: number) => n.toString().padStart(2, '0')
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  date.value = \`\${now.getFullYear()}-\${pad(now.getMonth() + 1)}-\${pad(now.getDate())} \${weekDays[now.getDay()]}\`
  clock.value = \`\${pad(now.getHours())}:\${pad(now.getMinutes())}:\${pad(now.getSeconds())}\`
}

let timer: number
onMounted(() => {
  updateTime()
  timer = window.setInterval(updateTime, 1000)
})

onUnmounted(() => {
  window.clearInterval(timer)
})
</script>

<style scoped>
.screen-header {
  height: 64px;
  background: linear-gradient(180deg, rgba(16, 42, 94, 0.9) 0%, rgba(10, 20, 50, 0.6) 100%);
  border-bottom: 1px solid rgba(64, 169, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: relative;
}
.screen-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(64, 169, 255, 0.8), transparent);
}
.screen-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.screen-header__logo {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #40a9ff, #1890ff);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  box-shadow: 0 0 12px rgba(64, 169, 255, 0.5);
}
.screen-header__title {
  font-size: 20px;
  font-weight: 700;
  color: #e6f7ff;
  letter-spacing: 2px;
}
.screen-header__subtitle {
  font-size: 11px;
  color: rgba(230, 247, 255, 0.5);
  letter-spacing: 1px;
}
.screen-header__center {
  display: flex;
  align-items: center;
  gap: 12px;
}
.screen-header__decorator {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(64, 169, 255, 0.6), transparent);
}
.screen-header__main-title {
  font-size: 22px;
  font-weight: 700;
  color: #40a9ff;
  letter-spacing: 4px;
  margin: 0;
  text-shadow: 0 0 8px rgba(64, 169, 255, 0.4);
}
.screen-header__right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.screen-header__time {
  text-align: right;
}
.screen-header__date {
  display: block;
  font-size: 12px;
  color: rgba(230, 247, 255, 0.6);
}
.screen-header__clock {
  display: block;
  font-size: 18px;
  font-weight: 600;
  color: #e6f7ff;
  font-family: 'DIN Alternate', 'Helvetica Neue', Arial, sans-serif;
  letter-spacing: 2px;
}
</style>
`,

  'charts/LineTrendChart.vue': `<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { TrendPoint } from '@/types/dashboard'

const props = defineProps<{
  data: TrendPoint[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const option: EChartsOption = {
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.data.map((item) => item.time),
      axisLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.2)' } },
      axisLabel: { color: 'rgba(230, 247, 255, 0.6)', fontSize: 10 },
      axisTick: { show: false },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.08)' } },
      axisLabel: { color: 'rgba(230, 247, 255, 0.6)', fontSize: 10 },
    },
    series: [
      {
        name: '访问量',
        type: 'line',
        smooth: true,
        symbol: 'none',
        data: props.data.map((item) => item.value),
        lineStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: '#40a9ff' },
            { offset: 1, color: '#1890ff' },
          ]),
          width: 2,
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(64, 169, 255, 0.35)' },
            { offset: 1, color: 'rgba(64, 169, 255, 0.02)' },
          ]),
        },
      },
    ],
  }
  chart.setOption(option, true)
}

watch(() => props.data, updateChart, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
  window.removeEventListener('resize', resizeChart)
})

function resizeChart() {
  chart?.resize()
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
`,

  'charts/BarRankingChart.vue': `<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { RankingItem } from '@/types/dashboard'

const props = defineProps<{
  data: RankingItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const option: EChartsOption = {
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '3%',
      containLabel: true,
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
    },
    xAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.08)' } },
      axisLabel: { color: 'rgba(230, 247, 255, 0.6)', fontSize: 10 },
    },
    yAxis: {
      type: 'category',
      data: props.data.map((item) => item.city).reverse(),
      axisLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.2)' } },
      axisLabel: { color: 'rgba(230, 247, 255, 0.8)', fontSize: 11 },
      axisTick: { show: false },
    },
    series: [
      {
        name: '活跃度',
        type: 'bar',
        data: props.data.map((item) => item.value).reverse(),
        barWidth: 14,
        itemStyle: {
          borderRadius: [0, 3, 3, 0],
          color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
            { offset: 0, color: '#40a9ff' },
            { offset: 1, color: '#1890ff' },
          ]),
        },
        label: {
          show: true,
          position: 'right',
          color: 'rgba(230, 247, 255, 0.8)',
          fontSize: 10,
        },
      },
    ],
  }
  chart.setOption(option, true)
}

watch(() => props.data, updateChart, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
  window.removeEventListener('resize', resizeChart)
})

function resizeChart() {
  chart?.resize()
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
`,

  'charts/PieStatusChart.vue': `<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { CategoryItem } from '@/types/dashboard'

const props = defineProps<{
  data: CategoryItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

const COLORS = ['#40a9ff', '#1890ff', '#69c0ff', '#91d5ff', '#bae7ff', '#e6f7ff']

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const option: EChartsOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: { color: 'rgba(230, 247, 255, 0.7)', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        name: '分类占比',
        type: 'pie',
        radius: ['45%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: 'rgba(10, 20, 50, 0.8)',
          borderWidth: 2,
        },
        label: {
          show: false,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
            color: '#e6f7ff',
          },
          scaleSize: 6,
        },
        data: props.data.map((item, index) => ({
          ...item,
          itemStyle: { color: COLORS[index % COLORS.length] },
        })),
      },
    ],
  }
  chart.setOption(option, true)
}

watch(() => props.data, updateChart, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
  window.removeEventListener('resize', resizeChart)
})

function resizeChart() {
  chart?.resize()
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
`,

  'charts/RadarAbilityChart.vue': `<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { RadarAxis } from '@/types/dashboard'

const props = defineProps<{
  data: RadarAxis[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const option: EChartsOption = {
    tooltip: {
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
    },
    radar: {
      indicator: props.data.map((item) => ({ name: item.name, max: item.max })),
      shape: 'polygon',
      splitNumber: 4,
      axisName: {
        color: 'rgba(230, 247, 255, 0.7)',
        fontSize: 11,
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(64, 169, 255, 0.15)',
        },
      },
      splitArea: {
        areaStyle: {
          color: ['rgba(64, 169, 255, 0.02)', 'rgba(64, 169, 255, 0.05)'],
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(64, 169, 255, 0.2)',
        },
      },
    },
    series: [
      {
        name: '能力评估',
        type: 'radar',
        data: [
          {
            value: props.data.map((item) => item.value),
            name: '当前指标',
            symbol: 'circle',
            symbolSize: 6,
            itemStyle: { color: '#40a9ff' },
            lineStyle: { color: '#40a9ff', width: 2 },
            areaStyle: { color: 'rgba(64, 169, 255, 0.25)' },
          },
        ],
      },
    ],
  }
  chart.setOption(option, true)
}

watch(() => props.data, updateChart, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
  window.removeEventListener('resize', resizeChart)
})

function resizeChart() {
  chart?.resize()
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
`,

  'charts/MapOverviewChart.vue': `<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

const nodes = [
  { name: '核心服务', symbolSize: 40, x: 300, y: 300, itemStyle: { color: '#40a9ff' } },
  { name: '支付网关', symbolSize: 20, x: 200, y: 200, itemStyle: { color: '#1890ff' } },
  { name: '订单中心', symbolSize: 20, x: 400, y: 200, itemStyle: { color: '#1890ff' } },
  { name: '用户中心', symbolSize: 20, x: 200, y: 400, itemStyle: { color: '#69c0ff' } },
  { name: '商品中心', symbolSize: 20, x: 400, y: 400, itemStyle: { color: '#69c0ff' } },
  { name: '消息队列', symbolSize: 15, x: 100, y: 300, itemStyle: { color: '#91d5ff' } },
  { name: '日志服务', symbolSize: 15, x: 500, y: 300, itemStyle: { color: '#91d5ff' } },
]

const links = [
  { source: '核心服务', target: '支付网关' },
  { source: '核心服务', target: '订单中心' },
  { source: '核心服务', target: '用户中心' },
  { source: '核心服务', target: '商品中心' },
  { source: '支付网关', target: '消息队列' },
  { source: '订单中心', target: '日志服务' },
  { source: '用户中心', target: '消息队列' },
  { source: '商品中心', target: '日志服务' },
]

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const option: EChartsOption = {
    tooltip: {
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
      formatter: (params: Record<string, unknown>) => {
        if (params.dataType === 'node') {
          return \`\${params.name as string}<br/>状态: 运行中\`
        }
        return \`\${params.source as string} → \${params.target as string}\`
      },
    },
    series: [
      {
        type: 'graph',
        layout: 'none',
        data: nodes,
        links,
        roam: true,
        label: {
          show: true,
          position: 'bottom',
          color: 'rgba(230, 247, 255, 0.8)',
          fontSize: 11,
        },
        lineStyle: {
          color: 'rgba(64, 169, 255, 0.4)',
          curveness: 0.2,
          width: 1,
        },
        emphasis: {
          focus: 'adjacency',
          lineStyle: { width: 3 },
        },
      },
    ],
  }
  chart.setOption(option, true)
}

watch(() => [nodes, links], updateChart, { deep: true })

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  if (chart) {
    chart.dispose()
    chart = null
  }
  window.removeEventListener('resize', resizeChart)
})

function resizeChart() {
  chart?.resize()
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
}
</style>
`,
}

for (const [relPath, content] of Object.entries(files)) {
  const fullPath = path.join(base, relPath)
  fs.writeFileSync(fullPath, content, 'utf-8')
  console.log('Wrote:', fullPath)
}

console.log('Done fixing Vue files')
