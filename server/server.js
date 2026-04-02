// =============================================
//  server.js — Spice & Soul Restaurant Backend
//  This is the BRAIN of your restaurant app
//  It receives orders and sends them to chef
// =============================================

// ── Step 1: Import required packages ──
const express = require('express')   // Framework to build server
const cors    = require('cors')      // Allows frontend to talk to backend
const fs      = require('fs')        // Built-in: reads/writes files
const path    = require('path')      // Built-in: handles file paths

// ── Step 2: Create the server app ──
const app  = express()
const PORT = process.env.PORT || 3000  // Use Render's port OR 3000 locally

// ── Step 3: Middleware (runs before every request) ──
app.use(cors())              // Allow all origins to connect
app.use(express.json())      // Allow server to understand JSON data
app.use(express.static(path.join(__dirname, '..')))  // Serve your HTML files

// ── Step 4: Database file path ──
// We use a simple JSON file as database (great for learning!)
const DB_FILE = path.join(__dirname, 'orders.json')

// ── Step 5: Helper functions to read/write database ──

// Read all orders from the JSON file
function readOrders() {
  try {
    // Check if file exists
    if (!fs.existsSync(DB_FILE)) {
      // If not, create empty file
      fs.writeFileSync(DB_FILE, JSON.stringify([]))
      return []
    }
    // Read the file and convert JSON text to JavaScript array
    const data = fs.readFileSync(DB_FILE, 'utf8')
    return JSON.parse(data)
  } catch (error) {
    console.error('Error reading orders:', error)
    return []
  }
}

// Save orders array back to the JSON file
function writeOrders(orders) {
  try {
    // Convert JavaScript array to JSON text and save
    fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2))
    return true
  } catch (error) {
    console.error('Error writing orders:', error)
    return false
  }
}

// =============================================
//  API ROUTES
//  These are the "doors" to your server
//  Frontend calls these URLs to get/send data
// =============================================

// ──────────────────────────────────────────
//  ROUTE 1: GET /api/orders
//  WHO USES IT: Chef dashboard
//  WHAT IT DOES: Returns all orders
//  HOW TO TEST: Open browser → localhost:3000/api/orders
// ──────────────────────────────────────────
app.get('/api/orders', (req, res) => {
  console.log('📋 Chef requested all orders')

  const orders = readOrders()

  // Send orders back to whoever asked
  res.json({
    success: true,
    count:   orders.length,
    orders:  orders
  })
})

// ──────────────────────────────────────────
//  ROUTE 2: POST /api/orders
//  WHO USES IT: Customer when placing order
//  WHAT IT DOES: Saves new order to database
//  RECEIVES: Order object from frontend
// ──────────────────────────────────────────
app.post('/api/orders', (req, res) => {
  console.log('🛒 New order received!')

  // Get order data sent from customer's browser
  const orderData = req.body

  // Validate — make sure order has required fields
  if (!orderData.table || !orderData.items || orderData.items.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid order — table number and items are required'
    })
  }

  // Create a proper order object
  const newOrder = {
    id:        '#' + Date.now().toString().slice(-5),  // Unique ID using timestamp
    table:     orderData.table,
    items:     orderData.items,
    total:     orderData.total,
    status:    'pending',   // Always starts as pending
    createdAt: new Date().toISOString(),
    time:      new Date().toLocaleTimeString('en-IN', {
      hour:   '2-digit',
      minute: '2-digit'
    })
  }

  // Read existing orders, add new one, save back
  const orders = readOrders()
  orders.unshift(newOrder)  // Add to beginning (newest first)
  writeOrders(orders)

  console.log(`✅ Order ${newOrder.id} saved — Table: ${newOrder.table}`)

  // Send response back to customer's browser
  res.status(201).json({
    success: true,
    message: 'Order placed successfully!',
    order:   newOrder
  })
})

// ──────────────────────────────────────────
//  ROUTE 3: PUT /api/orders/:id/status
//  WHO USES IT: Chef when updating order status
//  WHAT IT DOES: Changes pending → preparing → done
//  :id means the order ID comes in the URL
// ──────────────────────────────────────────
app.put('/api/orders/:id/status', (req, res) => {
  const orderId   = req.params.id   // Get ID from URL
  const newStatus = req.body.status // Get new status from request body

  console.log(`🍳 Chef updating order ${orderId} → ${newStatus}`)

  // Validate status value
  const validStatuses = ['pending', 'preparing', 'done']
  if (!validStatuses.includes(newStatus)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid status. Must be: pending, preparing, or done'
    })
  }

  // Find and update the order
  const orders = readOrders()
  const index  = orders.findIndex(o => o.id === orderId)

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    })
  }

  orders[index].status    = newStatus
  orders[index].updatedAt = new Date().toISOString()
  writeOrders(orders)

  console.log(`✅ Order ${orderId} updated to ${newStatus}`)

  res.json({
    success: true,
    message: `Order updated to ${newStatus}`,
    order:   orders[index]
  })
})

// ──────────────────────────────────────────
//  ROUTE 4: DELETE /api/orders/:id
//  WHO USES IT: Chef to remove completed orders
//  WHAT IT DOES: Deletes order from database
// ──────────────────────────────────────────
app.delete('/api/orders/:id', (req, res) => {
  const orderId = req.params.id

  console.log(`🗑 Deleting order ${orderId}`)

  const orders    = readOrders()
  const filtered  = orders.filter(o => o.id !== orderId)

  if (filtered.length === orders.length) {
    return res.status(404).json({
      success: false,
      message: 'Order not found'
    })
  }

  writeOrders(filtered)

  res.json({
    success: true,
    message: 'Order deleted'
  })
})

// ──────────────────────────────────────────
//  ROUTE 5: GET /api/health
//  WHO USES IT: Anyone to check server is running
//  HOW TO TEST: localhost:3000/api/health
// ──────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: '✅ Spice & Soul server is running!',
    time:    new Date().toLocaleString('en-IN')
  })
})

// ── Step 6: Start the server ──
app.listen(PORT, () => {
  console.log('╔════════════════════════════════════╗')
  console.log('║   🍛 Spice & Soul Server Started   ║')
  console.log(`║   Running on port ${PORT}              ║`)
  console.log(`║   Open: http://localhost:${PORT}       ║`)
  console.log('╚════════════════════════════════════╝')
})