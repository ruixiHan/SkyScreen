<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { GaugeItem } from '@/types/dashboard'

const props = defineProps<{
  data: GaugeItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

function colorOf(v: number): string {
  if (v >= 85) return '#ff4d4f'
  if (v >= 70) return '#faad14'
  return '#40a9ff'
}

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart) return
  const count = props.data.length || 1
  const step = 100 / count
  const series: echarts.GaugeSeriesOption[] = props.data.map((g, i) => {
    const centerX = `${step * (i + 0.5)}%`
    const c = colorOf(g.value)
    return {
      type: 'gauge',
      center: [centerX, '58%'],
      radius: '78%',
      startAngle: 210,
      endAngle: -30,
      min: 0,
      max: g.max,
      splitNumber: 5,
      progress: {
        show: true,
        width: 10,
        itemStyle: { color: c },
      },
      pointer: {
        length: '55%',
        width: 4,
        itemStyle: { color: c },
      },
      axisLine: {
        lineStyle: { width: 10, color: [[1, 'rgba(64, 169, 255, 0.12)']] as [number, string][] },
      },
      axisTick: { distance: -14, length: 4, lineStyle: { color: 'rgba(230, 247, 255, 0.3)' } },
      splitLine: { distance: -16, length: 8, lineStyle: { color: 'rgba(230, 247, 255, 0.4)' } },
      axisLabel: { distance: -2, color: 'rgba(230, 247, 255, 0.45)', fontSize: 8 },
      anchor: { show: true, size: 8, itemStyle: { color: c } },
      title: {
        offsetCenter: ['0%', '78%'],
        fontSize: 13,
        color: 'rgba(230, 247, 255, 0.85)',
      },
      detail: {
        valueAnimation: true,
        offsetCenter: ['0%', '42%'],
        fontSize: 22,
        fontWeight: 'bolder',
        formatter: '{value}%',
        color: c,
      },
      data: [{ value: Number(g.value.toFixed(1)), name: g.name }],
    }
  })
  const option: EChartsOption = { series }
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
