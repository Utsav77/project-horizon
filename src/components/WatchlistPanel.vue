<script setup lang="ts">
import { ref } from 'vue'

// For now, we use a hardcoded list of stocks.
const mockWatchlist = [
  { symbol: 'RELIANCE', price: 2850.75, change: 1.25 },
  { symbol: 'TCS', price: 3800.0, change: -0.5 },
  { symbol: 'HDFCBANK', price: 1500.0, change: 0.8 },
  { symbol: 'INFY', price: 1600.0, change: -2.1 },
]

// A ref to keep track of which stock is currently selected.
const selectedSymbol = ref('RELIANCE')

function selectStock(symbol: string) {
  selectedSymbol.value = symbol
}
</script>

<template>
  <div class="watchlist-container">
    <h2>Watchlist</h2>
    <ul>
      <li
        v-for="stock in mockWatchlist"
        :key="stock.symbol"
        @click="selectStock(stock.symbol)"
        :class="{ selected: stock.symbol === selectedSymbol }"
      >
        <div class="symbol-info">
          <span class="symbol">{{ stock.symbol }}</span>
          <span class="price">${{ stock.price.toFixed(2) }}</span>
        </div>
        <div class="change-info">
          <span :class="stock.change >= 0 ? 'positive' : 'negative'">
            {{ stock.change.toFixed(2) }}%
          </span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.watchlist-container {
  width: 300px;
  background-color: #1e1e1e;
  padding: 16px;
  border-right: 1px solid #333;
  color: #fff;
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
