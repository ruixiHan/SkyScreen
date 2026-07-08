<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'
import type { CategoryItem } from '@/types/dashboard'

const props = defineProps<{
  data: CategoryItem[]
  title?: string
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
  const palette = [
    '#40a9ff',
    '#1890ff',
    '#69c0ff',
    '#52c41a',
    '#faad14',
    '#ff7875',
    '#b37feb',
    '#36cfc9',
  ]
  const option: EChartsOption = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
      formatter: (p: unknown) => {
        const d = p as { name: string; value: number; percent: number }
        return `${d.name}: ${d.value} (${d.percent}%)`
      },
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: '2%',
      top: 'center',
      textStyle: { color: 'rgba(230, 247, 255, 0.7)', fontSize: 11 },
      itemWidth: 10,
      itemHeight: 10,
    },
    series: [
      {
        name: props.title ?? '分布',
        type: 'pie',
        radius: ['42%', '68%'],
        center: ['34%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 4,
          borderColor: 'rgba(10, 20, 50, 0.8)',
          borderWidth: 2,
        },
        label: { show: false },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
            color: '#e6f7ff',
            formatter: '{b}\n{d}%',
          },
          scaleSize: 6,
        },
        data: props.data.map((item, i) => ({
          ...item,
          itemStyle: { color: palette[i % palette.length] },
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
