<template>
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
    grid: { left: '3%', right: '5%', bottom: '3%', top: '14%', containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(16, 28, 58, 0.9)',
      borderColor: 'rgba(64, 169, 255, 0.3)',
      textStyle: { color: '#e6f7ff' },
    },
    legend: {
      data: ['CPU使用率', '内存使用率', '磁盘使用率', '平均负载'],
      textStyle: { color: 'rgba(230, 247, 255, 0.7)', fontSize: 11 },
      top: 0,
      icon: 'roundRect',
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.data.map((d) => d.time),
      axisLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.2)' } },
      axisLabel: {
        color: 'rgba(230, 247, 255, 0.6)',
        fontSize: 10,
        interval: Math.ceil(props.data.length / 8),
      },
      axisTick: { show: false },
    },
    yAxis: [
      {
        type: 'value',
        name: '使用率(%)',
        max: 100,
        nameTextStyle: { color: 'rgba(230, 247, 255, 0.5)', fontSize: 10 },
        splitLine: { lineStyle: { color: 'rgba(64, 169, 255, 0.08)' } },
        axisLabel: { color: 'rgba(230, 247, 255, 0.6)', fontSize: 10, formatter: '{value}' },
      },
      {
        type: 'value',
        name: '负载',
        nameTextStyle: { color: 'rgba(230, 247, 255, 0.5)', fontSize: 10 },
        splitLine: { show: false },
        axisLabel: { color: 'rgba(230, 247, 255, 0.6)', fontSize: 10 },
      },
    ],
    series: [
      lineSeries(
        'CPU使用率',
        props.data.map((d) => d.cpu),
        '#40a9ff',
        'rgba(64, 169, 255, 0.35)',
      ),
      lineSeries(
        '内存使用率',
        props.data.map((d) => d.mem),
        '#52c41a',
        'rgba(82, 196, 26, 0.3)',
      ),
      lineSeries(
        '磁盘使用率',
        props.data.map((d) => d.disk),
        '#faad14',
        'rgba(250, 173, 20, 0.25)',
      ),
      {
        name: '平均负载',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        symbol: 'none',
        data: props.data.map((d) => Number(d.load.toFixed(2))),
        lineStyle: { color: '#ff7875', width: 1.5, type: 'dashed' },
      },
    ],
  }
  chart.setOption(option, true)
}

function lineSeries(
  name: string,
  data: number[],
  color: string,
  areaTop: string,
): echarts.LineSeriesOption {
  return {
    name,
    type: 'line',
    smooth: true,
    symbol: 'none',
    data,
    lineStyle: { color, width: 2 },
    areaStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: areaTop },
        { offset: 1, color: 'rgba(64, 169, 255, 0.01)' },
      ]),
    },
  }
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
