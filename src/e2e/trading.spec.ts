import { test, expect } from '@playwright/test'

test.describe('Trading Dashboard - Connection Test', () => {
  test('should load the page and connect to the WebSocket server', async ({ page }) => {
    // 1. Go to the app
    await page.goto('/')

    // --- The Smoke Test ---
    // We will do one and only one thing:
    // Wait for the WebSocket to connect, which we know has happened
    // when the status banner (e.g., "Connecting...", "Disconnected...")
    // is no longer rendered (v-if="status !== 'connected'").
    //
    // If this test passes, our CI server setup is 100% correct.
    await expect(page.locator('.status-banner')).toBeHidden({ timeout: 15000 })

    // If we get here, the test is a success.
  })
})
