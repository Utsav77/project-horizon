<script setup lang="ts">
import { computed } from 'vue'
import { useMarketDataStore } from '@/stores/marketDataStore'
import { useUiStore } from '@/stores/uiStore' // 1. Import the new UI store

const marketStore = useMarketDataStore()
const uiStore = useUiStore() // 2. Get the UI store instance

const watchlistStocks = computed(() => marketStore.stocksAsArray)

function selectStock(symbol: string) {
  // 3. Call the action to update the global state
  uiStore.selectSymbol(symbol)
}
</script>

<template>
  <div class="watchlist-container">
    <h2>Watchlist</h2>
    <ul>
      <li
        v-for="stock in watchlistStocks"
        :key="stock.symbol"
        @click="selectStock(stock.symbol)"
        :class="{ selected: stock.symbol === uiStore.selectedSymbol }"
      >
        <div class="symbol-info">
          <span class="symbol">{{ stock.symbol }}</span>
          <span class="price">${{ stock.price.toFixed(2) }}</span>
        </div>
        <div class="change-info">
          <span :class="stock.changePercent >= 0 ? 'positive' : 'negative'">
            {{ stock.changePercent.toFixed(2) }}%
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
/* ... (styles from your file are good) ... */
.watchlist-container {
  width: 300px;
  background-color: #1e1e1e;
  padding: 16px;
  border-right: 1px solid #333;
  color: #fff;
  /* Ensure it doesn't shrink */
  flex-shrink: 0;
}
h2 {
  margin-top: 0;
  font-size: 18px;
}
ul {
  list-style-type: none;
  padding: 0;
  margin: 0;
}
li {
  display: flex;
  justify-content: space-between;
  padding: 12px 8px;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}
li:hover {
  background-color: #2a2a2a;
}
li.selected {
  background-color: #007bff;
}
.symbol-info {
  display: flex;
  flex-direction: column;
}
.symbol {
  font-weight: bold;
}
.price {
  font-size: 14px;
  color: #a0a0a0;
  margin-top: 4px;
}
.change-info {
  display: flex;
  align-items: center;
  font-weight: bold;
}
.positive {
  color: #42d392; /* Vue Green */
}
.negative {
  color: #ff4d4f;
}
</style>
