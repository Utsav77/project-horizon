<script setup lang="ts">
import { computed } from 'vue'
import { useMarketDataStore } from '@/stores/marketDataStore'

// 1. Access our Pinia store.
const marketDataStore = useMarketDataStore()

// 2. Create a computed property to get the stocks.
// We convert the Map to an Array here, which is easier to work with in templates.
// This will automatically update whenever the data in the store changes.
const stockList = computed(() => Array.from(marketDataStore.stocks.values()))
</script>

<template>
  <div class="ticker-container">
    <div class="ticker-content">
      <div v-for="stock in stockList" :key="stock.symbol" class="ticker-item">
        <span class="symbol">{{ stock.symbol }}</span>
        <span class="price">{{ stock.price.toFixed(2) }}</span>
      </div>
      <div v-for="stock in stockList" :key="`${stock.symbol}-clone`" class="ticker-item">
        <span class="symbol">{{ stock.symbol }}</span>
        <span class="price">{{ stock.price.toFixed(2) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ticker-container {
  width: 100%;
  overflow: hidden;
  background-color: #1a1a1a;
  color: white;
  padding: 8px 0;
  border-bottom: 1px solid #333;
}

.ticker-content {
  display: flex;
  animation: scroll 20s linear infinite;
  width: fit-content; /* Allows the content to determine the width */
}

@keyframes scroll {
  from {
    transform: translateX(0%);
  }
  to {
    transform: translateX(-50%); /* Scrolls exactly one copy of the content */
  }
}

.ticker-item {
  display: flex;
  align-items: center;
  margin-right: 40px;
  font-size: 14px;
  flex-shrink: 0; /* Prevents items from shrinking */
}

.symbol {
  font-weight: bold;
  margin-right: 8px;
  color: #a0a0a0;
}

.price {
  font-family: 'Courier New', Courier, monospace;
  font-weight: 600;
  color: #42d392; /* Vue Green :) */
}
</style>
