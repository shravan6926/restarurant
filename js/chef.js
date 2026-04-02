// =============================================
//  chef.js — Updated to fetch orders from SERVER
// =============================================

const CHEF_PIN  = '1234'   // ⚠️ Change before going live!
const SERVER_URL = window.location.origin

let pinBuffer       = ''
let autoLogoutTimer = null
let pollingInterval = null   // For auto-refreshing orders
let activeFilter    = 'all'

// ══════════════════════════
//  PIN PAD LOGIC
// ══════════════════════════

function pinInput(digit) {
  if (pinBuffer.length >= 4) return
  pinBuffer += digit
  updateDots()
  if (pinBuffer.length === 4) setTimeout(submitPin, 180)
}

function pinBackspace() {
  pinBuffer = pinBuffer.slice(0, -1)
  updateDots()
  clearError()
}

function submitPin() {
  if (pinBuffer === CHEF_PIN) {
    document.getElementById('loginBox').style.display = 'none'
    document.getElementById('chefDashboard').classList.add('active')
    fetchAndRenderOrders()   // Load orders immediately on login
    startPolling()           // Then keep refreshing every 5 seconds
    resetAutoLogout()
  } else {
    showPinError('❌ Wrong PIN. Please try again.')
    shakeDots()
    setTimeout(() => { pinBuffer = ''; updateDots() }, 600)
  }
}

function updateDots() {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById('pd' + i)
    if (!dot) continue
    dot.classList.toggle('filled', i < pinBuffer.length)
    dot.classList.remove('error')
  }
}

function shakeDots() {
  for (let i = 0; i < 4; i++) {
    const dot = document.getElementById('pd' + i)
    if (dot) { dot.classList.add('error'); dot.classList.remove('filled') }
  }
}

function showPinError(msg) {
  const el = document.getElementById('pinError')
  if (el) el.textContent = msg
}

function clearError() {
  const el = document.getElementById('pinError')
  if (el) el.textContent = ''
}

// ══════════════════════════
//  FETCH ORDERS FROM SERVER
// ══════════════════════════

// ── Fetch all orders from server and display them ──
async function fetchAndRenderOrders() {
  try {
    // Ask server for all orders
    const response = await fetch(`${SERVER_URL}/api/orders`)
    const result   = await response.json()

    if (result.success) {
      renderOrders(result.orders)   // Display the orders
    }
  } catch (error) {
    console.error('Failed to fetch orders:', error)
    // Show error on dashboard
    const container = document.getElementById('ordersContainer')
    if (container) {
      container.innerHTML = `
        <div class="orders-empty">
          <div class="empty-icon">⚠️</div>
          <p>Cannot connect to server. Check your connection.</p>
        </div>`
    }
  }
}

// ── Auto-refresh: fetch orders every 5 seconds ──
// This is called "polling" — we keep asking server "any new orders?"
function startPolling() {
  // Clear any existing polling first
  if (pollingInterval) clearInterval(pollingInterval)

  pollingInterval = setInterval(() => {
    fetchAndRenderOrders()
  }, 5000)   // 5000 milliseconds = 5 seconds

  console.log('🔄 Started polling for new orders every 5 seconds')
}

function stopPolling() {
  if (pollingInterval) {
    clearInterval(pollingInterval)
    pollingInterval = null
    console.log('⏹ Stopped polling')
  }
}

// ══════════════════════════
//  RENDER ORDERS ON SCREEN
// ══════════════════════════

function renderOrders(allOrders) {
  // Filter by active tab (all / pending / preparing / done)
  const orders = activeFilter === 'all'
    ? allOrders
    : allOrders.filter(o => o.status === activeFilter)

  // Update filter button styles
  document.querySelectorAll('.order-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === activeFilter)
  })

  const container = document.getElementById('ordersContainer')
  if (!container) return

  if (orders.length === 0) {
    const messages = {
      all:       'No orders yet. Waiting for customers... 🍳',
      pending:   'No pending orders right now.',
      preparing: 'No orders currently being prepared.',
      done:      'No completed orders yet.'
    }
    container.innerHTML = `
      <div class="orders-empty">
        <div class="empty-icon">🍳</div>
        <p>${messages[activeFilter]}</p>
      </div>`
    return
  }

  container.innerHTML = orders.map(order => `
    <div class="order-ticket status-${order.status}">
      <div class="ticket-header">
        <div>
          <div class="ticket-id">${order.id}</div>
          <div class="ticket-table">📍 ${order.table}</div>
        </div>
        <div class="ticket-time">🕐 ${order.time}</div>
      </div>

      <div class="ticket-items">
        ${order.items.map(item => `
          <div class="ticket-item">
            <span>${item.emoji} ${item.name} × ${item.qty}</span>
            <span class="ticket-item-price">₹${item.price * item.qty}</span>
          </div>
        `).join('')}
      </div>

      <div class="ticket-footer">
        <div class="ticket-total">Total: ₹${order.total}</div>
        <div style="display:flex;gap:8px;align-items:center">
          ${order.status !== 'done' ? `
            <button class="status-btn status-${order.status}"
              onclick="updateOrderStatus('${order.id}', '${order.status === 'pending' ? 'preparing' : 'done'}')">
              ${order.status === 'pending' ? '⏳ Start Cooking' : '🍳 Mark Done'}
            </button>
          ` : `<span class="status-btn status-done">✅ Completed</span>`}
          <button onclick="deleteOrder('${order.id}')"
            style="background:none;border:1px solid var(--border);color:var(--muted);
                   padding:6px 10px;border-radius:6px;cursor:pointer;font-size:.75rem">
            🗑
          </button>
        </div>
      </div>
    </div>
  `).join('')
}

// ── Switch filter tab ──
function setFilter(filter) {
  activeFilter = filter
  fetchAndRenderOrders()
  resetAutoLogout()
}

// ══════════════════════════
//  UPDATE ORDER STATUS
// ══════════════════════════

async function updateOrderStatus(orderId, newStatus) {
  try {
    // Send update to server using PUT method
    const response = await fetch(`${SERVER_URL}/api/orders/${orderId}/status`, {
      method:  'PUT',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ status: newStatus })
    })

    const result = await response.json()

    if (result.success) {
      fetchAndRenderOrders()   // Refresh the display
      resetAutoLogout()
    }
  } catch (error) {
    console.error('Failed to update order:', error)
    showToast('❌ Could not update order. Try again.', 'error')
  }
}

// ══════════════════════════
//  DELETE ORDER
// ══════════════════════════

async function deleteOrder(orderId) {
  if (!confirm('Delete this order?')) return

  try {
    const response = await fetch(`${SERVER_URL}/api/orders/${orderId}`, {
      method: 'DELETE'
    })

    const result = await response.json()
    if (result.success) fetchAndRenderOrders()

  } catch (error) {
    console.error('Failed to delete order:', error)
  }
}

// ══════════════════════════
//  LOGOUT
// ══════════════════════════

function chefLogout() {
  stopPolling()
  clearTimeout(autoLogoutTimer)
  pinBuffer = ''
  document.getElementById('loginBox').style.display = 'block'
  document.getElementById('chefDashboard').classList.remove('active')
  updateDots()
  clearError()
  showToast('👋 Logged out successfully')
}

function resetAutoLogout() {
  clearTimeout(autoLogoutTimer)
  autoLogoutTimer = setTimeout(() => {
    chefLogout()
    alert('⏰ Auto-logged out after 10 minutes of inactivity.')
  }, 10 * 60 * 1000)
}

// ── Initialize ──
document.addEventListener('DOMContentLoaded', () => { updateDots() })