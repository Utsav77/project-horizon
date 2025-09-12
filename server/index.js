// server/index.js
import { WebSocketServer } from 'ws'

const wss = new WebSocketServer({ port: 8080 })

const stocks = [
  { symbol: 'RELIANCE', price: 2850.0 },
  { symbol: 'TCS', price: 3800.0 },
  { symbol: 'HDFCBANK', price: 1500.0 },
  { symbol: 'INFY', price: 1600.0 },
]

console.log('Mock WebSocket server started on port 8080')

wss.on('connection', (ws) => {
  console.log('Client connected')

  const interval = setInterval(() => {
    // Pick a random stock and update its price
    const stock = stocks[Math.floor(Math.random() * stocks.length)]
    const priceChange = (Math.random() - 0.5) * 10 // Random change between -5 and +5
    stock.price = parseFloat((stock.price + priceChange).toFixed(2))

    const message = {
      type: 'stock_update',
      payload: {
        symbol: stock.symbol,
        price: stock.price,
        timestamp: Date.now(),
      },
    }

    // Send the update to the connected client
    ws.send(JSON.stringify(message))
  }, 1000) // Send an update every second

  ws.on('close', () => {
    console.log('Client disconnected')
    clearInterval(interval)
  })
})
