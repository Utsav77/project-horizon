import { defineStore } from 'pinia'
import { useMarketDataStore } from './marketDataStore'

// 1. Define the shape of a single holding
export interface Holding {
  symbol: string
  quantity: number
  // We can add average cost basis later if we want to track profit/loss per trade
}

// 2. Define the shape of our portfolio state
export interface PortfolioState {
  cash: number // This will now be in paise
  holdings: Record<string, Holding>
}

export const usePortfolioStore = defineStore('portfolio', {
  state: (): PortfolioState => ({
    // Store ₹10,000.00 as 1,000,000 paise
    cash: 1000000,
    holdings: {},
  }),

  getters: {
    // This getter now returns an integer (paise)
    totalHoldingsValue(state): number {
      const marketStore = useMarketDataStore()

      return Object.values(state.holdings).reduce((total, holding) => {
        const currentPrice = marketStore.stocks[holding.symbol]?.price ?? 0
        // Convert price to paise for calculation
        const priceInPaise = Math.round(currentPrice * 100)
        return total + holding.quantity * priceInPaise
      }, 0)
    },

    // This getter also returns an integer (paise)
    totalPortfolioValue(state): number {
      return state.cash + this.totalHoldingsValue
    },
  },

  actions: {
    buyStock(symbol: string, quantity: number, currentPrice: number): boolean {
      // All calculations are done in paise
      const priceInPaise = Math.round(currentPrice * 100)
      const costInPaise = priceInPaise * quantity

      if (costInPaise > this.cash) {
        console.error('Trade failed: Insufficient funds.')
        return false
      }

      this.cash -= costInPaise

      if (this.holdings[symbol]) {
        this.holdings[symbol].quantity += quantity
      } else {
        this.holdings[symbol] = {
          symbol: symbol,
          quantity: quantity,
        }
      }
      return true
    },

    /**
     * SELL Action
     * Validates ownership and updates cash/holdings.
     * Returns true if successful, false otherwise.
     */
    sellStock(symbol: string, quantity: number, currentPrice: number): boolean {
      // Check 1: Do we own this stock?
      if (!this.holdings[symbol]) {
        console.error('Trade failed: Stock not held.')
        return false
      }
      if (quantity > this.holdings[symbol].quantity) {
        console.error('Trade failed: Not enough shares to sell.')
        return false
      }

      // Execute Trade All calculations are done in paise
      const priceInPaise = Math.round(currentPrice * 100)
      const proceedsInPaise = priceInPaise * quantity
      this.cash += proceedsInPaise
      this.holdings[symbol].quantity -= quantity

      if (this.holdings[symbol].quantity === 0) {
        delete this.holdings[symbol]
      }
      return true
    },
  },
})
