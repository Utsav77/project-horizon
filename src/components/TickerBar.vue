<script setup lang="ts">
import { useMarketDataStore } from '@/stores/marketDataStore'
import { computed } from 'vue'

const marketStore = useMarketDataStore()

// Use the new getter. It's already an array!
// We wrap it in a computed() so it remains reactive.
const tickerStocks = computed(() => marketStore.stocksAsArray)
</script>

<template>
  <div class="ticker-bar-container">
    <div class="ticker-track">
      <div v-for="stock in tickerStocks" :key="stock.symbol" class="ticker-item">
        <span class="symbol">{{ stock.symbol }}</span>
        <span class="price">{{ stock.price.toFixed(2) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Add your ticker bar styles here */
.ticker-bar-container {
  width: 100%;
  background-color: #222;
  color: #fff;
  padding: 0.5rem 0;
  overflow: hidden;
  white-space: nowrap;
}

.ticker-track {
  display: inline-block;
  /* You would typically add a scrolling animation here */
}

.ticker-item {
  display: inline-block;
  padding: 0 1.5rem;
}

.symbol {
  font-weight: 600;
  margin-right: 0.5rem;
}
</style>
