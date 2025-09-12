// src/stores/marketDataStore.ts
import { defineStore } from 'pinia'
import { ref, type Ref } from 'vue'

// 1. We define an interface for the shape of our stock data.
// This is the "contract" that our data must follow throughout the app.
export interface StockData {
  symbol: string
  price: number
  timestamp: number
}

export const useMarketDataStore = defineStore('marketData', () => {
  // --- STATE ---
  // 2. We explicitly type our state. It's a Ref containing a Map where the
  // key is a string (the stock symbol) and the value is a StockData object.
  const stocks: Ref<Map<string, StockData>> = ref(new Map())

  // --- ACTIONS ---
  // 3. We type the parameter for our action, ensuring only valid data can be passed.
  function updateStock(stockData: StockData) {
    stocks.value.set(stockData.symbol, stockData)
  }

  return {
    stocks,
    updateStock,
  }
})
