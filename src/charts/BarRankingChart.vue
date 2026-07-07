<template>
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
