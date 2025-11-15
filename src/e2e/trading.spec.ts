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
  /**
   * Test 1: The "Smoke Test"
   * This confirms our CI server setup is 100% correct.
   * It proves that both servers start and the app can connect to the WebSocket.
   */
  test('should load the page and connect to the WebSocket server', async ({ page }) => {
    // 1. Go to the app
    await page.goto('/')

    // 2. Wait for the WebSocket to connect, which we know has happened
    // when the status banner is no longer rendered (v-if="status !== 'connected'").
    await expect(page.locator('.status-banner')).toBeHidden({ timeout: 15000 })
  })

  /**
   * Test 2: The "Full Trade Flow"
   * This test builds on the smoke test. It waits for the connection,
   * then patiently waits for a *specific* stock, and then executes a trade.
   */
  test('should execute a successful buy trade', async ({ page }) => {
    // We'll test the "Buy" flow for INFY
    const stockToTest = 'INFY'
    const quantityToBuy = 5

    // 1. Go to the app
    await page.goto('/')

    // --- STEP 1: Wait for the connection (same as smoke test) ---
    await expect(page.locator('.status-banner')).toBeHidden({ timeout: 15000 })

    // --- STEP 2: Wait patiently for our *specific* stock data ---
    // We know the connection is good, so now we just wait for the
    // mock server to randomly send an 'INFY' update. We give this a
    // generous timeout to ensure it's not a flaky test.
    await expect(page.getByRole('listitem').filter({ hasText: stockToTest })).toBeVisible({
      timeout: 20000,
    })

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
