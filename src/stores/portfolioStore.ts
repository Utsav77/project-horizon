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
  cash: number
  holdings: Record<string, Holding> // We use a Record (Object) for O(1) access by symbol
}

export const usePortfolioStore = defineStore('portfolio', {
  // 3. Initial State
  state: (): PortfolioState => ({
    cash: 10000, // Starting balance of $10,000
    holdings: {},
  }),

  // 4. Getters (Computed values)
  getters: {
    // Calculate the total value of all stocks currently held
    totalHoldingsValue(state): number {
      const marketStore = useMarketDataStore()

      return Object.values(state.holdings).reduce((total, holding) => {
        // Get real-time price from the market store. Default to 0 if not found.
        const currentPrice = marketStore.stocks[holding.symbol]?.price ?? 0
        return total + holding.quantity * currentPrice
      }, 0)
    },

    // Total Net Worth (Cash + Stock Value)
    totalPortfolioValue(state): number {
      return state.cash + this.totalHoldingsValue
    },
  },

  // 5. Actions (Business Logic)
  actions: {
    /**
     * BUY Action
     * Validates funds and updates cash/holdings.
     * Returns true if successful, false otherwise.
     */
    buyStock(symbol: string, quantity: number, currentPrice: number): boolean {
      const cost = currentPrice * quantity

      // Check 1: Insufficient Funds
      if (cost > this.cash) {
        console.error('Trade failed: Insufficient funds.')
        return false
      }

      // Execute Trade
      this.cash -= cost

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

      const holding = this.holdings[symbol]

      // Check 2: Do we have enough shares?
      if (quantity > holding.quantity) {
        console.error('Trade failed: Not enough shares to sell.')
        return false
      }

      // Execute Trade
      const proceeds = currentPrice * quantity
      this.cash += proceeds
      holding.quantity -= quantity

      // Cleanup: Remove the holding object if quantity is 0
      if (holding.quantity === 0) {
        delete this.holdings[symbol]
      }
      return true
    },
  },
})
