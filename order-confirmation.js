document.addEventListener('DOMContentLoaded', () => {
  renderOrderConfirmation();
  bindConfirmationActions();
});

function renderOrderConfirmation() {
  const root = document.querySelector('#orderConfirmationRoot');
  if (!root) {
    return;
  }

  const order = getOrderFromStorage();
  const fallbackOrder = {
    orderId: 'EM-2026-10428',
    orderDate: new Date().toLocaleDateString(),
    status: 'Confirmed',
    paymentMethod: 'Card ending in 4242',
    deliveryAddress: '123 Market Street, New York, USA',
    estimatedDeliveryDate: getEstimatedDate(5),
    items: [
      { name: 'Aurora Wireless Headphones', quantity: 1, price: 129 },
      { name: 'Glow Skin Essentials', quantity: 2, price: 64 },
    ],
  };

  const activeOrder = order || fallbackOrder;
  const totalAmount = activeOrder.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  root.innerHTML = `
    <section class="page-banner container">
      <div class="confirmation-card mx-auto p-4 p-md-5">
        <div class="text-center mb-4">
          <div class="success-icon mx-auto mb-3"><i class="fa-solid fa-circle-check"></i></div>
          <p class="text-uppercase text-success fw-semibold mb-2">Order Confirmation Message</p>
          <h1 class="display-5 mb-3">Thank You! Your Order Is Confirmed</h1>
          <p class="lead text-muted mb-0">Your order was placed successfully. We’ll start preparing it right away.</p>
        </div>

        <div class="row g-4">
          <div class="col-lg-6">
            <div class="info-panel p-4 h-100">
              <h4 class="mb-3">Order Details</h4>
              <div class="d-grid gap-3">
                <div class="d-flex justify-content-between gap-3"><span class="text-muted">Order No</span><strong>${activeOrder.orderId}</strong></div>
                <div class="d-flex justify-content-between gap-3 align-items-center"><span class="text-muted">Status</span><span class="badge rounded-pill text-bg-success px-3 py-2">${activeOrder.status || 'Confirmed'}</span></div>
                <div class="d-flex justify-content-between gap-3"><span class="text-muted">Order Date</span><strong>${activeOrder.orderDate}</strong></div>
                <div class="d-flex justify-content-between gap-3"><span class="text-muted">Payment Method</span><strong>${activeOrder.paymentMethod}</strong></div>
                <div><span class="text-muted d-block mb-1">Delivery Address</span><strong>${activeOrder.deliveryAddress}</strong></div>
                <div class="d-flex justify-content-between gap-3"><span class="text-muted">Estimated Delivery</span><strong>${activeOrder.estimatedDeliveryDate}</strong></div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="info-panel p-4 h-100">
              <h4 class="mb-3">Order Summary</h4>
              <div class="d-grid gap-3 mb-3">
                ${activeOrder.items.map((item) => `
                  <div class="d-flex justify-content-between gap-3 border-bottom pb-2">
                    <div>
                      <strong class="d-block">${item.name}</strong>
                      <small class="text-muted">Quantity: ${item.quantity}</small>
                    </div>
                    <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                `).join('')}
              </div>
              <div class="d-flex justify-content-between align-items-center pt-2">
                <span class="fw-semibold">Total Amount</span>
                <strong class="fs-4 text-success">$${totalAmount.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex flex-wrap justify-content-center gap-2 mt-4">
          <a class="btn btn-brand" href="index.html#latest">Continue Shopping</a>
          <a class="btn btn-outline-brand" href="index.html#latest">View Products</a>
          <button class="btn btn-outline-secondary" type="button" id="downloadInvoiceBtn"><i class="fa-solid fa-file-arrow-down me-2"></i>Download Invoice</button>
        </div>
      </div>
    </section>
  `;
}

function bindConfirmationActions() {
  const invoiceButton = document.querySelector('#downloadInvoiceBtn');
  if (!invoiceButton) {
    return;
  }

  invoiceButton.addEventListener('click', () => {
    window.print();
  });
}

function getOrderFromStorage() {
  const stored = localStorage.getItem('ecommerce-last-order');
  if (!stored) {
    return null;
  }

  try {
    const parsed = JSON.parse(stored);
    if (!parsed || !Array.isArray(parsed.items)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getEstimatedDate(daysAhead) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return date.toLocaleDateString();
}
