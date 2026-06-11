document.addEventListener('DOMContentLoaded', () => {
  renderCheckoutPage();
  bindCheckoutForm();
});

function getCart() {
  return JSON.parse(localStorage.getItem('ecommerce-cart') || '[]');
}

function getCheckoutItems() {
  return getCart()
    .map((entry) => {
      const product = PRODUCTS.find((item) => item.id === entry.id);
      return product ? { ...product, quantity: entry.quantity } : null;
    })
    .filter(Boolean);
}

function getCheckoutTotals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.discountPrice * item.quantity, 0);
  const shipping = subtotal > 0 ? 12 : 0;
  const tax = subtotal * 0.08;

  return {
    subtotal,
    shipping,
    tax,
    total: subtotal + shipping + tax,
  };
}

function renderCheckoutPage() {
  const root = document.querySelector('#checkoutPageRoot');
  if (!root) {
    return;
  }

  const items = getCheckoutItems();
  const totals = getCheckoutTotals(items);

  root.innerHTML = `
    <section class="page-banner container">
      <div class="text-center mb-4">
        <p class="text-uppercase text-success fw-semibold mb-2">Checkout Page</p>
        <h1 class="display-5 mb-2">Complete Your Order</h1>
        <p class="section-subtitle mx-auto">Review your order summary and enter shipping details to place the order.</p>
      </div>

      <div class="row g-4 align-items-start">
        <div class="col-lg-7">
          <div class="checkout-form-card p-4 p-md-5">
            <div class="d-flex align-items-center justify-content-between gap-3 mb-4">
              <div>
                <h4 class="mb-1">Shipping Information Form</h4>
                <p class="text-muted mb-0">Tell us where to deliver your order.</p>
              </div>
              <span class="badge rounded-pill text-bg-light text-success border border-success-subtle px-3 py-2">Step 6</span>
            </div>

            <form id="checkoutForm" class="row g-3 needs-validation" novalidate>
              <div class="col-md-6">
                <div class="form-floating">
                  <input type="text" class="form-control" id="fullName" name="fullName" placeholder="Full name" required>
                  <label for="fullName">Full name</label>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-floating">
                  <input type="email" class="form-control" id="email" name="email" placeholder="Email address" required>
                  <label for="email">Email address</label>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-floating">
                  <input type="tel" class="form-control" id="phone" name="phone" placeholder="Phone number" required>
                  <label for="phone">Phone number</label>
                </div>
              </div>
              <div class="col-md-6">
                <div class="form-floating">
                  <input type="text" class="form-control" id="city" name="city" placeholder="City" required>
                  <label for="city">City</label>
                </div>
              </div>
              <div class="col-12">
                <div class="form-floating">
                  <textarea class="form-control" placeholder="Street address" id="address" name="address" style="height: 120px" required></textarea>
                  <label for="address">Street address</label>
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-floating">
                  <input type="text" class="form-control" id="state" name="state" placeholder="State" required>
                  <label for="state">State / Province</label>
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-floating">
                  <input type="text" class="form-control" id="zip" name="zip" placeholder="ZIP code" required>
                  <label for="zip">ZIP / Postal code</label>
                </div>
              </div>
              <div class="col-md-4">
                <div class="form-floating">
                  <select class="form-select" id="country" name="country" required>
                    <option value="" selected disabled>Select country</option>
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                    <option value="India">India</option>
                  </select>
                  <label for="country">Country</label>
                </div>
              </div>
              <div class="col-12">
                <div class="checkout-note p-3 d-flex gap-2 align-items-start">
                  <i class="fa-solid fa-truck-fast mt-1"></i>
                  <div>
                    <strong class="d-block">Estimated delivery</strong>
                    <span class="small">Your order should arrive within 3-5 business days after confirmation.</span>
                  </div>
                </div>
              </div>
              <div class="col-12 d-flex flex-wrap gap-2 pt-2">
                <a href="cart.html" class="btn btn-outline-brand">Back to Cart</a>
                <button type="submit" class="btn btn-brand px-4" id="placeOrderBtn">Place Order</button>
              </div>
            </form>
          </div>
        </div>

        <div class="col-lg-5">
          <div class="checkout-summary-panel">
            <div class="checkout-summary-card p-4 p-md-5">
              <h4 class="mb-3">Order Summary</h4>
              ${items.length ? `
                <div class="d-grid gap-3 mb-3">
                  ${items.map((item) => `
                    <div class="checkout-item-row d-flex justify-content-between gap-3">
                      <div>
                        <strong class="d-block">${item.name}</strong>
                        <small class="text-muted">Quantity: ${item.quantity}</small>
                      </div>
                      <strong>$${(item.discountPrice * item.quantity).toFixed(2)}</strong>
                    </div>
                  `).join('')}
                </div>
                <div class="d-flex justify-content-between mb-2"><span>Subtotal</span><strong>$${totals.subtotal.toFixed(2)}</strong></div>
                <div class="d-flex justify-content-between mb-2"><span>Shipping</span><strong>$${totals.shipping.toFixed(2)}</strong></div>
                <div class="d-flex justify-content-between mb-2"><span>Tax</span><strong>$${totals.tax.toFixed(2)}</strong></div>
                <hr>
                <div class="d-flex justify-content-between align-items-center mb-4"><span class="fw-semibold">Total</span><strong class="fs-4 text-success">$${totals.total.toFixed(2)}</strong></div>
              ` : `
                <div class="alert alert-warning mb-3">
                  Your cart is empty. Add items before checking out.
                </div>
                <div class="d-flex justify-content-between mb-2"><span>Subtotal</span><strong>$0.00</strong></div>
                <div class="d-flex justify-content-between mb-2"><span>Shipping</span><strong>$0.00</strong></div>
                <div class="d-flex justify-content-between mb-2"><span>Tax</span><strong>$0.00</strong></div>
                <hr>
                <div class="d-flex justify-content-between align-items-center mb-4"><span class="fw-semibold">Total</span><strong class="fs-4 text-success">$0.00</strong></div>
              `}
              <div class="small text-muted">
                Secure checkout powered by EcoMart. Your shipping details are used only to fulfill the order.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindCheckoutForm() {
  const form = document.querySelector('#checkoutForm');
  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    const items = getCheckoutItems();
    if (!items.length) {
      window.location.href = 'cart.html';
      return;
    }

    const totals = getCheckoutTotals(items);
    const formData = new FormData(form);
    const fullName = formData.get('fullName') || '';
    const address = formData.get('address') || '';
    const city = formData.get('city') || '';
    const state = formData.get('state') || '';
    const zip = formData.get('zip') || '';
    const country = formData.get('country') || '';

    const order = {
      orderId: `EM-${Date.now().toString().slice(-8)}`,
      orderDate: new Date().toLocaleDateString(),
      status: 'Confirmed',
      paymentMethod: 'Secure online payment',
      deliveryAddress: `${fullName}, ${address}, ${city}, ${state} ${zip}, ${country}`,
      estimatedDeliveryDate: getEstimatedDate(5),
      items: items.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.discountPrice,
      })),
      totals,
    };

    localStorage.setItem('ecommerce-last-order', JSON.stringify(order));
    localStorage.setItem('ecommerce-cart', JSON.stringify([]));
    window.location.href = 'order-confirmation.html';
  });
}

function getEstimatedDate(daysAhead) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toLocaleDateString();
}