// ===== Product Detail Page =====

document.addEventListener('DOMContentLoaded', function () {

  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = getProductById(productId);

  const container = document.getElementById('productContainer');

  if (!product) {
    container.innerHTML = `
      <h2>Product Not Found</h2>
      <p>Sorry, we couldn't find that product.</p>
      <a href="index.html" class="btn">Back to Shop</a>
    `;
    return;
  }

  document.title = `${product.name} | ShopEasy`;

  let quantity = 1;

  function render() {
    container.innerHTML = `
      <div class="product-detail">
        <div class="product-img-large">${product.icon}</div>
        <div class="product-info">
          <span class="category-tag">${product.category}</span>
          <h2>${product.name}</h2>
          <p class="price">$${product.price}</p>
          <p class="rating">★ ${product.rating} rating</p>
          <p>${product.description}</p>

          <div class="qty-control">
            <button id="decreaseQty" aria-label="Decrease quantity">−</button>
            <span id="qtyValue">${quantity}</span>
            <button id="increaseQty" aria-label="Increase quantity">+</button>
          </div>

          <button id="addToCartBtn" class="btn">Add to Cart — $${(product.price * quantity).toFixed(2)}</button>
          <p class="success" id="addSuccessMsg" style="display:none; color:#1b8a5a; font-weight:600; margin-top:10px;">Added to cart!</p>

          <p style="margin-top:20px;"><a href="index.html">&larr; Back to Shop</a></p>
        </div>
      </div>
    `;

    document.getElementById('decreaseQty').addEventListener('click', () => {
      if (quantity > 1) quantity--;
      render();
    });

    document.getElementById('increaseQty').addEventListener('click', () => {
      quantity++;
      render();
    });

    document.getElementById('addToCartBtn').addEventListener('click', () => {
      addToCart(product.id, quantity);
      updateCartBadge();
      const msg = document.getElementById('addSuccessMsg');
      msg.style.display = 'block';
      setTimeout(() => { msg.style.display = 'none'; }, 1500);
    });
  }

  function updateCartBadge() {
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
      const count = getCartItemCount();
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? 'inline-flex' : 'none';
    }
  }

  render();
});
