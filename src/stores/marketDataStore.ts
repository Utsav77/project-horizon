// src/stores/marketDataStore.ts

import { defineStore } from 'pinia'

// ... (interfaces remain the same) ...
export interface StockData {
  price: number
  history: number[]
}
export interface MarketDataState {
  stocks: Record<string, StockData>
}
// ...

export const useMarketDataStore = defineStore('marketData', {
  state: (): MarketDataState => ({
    stocks: {},
  }),

  actions: {
    // ... processIncomingMessage action ...
    processIncomingMessage(data: { symbol: string; price: number }) {
      const { symbol, price } = data

      if (!this.stocks[symbol]) {
        this.stocks[symbol] = {
          price: price,
          history: [price],
        }
      } else {
        this.stocks[symbol].price = price
        this.stocks[symbol].history.push(price)
        if (this.stocks[symbol].history.length > 50) {
          // MAX_HISTORY_LENGTH
          this.stocks[symbol].history.shift()
        }
      }
    },
  },

  getters: {
    getStock: (state) => {
      return (symbol: string): StockData | undefined => state.stocks[symbol]
    },
    getStockHistory: (state) => {
      return (symbol: string): number[] => {
        return state.stocks[symbol]?.history || []
      }
    },

    // ## ADD THIS NEW GETTER ##
    // This transforms our state object into an array for components like TickerBar
    stocksAsArray: (state) => {
      return Object.entries(state.stocks).map(([symbol, data]) => {
        return {
          symbol: symbol,
          price: data.price,
          // We can add price change logic here later
        }
      })
    },
  },
})
