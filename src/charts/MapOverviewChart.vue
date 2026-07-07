<template>
  <div ref="chartRef" class="chart-container" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import * as echarts from 'echarts'
import type { EChartsOption } from 'echarts'

const props = defineProps<{
  value?: number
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
  const gaugeValue = props.value ?? 98.6
  const option: EChartsOption = {
    series: [
      {
        type: 'gauge',
        center: ['50%', '50%'],
        radius: '70%',
        startAngle: 90,
        endAngle: -270,
        pointer: {
          show: true,
          length: '50%',
          width: 5,
          itemStyle: { color: '#40a9ff' },
        },
        progress: {
          show: true,
          width: 14,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#40a9ff' },
              { offset: 1, color: '#1890ff' },
            ]),
          },
        },
        axisLine: {
          lineStyle: {
            width: 14,
            color: [[1, 'rgba(64, 169, 255, 0.12)']],
          },
        },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        anchor: { show: false },
        title: {
          offsetCenter: ['0%', '28%'],
          fontSize: 13,
          color: 'rgba(230, 247, 255, 0.7)',
        },
        detail: {
          valueAnimation: true,
          width: '60%',
          lineHeight: 36,
          borderRadius: 8,
          offsetCenter: ['0%', '8%'],
          fontSize: 36,
          fontWeight: 'bolder',
          formatter: '{value}%',
          color: '#e6f7ff',
        },
        data: [
          {
            value: gaugeValue,
            name: '系统健康度',
          },
        ],
      },
      {
        type: 'gauge',
        center: ['50%', '50%'],
        radius: '70%',
        startAngle: 90,
        endAngle: -270,
        pointer: { show: false },
        progress: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { show: false },
        anchor: { show: false },
        title: { show: false },
        detail: {
          valueAnimation: true,
          width: '60%',
          lineHeight: 36,
          borderRadius: 8,
          offsetCenter: ['0%', '-18%'],
          fontSize: 15,
          formatter: () => '运行正常',
          color: '#52c41a',
        },
      },
    ],
  }
  chart.setOption(option, true)
}

watch(() => props.value, updateChart, { deep: true })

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
