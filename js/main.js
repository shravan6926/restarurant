// =============================================
//  main.js — Shared logic across all pages
//  Handles: cart badge, toast, active nav link
// =============================================

// ── Cart stored in localStorage so it persists across pages ──
function getCart() {
  const data = localStorage.getItem('ss_cart')
  return data ? JSON.parse(data) : {}
}

function saveCart(cart) {
  localStorage.setItem('ss_cart', JSON.stringify(cart))
}

// ── Update cart badge count in navbar ──
function updateCartBadge() {
  const cart  = getCart()
  const total = Object.values(cart).reduce((a, b) => a + b, 0)
  const badge = document.getElementById('cartBadge')
  if (!badge) return
  badge.textContent = total
  badge.style.display = total > 0 ? 'flex' : 'none'
}

// ── Show toast message ──
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast')
  if (!t) return
  t.textContent = msg
  t.style.background = type === 'error' ? '#c0392b' : '#27ae60'
  t.classList.add('show')
  setTimeout(() => t.classList.remove('show'), 2800)
}

// ── Mark active nav link based on current page ──
function markActiveNav() {
  const path  = window.location.pathname
  const links = document.querySelectorAll('.nav-links a')
  links.forEach(link => {
    // Get just the filename from the href
    const href = link.getAttribute('href')
    if (
      (href === '../index.html' && (path.endsWith('index.html') || path.endsWith('/'))) ||
      (href && path.includes(href.replace('../', '').replace('./', '')))
    ) {
      link.classList.add('active')
    }
  })
}

// ── Run on every page load ──
document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge()
  markActiveNav()
})
