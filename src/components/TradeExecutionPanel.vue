<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { useUiStore } from '@/stores/uiStore'
import { useMarketDataStore } from '@/stores/marketDataStore'
import { usePortfolioStore } from '@/stores/portfolioStore'
import { useCurrency } from '@/composables/useCurrency'

// --- Stores ---
const uiStore = useUiStore()
const marketStore = useMarketDataStore()
const portfolioStore = usePortfolioStore()
const { formatAsCurrency, formatPaiseAsCurrency } = useCurrency()

// --- Local State ---
const quantity = ref(1)
const tradeType = ref<'BUY' | 'SELL'>('BUY')
const feedbackMessage = reactive({ text: '', type: '' })

// --- Computed Data ---
const symbol = computed(() => uiStore.selectedSymbol)
// This is a float (e.g., 895.20)
const currentPrice = computed(() => marketStore.stocks[symbol.value]?.price ?? 0)

// This is also a float, for display
const estimatedTotal = computed(() => {
  return currentPrice.value * quantity.value
})

// Check if the trade is valid (for disabling the button)
const isValidTrade = computed(() => {
  if (marketStore.connectionStatus !== 'connected') return false
  if (quantity.value <= 0) return false
  if (currentPrice.value <= 0) return false

  // Compare paise to paise
  const costInPaise = Math.round(currentPrice.value * 100) * quantity.value
  if (tradeType.value === 'BUY') {
    return costInPaise <= portfolioStore.cash
  } else {
    const holding = portfolioStore.holdings[symbol.value]
    return holding && holding.quantity >= quantity.value
  }
})

// --- Actions ---
function executeTrade() {
  feedbackMessage.text = ''
  let success = false

  // We pass the float price. The store handles conversion.
  if (tradeType.value === 'BUY') {
    success = portfolioStore.buyStock(symbol.value, quantity.value, currentPrice.value)
  } else {
    success = portfolioStore.sellStock(symbol.value, quantity.value, currentPrice.value)
  }

  if (success) {
    feedbackMessage.text = `Successfully ${
      tradeType.value === 'BUY' ? 'bought' : 'sold'
    } ${quantity.value} shares of ${symbol.value}`
    feedbackMessage.type = 'success'
    quantity.value = 1
  } else {
    feedbackMessage.text = tradeType.value === 'BUY' ? 'Insufficient Funds' : 'Insufficient Shares'
    feedbackMessage.type = 'error'
  }

  setTimeout(() => {
    feedbackMessage.text = ''
  }, 3000)
}
</script>

<template>
  <div class="trade-panel">
    <header>
      <h2>Trade {{ symbol }}</h2>
      <div class="live-price">
        <span class="label">Current Price</span>
        <!-- Use float formatter -->
        <span class="value">{{ formatAsCurrency(currentPrice) }}</span>
      </div>
    </header>

    <div class="trade-controls">
      <div class="tabs">
        <button
          class="tab"
          :class="{ active: tradeType === 'BUY', buy: tradeType === 'BUY' }"
          @click="tradeType = 'BUY'"
        >
          Buy
        </button>
        <button
          class="tab"
          :class="{ active: tradeType === 'SELL', sell: tradeType === 'SELL' }"
          @click="tradeType = 'SELL'"
        >
          Sell
        </button>
      </div>

      <div class="input-group">
        <label>Quantity</label>
        <input type="number" v-model.number="quantity" min="1" />
      </div>

      <div class="order-summary">
        <div class="row">
          <span>Estimate Cost</span>
          <span class="total">{{ formatAsCurrency(estimatedTotal) }}</span>
        </div>
        <div class="row" v-if="tradeType === 'BUY'">
          <span>Cash Available</span>
          <span class="cash">{{ formatPaiseAsCurrency(portfolioStore.cash) }}</span>
        </div>
        <div class="row" v-if="tradeType === 'SELL'">
          <span>Shares Owned</span>
          <span class="cash">{{ portfolioStore.holdings[symbol]?.quantity ?? 0 }}</span>
        </div>
      </div>

      <button
        class="execute-btn"
        :class="tradeType === 'BUY' ? 'btn-buy' : 'btn-sell'"
        :disabled="!isValidTrade"
        @click="executeTrade"
      >
        {{ marketStore.connectionStatus !== 'connected' ? 'Offline' : tradeType + ' ' + symbol }}
      </button>

      <p v-if="feedbackMessage.text" class="feedback" :class="feedbackMessage.type">
        {{ feedbackMessage.text }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.trade-panel {
  width: 300px;
  background-color: #1e1e1e;
  border-left: 1px solid #333;
  padding: 1.5rem;
  color: #fff;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

header {
  margin-bottom: 2rem;
}

h2 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
}

.live-price {
  display: flex;
  justify-content: space-between;
  color: #a0a0a0;
  font-size: 0.9rem;
}

.tabs {
  display: flex;
  background-color: #2a2a2a;
  border-radius: 6px;
  padding: 4px;
  margin-bottom: 1.5rem;
}

.tab {
  flex: 1;
  background: transparent;
  border: none;
  color: #a0a0a0;
  padding: 8px;
  cursor: pointer;
  font-weight: 600;
  border-radius: 4px;
  transition: all 0.2s;
}

.tab.active.buy {
  background-color: #42d392; /* Green */
  color: #000;
}

.tab.active.sell {
  background-color: #ff4d4f; /* Red */
  color: #fff;
}

.input-group {
  margin-bottom: 1.5rem;
}

.input-group label {
  display: block;
  color: #a0a0a0;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}

.input-group input {
  width: 100%;
  padding: 10px;
  background-color: #2a2a2a;
  border: 1px solid #333;
  border-radius: 4px;
  color: #fff;
  font-size: 1.1rem;
}

.input-group input:focus {
  outline: 1px solid #007bff;
}

.order-summary {
  background-color: #252525;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1.5rem;
}

.row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
  color: #ccc;
}

.row:last-child {
  margin-bottom: 0;
}

.total {
  font-weight: bold;
  color: #fff;
}

.execute-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: opacity 0.2s;
}

.execute-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-buy {
  background-color: #42d392;
  color: #000;
}

.btn-sell {
  background-color: #ff4d4f;
  color: #fff;
}

.feedback {
  margin-top: 1rem;
  text-align: center;
  font-size: 0.9rem;
  padding: 8px;
  border-radius: 4px;
}

.feedback.success {
  background-color: rgba(66, 211, 146, 0.1);
  color: #42d392;
}

.feedback.error {
  background-color: rgba(255, 77, 79, 0.1);
  color: #ff4d4f;
}
</style>
