<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { HostStatus, RankingItem } from '@/types/dashboard'

const props = defineProps<{
  data: RankingItem[]
  unit?: string
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

const STATUS_COLOR: Record<HostStatus, string> = {
  healthy: '#40a9ff',
  warning: '#faad14',
  critical: '#ff4d4f',
}

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const sorted = [...props.data].reverse()
  const option: EChartsOption = {
    grid: { left: '3%', right: '12%', bottom: '3%', top: '3%', containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
      formatter: (p: unknown) => {
        const arr = p as Array<{ name: string; value: number }>
        const d = arr[0]
        return `${d.name}<br/>使用率: <b>${d.value}${props.unit ?? ''}</b>`
      },
    },
    xAxis: {
      type: 'value',
      max: 100,
      splitLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.08)' } },
      axisLabel: { color: 'rgba(230, 247, 255, 0.6)', fontSize: 10, formatter: '{value}' },
    },
    yAxis: {
      type: 'category',
      data: sorted.map((d) => d.name),
      axisLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.2)' } },
      axisLabel: { color: 'rgba(230, 247, 255, 0.8)', fontSize: 10 },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: sorted.map((d) => ({
          value: d.value,
          itemStyle: {
            borderRadius: [0, 3, 3, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: STATUS_COLOR[d.status] },
              { offset: 1, color: 'rgba(64, 169, 255, 0.35)' },
            ]),
          },
        })),
        barWidth: 12,
        label: {
          show: true,
          position: 'right',
          color: 'rgba(230, 247, 255, 0.85)',
          fontSize: 10,
          formatter: `{c}${props.unit ?? ''}`,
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
