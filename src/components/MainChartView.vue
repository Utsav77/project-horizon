<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

// Register the necessary components for ECharts
// This is "tree-shaking" - we only import what we need, which is great for bundle size.
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  LineChart,
  CanvasRenderer,
])

// This ref will hold the DOM element for our chart
const chartDom = ref<HTMLElement | null>(null)
// This ref will hold the chart instance
const chartInstance = ref<echarts.ECharts | null>(null)

// This is our static mock data for the initial chart
const mockChartOption = {
  tooltip: {
    trigger: 'axis',
  },
  xAxis: {
    type: 'category',
    data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  yAxis: {
    type: 'value',
    scale: true, // Ensures the axis scales to the data
  },
  series: [
    {
      name: 'GOOGL',
      data: [2830, 2835, 2840, 2838, 2845, 2850, 2845.5],
      type: 'line',
      smooth: true,
      showSymbol: false,
      lineStyle: {
        color: '#1967d2',
        width: 2,
      },
    },
  ],
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true,
  },
}

// When the component is mounted, initialize the chart
onMounted(() => {
  if (chartDom.value) {
    chartInstance.value = echarts.init(chartDom.value)
    chartInstance.value.setOption(mockChartOption)
  }
})

// When the component is unmounted, destroy the chart instance to prevent memory leaks
onUnmounted(() => {
  if (chartInstance.value) {
    chartInstance.value.dispose()
  }
})
</script>

<template>
  <div class="chart-view-container">
    <header class="chart-header">
      <div class="asset-info">
        <h2 class="asset-symbol">GOOGL</h2>
        <p class="asset-name">Alphabet Inc.</p>
      </div>
      <div class="asset-price">
        <h2 class="current-price">2,845.50</h2>
        <p class="price-change text-success">+15.25 (0.54%)</p>
      </div>
    </header>

    <div ref="chartDom" class="chart-main"></div>

    <footer class="chart-controls">
      <button class="time-range-btn active">1D</button>
      <button class="time-range-btn">5D</button>
      <button class="time-range-btn">1M</button>
      <button class="time-range-btn">6M</button>
      <button class="time-range-btn">1Y</button>
      <button class="time-range-btn">Max</button>
    </footer>
  </div>
</template>

<style scoped>
.chart-view-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-color: #1e1e1e;
  color: #fff;
  padding: 24px;
}

.header h2 {
  margin: 0;
  font-size: 24px;
}

.header p {
  margin: 4px 0 0 0;
  color: #a0a0a0;
  font-size: 14px;
}

.chart-main {
  width: 100%;
  height: 400px;
  background-color: #f7f7f7;
  border-radius: 4px;
  margin-bottom: 1rem;
}
</style>
