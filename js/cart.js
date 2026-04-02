// =============================================
//  cart.js — Updated to send orders to SERVER
// =============================================

// ── Server URL — change this after deploying to Render ──
// During local testing:  http://localhost:3000
// After deploying:       https://your-app-name.onrender.com
const SERVER_URL = window.location.origin  // Automatically uses correct URL

// ── Combine all items into one lookup map ──
function getAllItems() {
  const all = {}
  ;[...menuData.veg, ...menuData.nonveg].forEach(item => {
    all[item.id] = item
  })
  return all
}

// ── Render full cart page ──
function renderCart() {
  const cart     = getCart()
  const allItems = getAllItems()
  const keys     = Object.keys(cart).filter(id => cart[id] > 0)
  const container= document.getElementById('cartContent')
  if (!container) return

  if (keys.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <div class="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <a href="../pages/menu-veg.html" class="btn-gold">Browse Veg Menu</a>
        &nbsp;
        <a href="../pages/menu-nonveg.html" class="btn-outline" style="margin-top:10px">Browse Non-Veg Menu</a>
      </div>`
    return
  }

  let subtotal = 0
  keys.forEach(id => {
    const item = allItems[id]
    if (item) subtotal += item.price * cart[id]
  })
  const tax   = Math.round(subtotal * 0.05)
  const total = subtotal + tax

  const itemsHTML = keys.map(id => {
    const item = allItems[id]
    if (!item) return ''
    const qty = cart[id]
    return `
      <div class="cart-item" id="cartItem-${id}">
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price} × ${qty} = <strong>₹${item.price * qty}</strong></div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty('${id}', -1)">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="changeQty('${id}', +1)">+</button>
        </div>
        <button class="remove-btn" onclick="removeItem('${id}')">🗑 Remove</button>
      </div>`
  }).join('')

  container.innerHTML = `
    <div class="cart-layout">
      <div class="cart-items-section">
        <h2>Your Items (${keys.length})</h2>
        ${itemsHTML}
      </div>
      <div class="order-summary">
        <h2>Order Summary</h2>
        <div class="summary-row"><span>Subtotal</span><span>₹${subtotal}</span></div>
        <div class="summary-row"><span>GST (5%)</span><span>₹${tax}</span></div>
        <hr class="summary-divider">
        <div class="summary-total"><span>Total</span><span>₹${total}</span></div>
        <input class="table-input" id="tableNumber"
          placeholder="Enter your Table Number (e.g. Table 4)" maxlength="20"/>
        <button class="place-order-btn" id="placeOrderBtn" onclick="placeOrder(${total})">
          Place Order →
        </button>
        <a href="../pages/menu-veg.html" class="continue-link">← Continue Shopping</a>
      </div>
    </div>`
}

// ── Change item quantity ──
function changeQty(id, delta) {
  const cart = getCart()
  cart[id] = (cart[id] || 0) + delta
  if (cart[id] <= 0) delete cart[id]
  saveCart(cart)
  updateCartBadge()
  renderCart()
}

// ── Remove item completely ──
function removeItem(id) {
  const cart = getCart()
  delete cart[id]
  saveCart(cart)
  updateCartBadge()
  renderCart()
  showToast('🗑 Item removed from cart')
}

// ── Place order → send to SERVER ──
async function placeOrder(total) {
  const tableInput = document.getElementById('tableNumber')
  const table = tableInput ? tableInput.value.trim() : ''

  if (!table) {
    tableInput.style.borderColor = 'var(--red)'
    tableInput.placeholder = '⚠ Please enter your table number!'
    tableInput.focus()
    return
  }

  // Disable button to prevent double click
  const btn = document.getElementById('placeOrderBtn')
  btn.disabled    = true
  btn.textContent = '⏳ Placing Order...'

  const cart     = getCart()
  const allItems = getAllItems()

  // Build order object to send to server
  const orderData = {
    table: table,
    items: Object.keys(cart).map(id => {
      const item = allItems[id]
      return {
        name:  item.name,
        emoji: item.emoji,
        qty:   cart[id],
        price: item.price
      }
    }),
    total: total
  }

  try {
    // ── SEND ORDER TO SERVER ──
    // fetch() is the built-in browser function to talk to a server
    const response = await fetch(`${SERVER_URL}/api/orders`, {
      method:  'POST',                          // POST = sending new data
      headers: { 'Content-Type': 'application/json' }, // Tell server we're sending JSON
      body:    JSON.stringify(orderData)        // Convert object to JSON text
    })

    const result = await response.json()        // Read server's response

    if (result.success) {
      // Order saved on server successfully!
      saveCart({})          // Clear cart
      updateCartBadge()
      showToast('🎉 Order placed! Chef will prepare soon.')
      setTimeout(() => { window.location.href = '../index.html' }, 1800)
    } else {
      throw new Error(result.message)
    }

  } catch (error) {
    // Something went wrong (server down, network issue etc)
    console.error('Order failed:', error)
    showToast('❌ Could not place order. Please try again.', 'error')
    btn.disabled    = false
    btn.textContent = 'Place Order →'
  }
}

document.addEventListener('DOMContentLoaded', () => { renderCart() })