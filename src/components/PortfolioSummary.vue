<script setup lang="ts">
import { computed } from 'vue'
import { usePortfolioStore } from '@/stores/portfolioStore'

const portfolioStore = usePortfolioStore()

// Helper to format currency
const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

// We use the store's getters for these values
const totalValue = computed(() => portfolioStore.totalPortfolioValue)
const cashBalance = computed(() => portfolioStore.cash)
const holdingsValue = computed(() => portfolioStore.totalHoldingsValue)
</script>

<template>
  <div class="portfolio-summary">
    <div class="summary-item total">
      <h3>Net Worth</h3>
      <p class="value big">{{ formatCurrency(totalValue) }}</p>
    </div>

    <div class="divider"></div>

    <div class="summary-item">
      <h3>Cash Balance</h3>
      <p class="value">{{ formatCurrency(cashBalance) }}</p>
    </div>

    <div class="summary-item">
      <h3>Holdings Value</h3>
      <p class="value">{{ formatCurrency(holdingsValue) }}</p>
    </div>
  </div>
</template>

<style scoped>
.portfolio-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #2c2c2c; /* Matches the chart background */
  padding: 1.5rem 2rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
}

.summary-item h3 {
  font-size: 0.9rem;
  color: #a0a0a0;
  margin: 0 0 0.5rem 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.summary-item .value {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  color: #fff;
}

.summary-item.total .value.big {
  font-size: 2.5rem;
  color: #42d392; /* Vue Green for the main number */
}

.divider {
  width: 1px;
  height: 50px;
  background-color: #444;
  margin: 0 2rem;
}
</style>
