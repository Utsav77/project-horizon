<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import * as echarts from 'echarts/core'
import { LineChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
} from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

import { useMarketDataStore } from '@/stores/marketDataStore'
import { useUiStore } from '@/stores/uiStore'

// --- ECharts Registration ---
echarts.use([
  TitleComponent,
  TooltipComponent,
  GridComponent,
  LegendComponent,
  LineChart,
  CanvasRenderer,
])

// --- Store and State ---
const marketStore = useMarketDataStore()
const uiStore = useUiStore()
const chartDom = ref<HTMLElement | null>(null)
const chartInstance = ref<echarts.ECharts | null>(null)

const chartSymbol = computed(() => uiStore.selectedSymbol)
const currentStockData = computed(() => {
  return marketStore.stocks[chartSymbol.value]
})

const currentStockChange = computed(() => {
  if (!currentStockData.value || !currentStockData.value.history.length) {
    return { percent: 0, absolute: 0 }
  }

  const openPrice = currentStockData.value.history[0]
  const currentPrice = currentStockData.value.price

  if (openPrice === 0) {
    return { percent: 0, absolute: 0 }
  }

  const absolute = currentPrice - openPrice
  const percent = (absolute / openPrice) * 100

  return { percent, absolute }
})

// --- Chart Initialization ---
function initChart() {
  if (chartDom.value) {
    chartInstance.value = echarts.init(chartDom.value, 'dark')
    chartInstance.value.setOption({
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#2a2a2a',
        borderColor: '#333',
        textStyle: { color: '#fff' },
      },
      xAxis: {
        type: 'category',
        data: [],
        axisLine: { lineStyle: { color: '#a0a0a0' } },
        axisLabel: { color: '#a0a0a0' },
      },
      yAxis: {
        type: 'value',
        scale: true,
        axisLine: { lineStyle: { color: '#a0a0a0' } },
        axisLabel: { color: '#a0a0a0' },
        splitLine: { lineStyle: { color: '#333' } },
      },
      series: [
        {
          name: chartSymbol.value,
          data: [],
          type: 'line',
          smooth: true,
          showSymbol: false,
          lineStyle: { color: '#007bff', width: 2 },
        },
      ],
      grid: { left: '50px', right: '20px', bottom: '50px', top: '20px' },
    })
  }
}

// --- Lifecycle Hooks ---
onMounted(() => {
  initChart()
})

onUnmounted(() => {
  chartInstance.value?.dispose()
})

// --- [ THE NEW, SINGLE WATCH ] ---
// We watch the history array for the selected symbol
watch(
  () => marketStore.getStockHistory(chartSymbol.value),
  (newHistory) => {
    if (!chartInstance.value) {
      return // Chart not ready
    }

    // This one function now handles BOTH:
    // 1. New stock selection (the history array is completely replaced)
    // 2. New price tick (a new item is pushed to the history array)
    //
    // By using setOption, we update the data and x-axis labels together,
    // which is more robust and solves the error.
    chartInstance.value.setOption({
      xAxis: {
        data: newHistory.map((_, index) => index),
      },
      series: [
        {
          name: chartSymbol.value,
          data: newHistory,
        },
      ],
    })
  },
  {
    deep: true, // This is crucial. It tells Vue to watch for items being added/removed from the array.
    immediate: true, // This runs the watch handler immediately on load to populate the initial chart.
  },
)

// [ The second 'watch' on price that caused the 'appendData' error has been removed ]
</script>

<template>
  <div class="chart-view-container">
    <header class="chart-header">
      <div class="asset-info">
        <h2 class="asset-symbol">{{ chartSymbol }}</h2>
        <p class="asset-name">Live Stock Chart</p>
      </div>
      <div class="asset-price">
        <h2 class="current-price">
          {{ currentStockData?.price.toFixed(2) ?? 'Loading...' }}
        </h2>

        <p
          class="price-change"
          :class="currentStockChange.percent >= 0 ? 'text-success' : 'text-danger'"
        >
          {{ currentStockChange.absolute.toFixed(2) }}
          ({{ currentStockChange.percent.toFixed(2) }}%)
        </p>
      </div>
    </header>

    <div ref="chartDom" class="chart-main"></div>
  </div>
</template>

<style scoped>
/* Your existing styles are perfect for the dark theme */
.chart-view-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  background-color: #1e1e1e;
  color: #fff;
  padding: 24px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}
.asset-symbol {
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
}
.asset-name {
  font-size: 1rem;
  color: #a0a0a0;
  margin: 0;
}
.asset-price {
  text-align: right;
}
.current-price {
  font-size: 2rem;
  font-weight: 600;
  margin: 0;
}
.price-change {
  font-size: 1rem;
  margin: 0;
}
.text-success {
  color: #42d392;
}
.text-danger {
  color: #ff4d4f;
}

.chart-main {
  width: 100%;
  height: 400px;
  /* 4. This background color is the
    fallback for the chart
  */
  background-color: #1e1e1e;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.chart-controls {
  display: flex;
  gap: 0.5rem;
}
.time-range-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #333;
  background-color: #2a2a2a;
  color: #fff;
  border-radius: 20px;
  cursor: pointer;
  font-weight: 500;
}
.time-range-btn:hover {
  background-color: #333;
}
.time-range-btn.active {
  background-color: #007bff;
  border-color: #007bff;
}
</style>
