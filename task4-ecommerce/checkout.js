// ===== Checkout Page: Order Summary + Form Validation =====

document.addEventListener('DOMContentLoaded', function () {

  const checkoutItemsList = document.getElementById('checkoutItemsList');
  const checkoutTotal = document.getElementById('checkoutTotal');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutFormSection = document.getElementById('checkoutFormSection');
  const orderSummaryCard = document.getElementById('orderSummaryCard');
  const successSection = document.getElementById('successSection');
  const orderConfirmationMsg = document.getElementById('orderConfirmationMsg');

  const SHIPPING_FLAT_RATE = 5;

  function renderOrderSummary() {
    const cart = getCart();
    const productIds = Object.keys(cart);

    if (productIds.length === 0) {
      checkoutItemsList.innerHTML = '<p>Your cart is empty. <a href="index.html">Go shopping</a>.</p>';
      checkoutForm.querySelector('button[type="submit"]').disabled = true;
      checkoutTotal.textContent = '$0.00';
      return;
    }

    checkoutItemsList.innerHTML = '';
    productIds.forEach((id) => {
      const product = getProductById(id);
      if (!product) return;
      const qty = cart[id];

      const row = document.createElement('div');
      row.classList.add('cart-summary');
      row.innerHTML = `<span>${product.name} × ${qty}</span><span>$${(product.price * qty).toFixed(2)}</span>`;
      checkoutItemsList.appendChild(row);
    });

    const subtotal = getCartTotal();
    const total = subtotal + SHIPPING_FLAT_RATE;

    const shippingRow = document.createElement('div');
    shippingRow.classList.add('cart-summary');
    shippingRow.innerHTML = `<span>Shipping</span><span>$${SHIPPING_FLAT_RATE.toFixed(2)}</span>`;
    checkoutItemsList.appendChild(shippingRow);

    checkoutTotal.textContent = `$${total.toFixed(2)}`;
  }

  function updateCartBadge() {
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
      const count = getCartItemCount();
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function clearErrors() {
    document.querySelectorAll('.error').forEach((el) => { el.textContent = ''; });
  }

  checkoutForm.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const city = document.getElementById('city').value.trim();
    const zip = document.getElementById('zip').value.trim();

    let isValid = true;

    if (fullName === '') {
      document.getElementById('fullNameError').textContent = 'Full name is required.';
      isValid = false;
    }

    if (email === '') {
      document.getElementById('emailError').textContent = 'Email is required.';
      isValid = false;
    } else if (!isValidEmail(email)) {
      document.getElementById('emailError').textContent = 'Enter a valid email address.';
      isValid = false;
    }

    if (address === '') {
      document.getElementById('addressError').textContent = 'Street address is required.';
      isValid = false;
    }

    if (city === '') {
      document.getElementById('cityError').textContent = 'City is required.';
      isValid = false;
    }

    if (zip === '') {
      document.getElementById('zipError').textContent = 'ZIP / postal code is required.';
      isValid = false;
    }

    if (!isValid) return;

    // "Place" the order
    const orderId = 'ORD' + Date.now().toString().slice(-8);
    orderConfirmationMsg.textContent = `Thank you, ${fullName}! Your order #${orderId} has been placed and will be shipped to ${address}, ${city}.`;

    clearCart();
    updateCartBadge();

    checkoutFormSection.style.display = 'none';
    orderSummaryCard.style.display = 'none';
    successSection.style.display = 'block';
  });

  renderOrderSummary();
});
