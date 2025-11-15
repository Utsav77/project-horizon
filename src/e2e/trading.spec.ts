import { test, expect } from '@playwright/test'

// Helper function to parse currency text (e.g., "₹1,000,000.00")
// into a number (1000000).
const parseCurrency = (text: string | null): number => {
  if (!text) return 0
  return parseFloat(text.replace(/[^0-9.-]+/g, ''))
}

// Helper function to format our number back into the expected currency string
const formatToINR = (value: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(value)
}

test.describe('Trading Dashboard E2E Flow', () => {
  // We'll test the "Buy" flow for INFY
  const stockToTest = 'INFY'
  const quantityToBuy = 5

  test('should execute a successful buy trade', async ({ page }) => {
    // 1. Go to the app
    await page.goto('/')

    // --- FIX: WAIT FOR THE APP TO BE TRULY READY ---
    // Wait for the WebSocket to connect, which we know has happened
    // when the status banner is no longer rendered (v-if="status !== 'connected'")
    // We give this a longer timeout, as the CI environment can be slow.
    await expect(page.locator('.status-banner')).toBeHidden({ timeout: 15000 })

    // 2. Wait for the app to be ready by checking for the stock in the watchlist
    // Now that we know the app is connected, this should pass.
    await expect(page.getByRole('listitem').filter({ hasText: stockToTest })).toBeVisible()

    // 3. Select the stock
    await page.getByRole('listitem').filter({ hasText: stockToTest }).click()
    await expect(page.getByRole('heading', { name: stockToTest, exact: true })).toBeVisible()

    // 4. Get initial state from the DOM
    const cashLocator = page
      .locator('.summary-item')
      .filter({ hasText: 'Cash Balance' })
      .locator('.value')

    const priceLocator = page.locator('.live-price .value')

    const initialCashText = await cashLocator.textContent()
    const currentPriceText = await priceLocator.textContent()

    const initialCash = parseCurrency(initialCashText) // e.g., 1000000.00
    const currentPrice = parseCurrency(currentPriceText) // e.g., 895.20

    // Ensure we have valid data before proceeding
    expect(initialCash).toBeGreaterThan(0)
    expect(currentPrice).toBeGreaterThan(0)

    // 5. Calculate the expected result
    const cost = currentPrice * quantityToBuy
    const expectedNewCash = initialCash - cost

    // 6. Perform the trade
    await page.locator('input[type="number"]').fill(quantityToBuy.toString())
    await page.getByRole('button', { name: `BUY ${stockToTest}` }).click()

    // 7. Verify the UI updates to the new, calculated values

    // Check for the success message
    await expect(page.getByText(/Successfully bought/)).toBeVisible()

    // Check that the cash balance updated correctly
    await expect(cashLocator).toHaveText(formatToINR(expectedNewCash))

    // ---- Click the 'Sell' tab to make the 'Shares Owned' row visible ----
    await page.getByRole('button', { name: 'Sell' }).click()
    // ----------------------------------------------------------------------

    // Check that the shares owned updated
    const sharesLocator = page
      .locator('.order-summary .row')
      .filter({ hasText: 'Shares Owned' })
      .locator('.cash')

    await expect(sharesLocator).toHaveText(quantityToBuy.toString())
  })
})
