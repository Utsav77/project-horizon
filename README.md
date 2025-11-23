Project Horizon: A Production-Grade Trading Dashboard

Project Horizon is a high-fidelity, real-time trading dashboard application built in Vue 3. It serves as a portfolio piece showcasing a production-grade frontend architecture, robust state management, and a comprehensive, automated testing pipeline.

This project was built following the principles of Project Horizon, a methodology focused on making deliberate, senior level engineering decisions to ensure the final product is performant, robust, and maintainable.

1. Architecture & System Design

State Separation: We intentionally separated state into three distinct Pinia stores: marketDataStore (global, high-frequency "Data State"), portfolioStore (user-specific "Business State"), and uiStore (UI interaction state).

Data Normalization: Holdings in the portfolioStore are stored as a Record<string, Holding> (an object/map) instead of an array. This provides O(1) (constant time) access for updates, which is far more performant than an O(n) array search during high-frequency trades.

Encapsulation (Fat Store, Skinny Component): All business logic (e.g., "can I afford this trade?", "calculate portfolio value") lives inside the Pinia store actions and getters. This makes the logic safe, reusable, and easy to unit test, leaving the Vue components simple and declarative.

2. Performance & Optimization

State Updates: We use a "sliding window" for stock history in the marketDataStore, capping it at 50 points to prevent memory leaks and ensure stable performance over long sessions.

Chart Rendering: The ECharts component uses a single, deep watch on the history array to drive setOption. This declarative approach is more robust and performant than imperative appendData calls.

Bundle Size: We use "tree-shaking" when importing ECharts (e.g., import { LineChart } from 'echarts/charts') to ensure the final production bundle remains as small as possible.

Derived State: We leverage Pinia getters (stocksAsArray, totalPortfolioValue) for all calculations. These are cached and only re-run when their dependencies change, making them highly efficient.

3. Robustness & Error Handling

Connection State: The application is fully state-aware. A global ConnectionStatus banner informs the user of 'connecting', 'disconnected', and 'failed' states, driven by the useWebSocket composable.

Exponential Backoff: Our useWebSocket composable doesn't just "retry every 5s." It uses an exponential backoff with jitter, which is the production-grade standard for gracefully handling server downtime without overwhelming the server.

Defensive UI: The "Buy/Sell" buttons are automatically disabled if the WebSocket is not connected (isConnected getter), preventing a user from trading on stale data.

Resilient Parsing: The JSON.parse call in useWebSocket is wrapped in a try...catch block, making our app immune to crashes from malformed server messages.

Safe Math: We refactored the portfolioStore to use integers (paise) for all monetary calculations, completely avoiding floating-point precision errors (e.g., 0.1 + 0.2). All portfolio values are stored as integers and only formatted as currency at the "edge" (in the UI).

4. Testing & Validation

Unit Tests (Vitest): We have a complete unit test suite for our Pinia stores (portfolioStore.spec.ts, marketDataStore.spec.ts), proving our business logic is correct. We used vi.mock to mock dependencies between stores.

End-to-End Tests (Playwright): We have a comprehensive E2E test suite (trading.spec.ts) that runs in a full CI (Continuous Integration) pipeline.

CI/CD Pipeline (GitHub Actions): We have a professional-grade CI pipeline (.github/workflows/playwright.yml) that:

Runs two parallel jobs: unit-tests and e2e-tests.

Caches npm dependencies and Playwright browsers for fast execution.

Runs on every pull request to main or dev, guaranteeing code quality.

Correctly launches both the Vite server and the mock WebSocket server for E2E tests.

Comprehensive E2E Suite: Our E2E tests cover:

"Smoke Test": Proves the app loads and connects to the WebSocket.

"Happy Path" (Buy/Sell): Verifies the full lifecycle of a buy and a sell trade, including all UI updates and calculations.

"Unhappy Path" (Robustness): Veres the "Buy" button is disabled with insufficient funds and the "Sell" button is disabled with insufficient shares.

🛠️ Technology Stack

Framework: Vue 3 (Composition API)

Language: TypeScript

State Management: Pinia (3 stores: data, portfolio, UI)

Data: Mock WebSocket server (server/index.js)

Styling: Scoped CSS (Dark Mode theme)

Charting: ECharts (with tree-shaking)

Testing:

Unit: Vitest

E2E: Playwright

Build Tool: Vite

CI/CD: GitHub Actions

🏁 Getting Started

Prerequisites

Node.js v20+

npm

Running Locally

Clone the repository:

git clone [https://github.com/](https://github.com/)<Utsav77>/project-horizon.git
cd project-horizon

Install dependencies:

npm install

Run the development server:

npm run dev

This command uses concurrently to automatically start two servers:

The Vite dev server (frontend) on http://localhost:5173

The Mock WebSocket server (backend) on http://localhost:8080

Open the application:
Open http://localhost:5173 in your browser.

🧪 Testing

This project has two test suites, both of which are run in our GitHub Actions CI pipeline.

Unit Tests (Vitest)

This suite tests the business logic inside the Pinia stores.

# Run all unit tests

npm run test

End-to-End Tests (Playwright)

This suite launches a real browser, starts both servers, and tests the full user flow.

# Run all E2E tests (headless, like in CI)

npm run test:e2e

# Run E2E tests in a visible browser ("headed" mode)

npm run test:e2e -- --headed

# View the latest E2E test report

npm run test:e2e:report

## Troubleshooting

### WebSocket Connection Issues

- Ensure both servers are running
- Check firewall settings for port 8080
- Try `npm run dev -- --host` if on WSL

### Build Errors

- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node version: `node -v` (requires 20+)
