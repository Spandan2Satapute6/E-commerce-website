document.addEventListener('DOMContentLoaded', () => {
  renderCartPage();
  bindCartEvents();
});

function getCart() {
  return JSON.parse(localStorage.getItem('ecommerce-cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('ecommerce-cart', JSON.stringify(cart));
  if (typeof updateCartCount === 'function') {
    updateCartCount();
  }
}

function getCartTotals() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, entry) => {
    const product = PRODUCTS.find((item) => item.id === entry.id);
    return sum + (product ? product.discountPrice * entry.quantity : 0);
  }, 0);
  const shipping = subtotal > 0 ? 12 : 0;
  const tax = subtotal * 0.08;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
  };
}

function renderCartPage() {
  const root = document.querySelector('#cartPageRoot');
  if (!root) {
    return;
  }

  const cart = getCart();
  const items = cart
    .map((entry) => {
      const product = PRODUCTS.find((item) => item.id === entry.id);
      return product ? { ...product, quantity: entry.quantity } : null;
    })
    .filter(Boolean);

  const totalProducts = items.length;
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totals = getCartTotals();

  root.innerHTML = `
    <section class="page-banner container">
      <div class="text-center mb-4">
        <p class="text-uppercase text-success fw-semibold mb-2">Cart Page</p>
        <h1 class="display-5 mb-2">Your Shopping Cart</h1>
        <p class="section-subtitle mx-auto">Review items, update quantities, and continue to checkout without reloading the page.</p>
      </div>

      <div class="row g-4 align-items-start">
        <div class="col-lg-8">
          ${items.length ? `
            <div class="summary-card p-3 p-md-4">
              <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                <h4 class="mb-0">Cart Items</h4>
                <button class="btn btn-outline-danger btn-sm" type="button" id="clearCartBtn"><i class="fa-solid fa-trash me-2"></i>Clear Cart</button>
              </div>
              <div class="d-grid gap-3">
                ${items.map((item) => `
                  <div class="cart-item-card p-3 p-md-4">
                    <div class="row g-3 align-items-center">
                      <div class="col-md-2 col-4">
                        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded-4 cart-item-image">
                      </div>
                      <div class="col-md-5 col-8">
                        <small class="text-uppercase text-success fw-semibold">${item.category}</small>
                        <h5 class="mb-1">${item.name}</h5>
                        <p class="text-muted mb-0">${item.description.slice(0, 84)}${item.description.length > 84 ? '...' : ''}</p>
                      </div>
                      <div class="col-md-2 col-6">
                        <strong class="price fs-5 d-block">$${item.discountPrice.toFixed(2)}</strong>
                        <small class="text-muted">Product Price</small>
                      </div>
                      <div class="col-md-2 col-6">
                        <div class="quantity-control">
                          <button type="button" class="btn btn-light" data-qty-minus-cart="${item.id}">-</button>
                          <strong>${item.quantity}</strong>
                          <button type="button" class="btn btn-light" data-qty-plus-cart="${item.id}">+</button>
                        </div>
                      </div>
                      <div class="col-md-1 text-md-end col-12 d-flex d-md-block justify-content-between align-items-center">
                        <div>
                          <strong class="d-block">$${(item.discountPrice * item.quantity).toFixed(2)}</strong>
                          <small class="text-muted">Subtotal</small>
                        </div>
                        <button type="button" class="btn btn-outline-danger btn-sm ms-md-0 ms-2" data-remove-cart="${item.id}"><i class="fa-solid fa-xmark"></i></button>
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : `
            <div class="summary-card p-4 p-md-5 text-center">
              <div class="fs-1 text-success mb-3"><i class="fa-solid fa-cart-shopping"></i></div>
              <h3 class="mb-2">Your cart is empty</h3>
              <p class="text-muted mb-4">Add products to your cart to see them here.</p>
              <a href="index.html#latest" class="btn btn-brand btn-lg px-4">Continue Shopping</a>
            </div>
          `}
        </div>

        <div class="col-lg-4">
          <div class="summary-card p-4 cart-summary-panel">
            <h4 class="mb-3">Cart Summary</h4>
            <div class="d-flex justify-content-between mb-2"><span>Total Products</span><strong>${totalProducts}</strong></div>
            <div class="d-flex justify-content-between mb-2"><span>Total Quantity</span><strong>${totalQuantity}</strong></div>
            <div class="d-flex justify-content-between mb-2"><span>Shipping Charges</span><strong>$${totals.shipping.toFixed(2)}</strong></div>
            <div class="d-flex justify-content-between mb-2"><span>Tax Amount</span><strong>$${totals.tax.toFixed(2)}</strong></div>
            <hr>
            <div class="d-flex justify-content-between mb-4"><span class="fw-semibold">Grand Total</span><strong class="fs-4 text-success">$${totals.total.toFixed(2)}</strong></div>
            <div class="d-grid gap-2">
              <a href="index.html#latest" class="btn btn-outline-brand">Continue Shopping</a>
              <button type="button" class="btn btn-outline-danger" id="clearCartSummaryBtn">Clear Cart</button>
              <a href="checkout.html" class="btn btn-brand">Proceed to Checkout</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindCartEvents() {
  document.addEventListener('click', (event) => {
    const plusButton = event.target.closest('[data-qty-plus-cart]');
    if (plusButton) {
      updateQuantity(Number(plusButton.dataset.qtyPlusCart), 1);
      return;
    }

    const minusButton = event.target.closest('[data-qty-minus-cart]');
    if (minusButton) {
      updateQuantity(Number(minusButton.dataset.qtyMinusCart), -1);
      return;
    }

    const removeButton = event.target.closest('[data-remove-cart]');
    if (removeButton) {
      removeItem(Number(removeButton.dataset.removeCart));
      return;
    }

    const clearBtn = event.target.closest('#clearCartBtn, #clearCartSummaryBtn');
    if (clearBtn) {
      saveCart([]);
      renderCartPage();
    }
  });
}

function updateQuantity(productId, delta) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === productId);
  if (!item) {
    return;
  }

  item.quantity += delta;
  const nextCart = cart.filter((entry) => entry.quantity > 0);
  saveCart(nextCart);
  renderCartPage();
}

function removeItem(productId) {
  saveCart(getCart().filter((entry) => entry.id !== productId));
  renderCartPage();
}
