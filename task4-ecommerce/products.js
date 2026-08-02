// ===== Shared Product Data & Cart Utilities =====
// Used across index.html, product.html, and cart.html

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', category: 'electronics', price: 79, rating: 4.5, icon: '🎧', description: 'Over-ear wireless headphones with noise isolation and 20-hour battery life.' },
  { id: 2, name: 'Smart Watch', category: 'electronics', price: 149, rating: 4.2, icon: '⌚', description: 'Fitness tracking smart watch with heart-rate monitor and notifications.' },
  { id: 3, name: 'Bluetooth Speaker', category: 'electronics', price: 45, rating: 4.0, icon: '🔊', description: 'Portable waterproof speaker with rich bass and 12-hour playtime.' },
  { id: 4, name: 'Denim Jacket', category: 'fashion', price: 59, rating: 4.3, icon: '🧥', description: 'Classic fit denim jacket, perfect for layering in any season.' },
  { id: 5, name: 'Running Shoes', category: 'fashion', price: 89, rating: 4.6, icon: '👟', description: 'Lightweight running shoes with breathable mesh and cushioned sole.' },
  { id: 6, name: 'Leather Wallet', category: 'fashion', price: 25, rating: 4.1, icon: '👛', description: 'Genuine leather bifold wallet with RFID-blocking technology.' },
  { id: 7, name: 'Table Lamp', category: 'home', price: 35, rating: 4.4, icon: '💡', description: 'Adjustable LED table lamp with warm and cool light settings.' },
  { id: 8, name: 'Ceramic Mug Set', category: 'home', price: 20, rating: 4.7, icon: '☕', description: 'Set of 4 handcrafted ceramic mugs, microwave and dishwasher safe.' },
  { id: 9, name: 'Throw Blanket', category: 'home', price: 40, rating: 4.2, icon: '🛋️', description: 'Soft fleece throw blanket, perfect for the couch or bed.' },
  { id: 10, name: 'JavaScript Handbook', category: 'books', price: 18, rating: 4.8, icon: '📘', description: 'A beginner-friendly guide to modern JavaScript fundamentals.' },
  { id: 11, name: 'Design Patterns Guide', category: 'books', price: 30, rating: 4.5, icon: '📗', description: 'Practical software design patterns explained with real examples.' },
  { id: 12, name: 'Fiction Bestseller', category: 'books', price: 15, rating: 4.3, icon: '📕', description: 'An award-winning novel that topped bestseller lists this year.' }
];

const CART_STORAGE_KEY = 'apexplanet_ecommerce_cart';

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

/* ---------- Cart Storage Helpers ---------- */
function getCart() {
  const stored = localStorage.getItem(CART_STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
  // Cart shape: { productId: quantity, ... }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(productId, qty = 1) {
  const cart = getCart();
  const key = String(productId);
  cart[key] = (cart[key] || 0) + qty;
  saveCart(cart);
}

function updateCartQty(productId, qty) {
  const cart = getCart();
  const key = String(productId);
  if (qty <= 0) {
    delete cart[key];
  } else {
    cart[key] = qty;
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart();
  delete cart[String(productId)];
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_STORAGE_KEY);
}

function getCartItemCount() {
  const cart = getCart();
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function getCartTotal() {
  const cart = getCart();
  let total = 0;
  for (const id in cart) {
    const product = getProductById(id);
    if (product) total += product.price * cart[id];
  }
  return total;
}

/* ---------- Update Cart Badge in Navbar (runs on every page) ---------- */
document.addEventListener('DOMContentLoaded', function () {
  const cartCountEl = document.getElementById('cartCount');
  if (cartCountEl) {
    const count = getCartItemCount();
    cartCountEl.textContent = count;
    cartCountEl.style.display = count > 0 ? 'inline-flex' : 'none';
  }
});
