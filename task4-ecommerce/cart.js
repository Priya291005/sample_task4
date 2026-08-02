// ===== Cart Page: Display, Update Quantities, Remove, Totals =====

document.addEventListener('DOMContentLoaded', function () {

  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const emptyCartMsg = document.getElementById('emptyCartMsg');
  const summaryCard = document.getElementById('summaryCard');
  const subtotalValue = document.getElementById('subtotalValue');
  const shippingValue = document.getElementById('shippingValue');
  const totalValue = document.getElementById('totalValue');
  const clearCartBtn = document.getElementById('clearCartBtn');

  const SHIPPING_FLAT_RATE = 5;

  function renderCart() {
    const cart = getCart();
    const productIds = Object.keys(cart);

    cartItemsContainer.innerHTML = '';

    if (productIds.length === 0) {
      emptyCartMsg.style.display = 'block';
      summaryCard.style.display = 'none';
      updateCartBadge();
      return;
    }

    emptyCartMsg.style.display = 'none';
    summaryCard.style.display = 'block';

    productIds.forEach((id) => {
      const product = getProductById(id);
      if (!product) return;

      const qty = cart[id];
      const itemTotal = product.price * qty;

      const itemEl = document.createElement('div');
      itemEl.classList.add('cart-item');
      itemEl.innerHTML = `
        <div class="cart-item-icon">${product.icon}</div>
        <div class="cart-item-info">
          <h3>${product.name}</h3>
          <p class="unit-price">$${product.price} each</p>
        </div>
        <div class="qty-control">
          <button class="decrease-btn" data-id="${id}" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button class="increase-btn" data-id="${id}" aria-label="Increase quantity">+</button>
        </div>
        <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
        <button class="btn btn-danger remove-btn-cart" data-id="${id}">Remove</button>
      `;

      cartItemsContainer.appendChild(itemEl);
    });

    // Attach event listeners
    document.querySelectorAll('.increase-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        const cart = getCart();
        updateCartQty(id, (cart[id] || 0) + 1);
        renderCart();
      });
    });

    document.querySelectorAll('.decrease-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        const cart = getCart();
        updateCartQty(id, (cart[id] || 0) - 1);
        renderCart();
      });
    });

    document.querySelectorAll('.remove-btn-cart').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        removeFromCart(id);
        renderCart();
      });
    });

    // Totals
    const subtotal = getCartTotal();
    const shipping = subtotal > 0 ? SHIPPING_FLAT_RATE : 0;
    const total = subtotal + shipping;

    subtotalValue.textContent = `$${subtotal.toFixed(2)}`;
    shippingValue.textContent = `$${shipping.toFixed(2)}`;
    totalValue.textContent = `$${total.toFixed(2)}`;

    updateCartBadge();
  }

  function updateCartBadge() {
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
      const count = getCartItemCount();
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  clearCartBtn.addEventListener('click', function () {
    clearCart();
    renderCart();
  });

  renderCart();
});
