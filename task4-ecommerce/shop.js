// ===== Shop Page: Rendering, Filtering, Sorting, Add to Cart =====

document.addEventListener('DOMContentLoaded', function () {

  const productsGrid = document.getElementById('productsGrid');
  const noProductsMsg = document.getElementById('noProductsMsg');
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const sortBy = document.getElementById('sortBy');

  function renderProducts() {
    let filtered = [...PRODUCTS];

    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const maxPrice = priceFilter.value;
    const sort = sortBy.value;

    if (query !== '') {
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(query));
    }

    if (category !== 'all') {
      filtered = filtered.filter((p) => p.category === category);
    }

    if (maxPrice !== 'all') {
      filtered = filtered.filter((p) => p.price <= Number(maxPrice));
    }

    if (sort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating-desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    productsGrid.innerHTML = '';
    noProductsMsg.style.display = filtered.length === 0 ? 'block' : 'none';

    filtered.forEach((product) => {
      const card = document.createElement('div');
      card.classList.add('product-card');

      card.innerHTML = `
        <a href="product.html?id=${product.id}">
          <div class="product-img">${product.icon}</div>
        </a>
        <div class="product-card-body">
          <span class="category-tag">${product.category}</span>
          <a href="product.html?id=${product.id}"><h3>${product.name}</h3></a>
          <p class="price">$${product.price}</p>
          <p class="rating">★ ${product.rating}</p>
          <button class="btn add-cart-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      `;

      productsGrid.appendChild(card);
    });

    document.querySelectorAll('.add-cart-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        const id = this.getAttribute('data-id');
        addToCart(id, 1);
        updateCartBadge();

        const originalText = this.textContent;
        this.textContent = 'Added ✓';
        setTimeout(() => { this.textContent = originalText; }, 1000);
      });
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

  searchInput.addEventListener('input', renderProducts);
  categoryFilter.addEventListener('change', renderProducts);
  priceFilter.addEventListener('change', renderProducts);
  sortBy.addEventListener('change', renderProducts);

  renderProducts();
});
