<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { RadarItem } from '@/types/dashboard'

const props = defineProps<{
  data: RadarItem[]
}>()

const chartRef = ref<HTMLDivElement | null>(null)
let chart: echarts.ECharts | null = null

function initChart() {
  if (!chartRef.value) return
  chart = echarts.init(chartRef.value)
  updateChart()
}

function updateChart() {
  if (!chart || !props.data || props.data.length === 0) return
  const option: EChartsOption = {
    tooltip: {
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
    },
    radar: {
      indicator: props.data.map((d) => ({ name: d.name, max: d.max })),
      shape: 'polygon',
      splitNumber: 4,
      radius: '62%',
      center: ['50%', '54%'],
      axisName: { color: 'rgba(230, 247, 255, 0.75)', fontSize: 11 },
      splitLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.15)' } },
      splitArea: { areaStyle: { color: ['rgba(64, 169, 255, 0.02)', 'rgba(64, 169, 255, 0.05)'] } },
      axisLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.2)' } },
    },
    series: [
      {
        name: '集群资源画像',
        type: 'radar',
        data: [
          {
            value: props.data.map((d) => d.value),
            name: '资源负载',
            symbol: 'circle',
            symbolSize: 5,
            itemStyle: { color: '#40a9ff' },
            lineStyle: { color: '#40a9ff', width: 2 },
            areaStyle: { color: 'rgba(64, 169, 255, 0.28)' },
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
