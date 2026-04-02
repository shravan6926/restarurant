// =============================================
//  menu.js — Menu rendering and cart logic
//  Used by: menu-veg.html, menu-nonveg.html
// =============================================

// ── This variable is set by each menu page before loading this script ──
// menuType = 'veg' or 'nonveg'

let activeCategory = 'All'

// ── Build category filter buttons ──
function buildCategoryFilter(items) {
  const categories = ['All', ...new Set(items.map(i => i.category))]
  const bar = document.getElementById('categoryBar')
  if (!bar) return

  bar.innerHTML = categories.map(cat => `
    <button 
      class="filter-btn ${cat === activeCategory ? 'active' : ''}" 
      onclick="filterByCategory('${cat}')">
      ${cat}
    </button>
  `).join('')
}

// ── Filter items when category button is clicked ──
function filterByCategory(cat) {
  activeCategory = cat
  const items = menuType === 'veg' ? menuData.veg : menuData.nonveg
  buildCategoryFilter(items)
  renderMenuItems(items)
}

// ── Render all menu cards ──
function renderMenuItems(allItems) {
  const items = activeCategory === 'All'
    ? allItems
    : allItems.filter(i => i.category === activeCategory)

  const grid = document.getElementById('menuGrid')
  if (!grid) return

  if (items.length === 0) {
    grid.innerHTML = `<p style="color:var(--muted);padding:40px 0">No items in this category.</p>`
    return
  }

  grid.innerHTML = items.map(item => `
    <div class="menu-card">
      <div class="menu-card-img">
        ${item.emoji}
        <span class="veg-badge ${item.veg ? 'veg' : 'non-veg'}">
          ${item.veg ? '🟢 Veg' : '🔴 Non-Veg'}
        </span>
      </div>
      <div class="menu-card-body">
        <div class="menu-card-name">${item.name}</div>
        <div class="menu-card-desc">${item.desc}</div>
        <div class="menu-card-footer">
          <div class="price">₹${item.price}</div>
          <button class="add-btn" onclick="addToCart('${item.id}')">+ Add</button>
        </div>
      </div>
    </div>
  `).join('')
}

// ── Add item to cart ──
function addToCart(itemId) {
  const cart = getCart()
  cart[itemId] = (cart[itemId] || 0) + 1
  saveCart(cart)
  updateCartBadge()
  showToast('✅ Added to cart!')
}

// ── Initialize menu page ──
document.addEventListener('DOMContentLoaded', () => {
  const items = menuType === 'veg' ? menuData.veg : menuData.nonveg
  buildCategoryFilter(items)
  renderMenuItems(items)
})
