const PRODUCTS = [
  {
    id: 1,
    name: "Aurora Wireless Headphones",
    category: "Electronics",
    price: 129,
    originalPrice: 169,
    discountPrice: 129,
    discountPercent: 24,
    rating: 4.8,
    reviews: 248,
    availability: "In Stock",
    description: "Immersive audio with active noise cancellation, memory foam ear cushions, and long-lasting battery life for work, travel, and everyday listening.",
    features: ["Active noise cancellation", "30-hour battery", "Bluetooth 5.3", "Foldable design"],
    specs: ["Driver: 40mm", "Battery: up to 30 hours", "Connectivity: Bluetooth 5.3"],
    gallery: [
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Pulse Smart Watch",
    category: "Watches",
    price: 159,
    originalPrice: 199,
    discountPrice: 159,
    discountPercent: 20,
    rating: 4.6,
    reviews: 184,
    availability: "In Stock",
    description: "Track workouts, sleep, and daily activity with a vibrant AMOLED display and a sleek aluminum frame.",
    features: ["AMOLED display", "Heart rate tracking", "Sleep monitoring", "Water resistant"],
    specs: ["Display: 1.6-inch AMOLED", "Battery: up to 7 days", "Connectivity: Bluetooth"],
    gallery: [
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=1200&q=80",
    ],
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Cloudstep Sneakers",
    category: "Shoes",
    price: 99,
    originalPrice: 129,
    discountPrice: 99,
    discountPercent: 23,
    rating: 4.7,
    reviews: 309,
    availability: "Only 8 Left",
    description: "Lightweight knit sneakers designed for everyday movement, comfort, and versatile styling.",
    features: ["Breathable knit upper", "Cushioned sole", "Lightweight build", "All-day comfort"],
    specs: ["Material: engineered knit", "Sole: foam cushioning", "Fit: true to size"],
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
    ],
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Heritage Denim Jacket",
    category: "Fashion",
    price: 84,
    originalPrice: 109,
    discountPrice: 84,
    discountPercent: 23,
    rating: 4.5,
    reviews: 156,
    availability: "In Stock",
    description: "A structured denim layer with a modern fit that works across seasons and outfits.",
    features: ["Classic wash", "Relaxed fit", "Durable stitching", "Season-spanning layer"],
    specs: ["Material: premium denim", "Fit: regular", "Care: machine wash cold"],
    gallery: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
    ],
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "BrewMate Coffee Machine",
    category: "Furniture",
    price: 219,
    originalPrice: 279,
    discountPrice: 219,
    discountPercent: 22,
    rating: 4.9,
    reviews: 92,
    availability: "Preorder",
    description: "Compact espresso machine with one-touch brewing, a premium brushed finish, and a low-profile countertop footprint.",
    features: ["One-touch brewing", "Compact footprint", "Removable drip tray", "Stainless finish"],
    specs: ["Power: 1450W", "Water tank: 1.2L", "Controls: touch interface"],
    gallery: [
      "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80",
    ],
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Glow Skin Essentials",
    category: "Beauty",
    price: 64,
    originalPrice: 79,
    discountPrice: 64,
    discountPercent: 19,
    rating: 4.7,
    reviews: 211,
    availability: "In Stock",
    description: "A curated skincare set for hydration, glow, and a simple morning-to-night routine.",
    features: ["Hydrating formula", "Daily routine set", "Gentle ingredients", "Travel-friendly sizes"],
    specs: ["Set: cleanser, toner, serum", "Skin type: all", "Usage: AM and PM"],
    gallery: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=80",
    ],
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORY_INFO = {
  Electronics: {
    title: "Electronics",
    description: "Explore curated tech essentials, audio gear, and smart devices designed for modern living.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1400&q=80",
  },
  Fashion: {
    title: "Fashion",
    description: "Refresh your wardrobe with contemporary styles, everyday layers, and standout pieces.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80",
  },
  Shoes: {
    title: "Shoes",
    description: "Discover comfortable, stylish shoes built for movement, support, and all-day wear.",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1400&q=80",
  },
  Watches: {
    title: "Watches",
    description: "Browse smart and classic timepieces that balance function, craftsmanship, and style.",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1400&q=80",
  },
  Furniture: {
    title: "Furniture",
    description: "Shop elevated home and office essentials that bring warmth and structure to any space.",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
  },
  Beauty: {
    title: "Beauty",
    description: "Find skincare and beauty products focused on glow, simplicity, and daily self-care.",
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1400&q=80",
  },
};

const CATEGORIES = ["Electronics", "Fashion", "Shoes", "Watches", "Furniture", "Beauty"];
const CART_KEY = "ecommerce-cart";

document.addEventListener("DOMContentLoaded", () => {
  injectLayout();
  renderCategories();
  renderLatestProducts();
  renderProductViewPage();
  renderCategoryPage();
  bindInteractions();
  updateCartCount();
  bindScrollTop();
});

function injectLayout() {
  const navTarget = document.querySelector("#site-navbar");
  const footerTarget = document.querySelector("#site-footer");
  const currentPage = document.body.dataset.page || "home";
  const isDetailPage = document.body.dataset.page === "product-view";
  const isCategoryPage = document.body.dataset.page === "category";
  const isContactPage = document.body.dataset.page === "contact";
  const isStandalonePage = isDetailPage || isCategoryPage || document.body.dataset.page === "cart" || document.body.dataset.page === "checkout" || document.body.dataset.page === "confirmation" || document.body.dataset.page === "about" || isContactPage || document.body.dataset.page === "search";
  const homeHref = isStandalonePage ? "index.html" : "#home";
  const productsHref = isStandalonePage ? "index.html#latest" : "#latest";
  const categoriesHref = "category.html";
  const aboutHref = isStandalonePage ? "index.html#features" : "#features";
  const contactHref = isStandalonePage ? "index.html#footer" : "#footer";

  if (navTarget) {
    navTarget.innerHTML = `
      <nav class="navbar navbar-expand-lg fixed-top">
        <div class="container">
          <a class="navbar-brand fs-3" href="${homeHref}"><i class="fa-solid fa-bag-shopping me-2"></i>EcoMart</a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="mainNav">
            <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
              <li class="nav-item"><a class="nav-link ${currentPage === "home" ? "active" : ""}" href="${homeHref}">Home</a></li>
              <li class="nav-item"><a class="nav-link" href="${productsHref}">Products</a></li>
              <li class="nav-item"><a class="nav-link ${currentPage === "category" ? "active" : ""}" href="${categoriesHref}">Categories</a></li>
              <li class="nav-item"><a class="nav-link ${currentPage === "about" ? "active" : ""}" href="${aboutHref}">About Us</a></li>
              <li class="nav-item"><a class="nav-link ${currentPage === "contact" ? "active" : ""}" href="${contactHref}">Contact Us</a></li>
            </ul>
            ${isStandalonePage ? "" : `
            <form class="d-flex me-lg-3 mb-3 mb-lg-0" role="search" onsubmit="return false;">
              <div class="input-group search-pill">
                <span class="input-group-text bg-white border-end-0"><i class="fa-solid fa-magnifying-glass text-success"></i></span>
                <input id="searchBar" class="form-control border-start-0" type="search" placeholder="Search products">
              </div>
            </form>
            `}
            <a class="btn btn-outline-brand rounded-pill position-relative" href="cart.html" aria-label="Cart">
              <i class="fa-solid fa-cart-shopping"></i>
              <span class="ms-1 d-none d-md-inline">Cart</span>
              <span id="cartCount" class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger badge-count">0</span>
            </a>
          </div>
        </div>
      </nav>
    `;
  }

  if (footerTarget) {
    footerTarget.innerHTML = `
      <footer id="footer" class="footer pt-5 pb-4 mt-5">
        <div class="container">
          <div class="row g-4">
            <div class="col-lg-4">
              <a class="brand-font fs-2 d-inline-block mb-3" href="#home">EcoMart</a>
              <p class="mb-3">Modern shopping UI with clean product browsing, fast discovery, and a responsive layout for every device.</p>
              <div class="d-flex gap-3 fs-5">
                <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
                <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              </div>
            </div>
            <div class="col-6 col-lg-2">
              <h5 class="text-white mb-3">Quick Links</h5>
              <ul class="list-unstyled d-grid gap-2">
                <li><a href="#home">Home</a></li>
                <li><a href="#latest">Products</a></li>
                <li><a href="#categories">Categories</a></li>
                <li><a href="#features">About Us</a></li>
              </ul>
            </div>
            <div class="col-6 col-lg-3">
              <h5 class="text-white mb-3">Categories</h5>
              <ul class="list-unstyled d-grid gap-2">
                <li><a href="#categories">Electronics</a></li>
                <li><a href="#categories">Fashion</a></li>
                <li><a href="#categories">Shoes</a></li>
                <li><a href="#categories">Beauty</a></li>
              </ul>
            </div>
            <div class="col-lg-3">
              <h5 class="text-white mb-3">Contact Information</h5>
              <ul class="list-unstyled d-grid gap-2 mb-0">
                <li><i class="fa-solid fa-location-dot me-2 text-success"></i>123 Market Street, New York</li>
                <li><i class="fa-solid fa-phone me-2 text-success"></i>+1 (555) 012-3456</li>
                <li><i class="fa-solid fa-envelope me-2 text-success"></i>support@ecomart.com</li>
              </ul>
            </div>
          </div>
          <hr class="border-secondary my-4">
          <div class="d-flex flex-column flex-md-row justify-content-between gap-2">
            <span>&copy; 2026 EcoMart. All rights reserved.</span>
            <span>Presented by EcoMart.</span>
          </div>
        </div>
      </footer>
    `;
  }
}

function renderCategories() {
  const target = document.querySelector("#categoriesGrid");
  if (!target) {
    return;
  }

  const categories = [
    { name: "Electronics", icon: "fa-solid fa-headphones", image: PRODUCTS[0].image },
    { name: "Fashion", icon: "fa-solid fa-shirt", image: PRODUCTS[3].image },
    { name: "Shoes", icon: "fa-solid fa-shoe-prints", image: PRODUCTS[2].image },
    { name: "Watches", icon: "fa-solid fa-clock", image: PRODUCTS[1].image },
    { name: "Furniture", icon: "fa-solid fa-couch", image: PRODUCTS[4].image },
    { name: "Beauty", icon: "fa-solid fa-spa", image: PRODUCTS[5].image },
  ];

  target.innerHTML = categories.map((category) => `
    <div class="col-6 col-lg-2">
      <div class="category-card h-100 text-center">
        <img src="${category.image}" alt="${category.name}" class="img-fluid rounded-4 mb-3" style="height: 120px; width: 100%;">
        <span class="icon-badge mb-2"><i class="${category.icon}"></i></span>
        <h6 class="mb-0">${category.name}</h6>
      </div>
    </div>
  `).join("");
}

function renderLatestProducts() {
  const target = document.querySelector("#latestProductsGrid");
  if (!target) {
    return;
  }

  target.innerHTML = PRODUCTS.map((product) => `
    <div class="col-sm-6 col-lg-4 col-xl-2">
      <div class="product-card h-100">
        <div class="product-thumb">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="p-3 d-grid gap-2">
          <small class="text-uppercase text-success fw-semibold">${product.category}</small>
          <h6 class="mb-0">${product.name}</h6>
          <div class="rating">${renderStars(product.rating)}</div>
          <strong class="price">$${product.price.toFixed(2)}</strong>
          <div class="d-grid gap-2 mt-1">
            <button class="btn btn-brand btn-sm" data-add-to-cart="${product.id}"><i class="fa-solid fa-cart-plus me-1"></i>Add to Cart</button>
            <a class="btn btn-outline-brand btn-sm" href="product-view.html?id=${product.id}">View Details</a>
          </div>
        </div>
      </div>
    </div>
  `).join("");
}

function renderProductViewPage() {
  const root = document.querySelector("#productViewRoot");
  if (!root) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("id") || 1);
  const product = PRODUCTS.find((item) => item.id === productId) || PRODUCTS[0];
  const relatedProducts = PRODUCTS.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  root.innerHTML = `
    <div class="row g-4 align-items-start">
      <div class="col-lg-6">
        <div class="summary-card p-3 p-md-4 h-100">
          <div class="product-detail-image mb-3">
            <img id="mainProductImage" src="${product.gallery[0]}" alt="${product.name}" class="img-fluid w-100 rounded-4">
          </div>
          <div class="row g-2 gallery-thumbs" id="galleryThumbs">
            ${product.gallery.map((image, index) => `
              <div class="col-4">
                <button type="button" class="${index === 0 ? "active" : ""}" data-gallery-image="${image}">
                  <img src="${image}" alt="${product.name} thumbnail ${index + 1}">
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      <div class="col-lg-6">
        <div class="product-view-panel p-4 p-md-5">
          <span class="badge rounded-pill text-bg-light text-success border mb-3">${product.category}</span>
          <h1 class="display-5 mb-3">${product.name}</h1>
          <div class="d-flex flex-wrap align-items-center gap-3 mb-3">
            <div class="rating fs-5">${renderStars(product.rating)}</div>
            <div class="text-muted">${product.rating.toFixed(1)} (${product.reviews} reviews)</div>
          </div>
          <p class="text-muted fs-6 mb-4">${product.description}</p>
          <div class="d-flex flex-wrap align-items-end gap-3 mb-4">
            <div>
              <div class="text-muted text-decoration-line-through">Original price: $${product.originalPrice.toFixed(2)}</div>
              <div class="price display-6 mb-0">$${product.discountPrice.toFixed(2)}</div>
            </div>
            <span class="badge rounded-pill text-bg-danger px-3 py-2">-${product.discountPercent}%</span>
          </div>
          <div class="d-flex align-items-center gap-2 mb-4">
            <span class="badge rounded-pill ${product.availability === "In Stock" ? "text-bg-success" : "text-bg-warning"}">${product.availability}</span>
            <span class="text-muted">Product category: <strong>${product.category}</strong></span>
          </div>

          <div class="mb-4">
            <h5 class="mb-3">Highlights</h5>
            <div class="d-flex flex-wrap gap-2">
              ${product.features.map((feature) => `<span class="filter-chip">${feature}</span>`).join("")}
            </div>
          </div>

          <div class="mb-4">
            <h5 class="mb-3">Specifications</h5>
            <ul class="list-unstyled d-grid gap-2 mb-0 text-muted">
              ${product.specs.map((spec) => `<li><i class="fa-solid fa-circle-check text-success me-2"></i>${spec}</li>`).join("")}
            </ul>
          </div>

          <div class="d-flex flex-wrap gap-3 align-items-center mb-4">
            <div class="quantity-control">
              <button type="button" class="btn btn-light" data-qty-minus="${product.id}">-</button>
              <strong id="quantityValue">1</strong>
              <button type="button" class="btn btn-light" data-qty-plus="${product.id}">+</button>
            </div>
            <button class="btn btn-brand btn-lg" data-add-to-cart="${product.id}"><i class="fa-solid fa-cart-plus me-2"></i>Add To Cart</button>
          </div>

          <div class="d-flex align-items-center gap-3 pt-2 border-top">
            <span class="text-muted fw-semibold">Share:</span>
            <a href="#" class="share-icon"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#" class="share-icon"><i class="fa-brands fa-x-twitter"></i></a>
            <a href="#" class="share-icon"><i class="fa-brands fa-pinterest-p"></i></a>
            <a href="#" class="share-icon"><i class="fa-solid fa-link"></i></a>
          </div>
        </div>
      </div>
    </div>

    <section class="section-padding pb-0">
      <div class="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4">
        <div>
          <h2 class="section-title mb-1">Related Products</h2>
          <p class="section-subtitle mb-0">Similar products you can explore next.</p>
        </div>
      </div>
      <div class="row g-4">
        ${relatedProducts.map((item) => `
          <div class="col-sm-6 col-lg-4">
            <div class="product-card h-100">
              <div class="product-thumb">
                <img src="${item.image}" alt="${item.name}">
              </div>
              <div class="p-3 d-grid gap-2">
                <small class="text-uppercase text-success fw-semibold">${item.category}</small>
                <h6 class="mb-0">${item.name}</h6>
                <strong class="price">$${item.discountPrice.toFixed(2)}</strong>
                <a class="btn btn-outline-brand btn-sm" href="product-view.html?id=${item.id}">View Product</a>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;

  const gallery = root.querySelector("#galleryThumbs");
  if (gallery) {
    gallery.querySelectorAll("[data-gallery-image]").forEach((button) => {
      button.addEventListener("click", () => {
        gallery.querySelectorAll("button").forEach((thumb) => thumb.classList.remove("active"));
        button.classList.add("active");
        const mainImage = root.querySelector("#mainProductImage");
        if (mainImage) {
          mainImage.src = button.dataset.galleryImage;
        }
      });
    });
  }
}

function bindInteractions() {
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
      addToCart(Number(addButton.dataset.addToCart));
    }

    const plusButton = event.target.closest("[data-qty-plus]");
    if (plusButton) {
      const quantityValue = document.querySelector("#quantityValue");
      if (quantityValue) {
        quantityValue.textContent = String(Number(quantityValue.textContent) + 1);
      }
      return;
    }

    const minusButton = event.target.closest("[data-qty-minus]");
    if (minusButton) {
      const quantityValue = document.querySelector("#quantityValue");
      if (quantityValue) {
        const nextValue = Math.max(1, Number(quantityValue.textContent) - 1);
        quantityValue.textContent = String(nextValue);
      }
    }
  });

  const searchBar = document.querySelector("#searchBar");
  const latestCount = document.querySelector("#latestProductsCount");

  const updateLatestCount = () => {
    if (!latestCount) {
      return;
    }

    const cards = document.querySelectorAll("#latestProductsGrid > div");
    if (!cards.length) {
      latestCount.textContent = "Showing 0 featured products";
      return;
    }

    const visibleCards = Array.from(cards).filter((card) => !card.classList.contains("d-none")).length;
    latestCount.textContent = `Showing ${visibleCards} featured product${visibleCards === 1 ? "" : "s"}`;
  };

  updateLatestCount();

  if (searchBar) {
    searchBar.addEventListener("input", () => {
      const query = searchBar.value.trim().toLowerCase();
      document.querySelectorAll("#latestProductsGrid > div").forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.classList.toggle("d-none", query && !text.includes(query));
      });
      updateLatestCount();
    });
  }
}

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  let html = "";
  for (let index = 0; index < fullStars; index += 1) {
    html += '<i class="fa-solid fa-star"></i>';
  }
  if (rating - fullStars >= 0.5) {
    html += '<i class="fa-solid fa-star-half-stroke"></i>';
  }
  const missing = 5 - Math.ceil(rating);
  for (let index = 0; index < missing; index += 1) {
    html += '<i class="fa-regular fa-star"></i>';
  }
  return html;
}

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  saveCart(cart);
  showToast("Added to cart");
}

function updateCartCount() {
  const badge = document.querySelector("#cartCount");
  if (!badge) {
    return;
  }

  const totalItems = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
  badge.classList.toggle("d-none", totalItems === 0);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "alert alert-dark text-white shadow rounded-4 px-3 py-2 position-fixed top-0 end-0 m-3";
  toast.style.zIndex = "2000";
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-success me-2"></i>${message}`;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 1600);
}

function bindScrollTop() {
  const button = document.querySelector("#scrollTopBtn");
  if (!button) {
    return;
  }

  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 400);
  });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function renderCategoryPage() {
  const root = document.querySelector("#categoryPageRoot");
  if (!root) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category") && CATEGORY_INFO[params.get("category")]
    ? params.get("category")
    : "Electronics";

  root.innerHTML = `
    <section class="page-banner container">
      <div class="category-hero card-clean overflow-hidden mb-4">
        <div class="row g-0 align-items-stretch">
          <div class="col-lg-6 p-4 p-md-5 d-flex align-items-center">
            <div>
              <p class="text-uppercase text-success fw-semibold mb-2">Category Page</p>
              <h1 class="display-5 mb-3" id="categoryTitle"></h1>
              <p class="section-subtitle mb-0" id="categoryDescription"></p>
            </div>
          </div>
          <div class="col-lg-6 category-hero-media" id="categoryHeroImage"></div>
        </div>
      </div>

      <div class="d-flex flex-wrap gap-2 mb-4" id="categoryNav"></div>

      <div class="row g-4">
        <div class="col-lg-3">
          <div class="summary-card p-4 filter-panel">
            <h5 class="mb-3">Filters</h5>
            <label class="form-label" for="categoryFilter">Category Filter</label>
            <select class="form-select mb-3" id="categoryFilter"></select>

            <label class="form-label" for="priceFilter">Price Filter</label>
            <input type="range" class="form-range" id="priceFilter" min="50" max="300" step="1" value="300">
            <div class="d-flex justify-content-between small text-muted mb-3"><span>$50</span><span id="priceFilterValue">$300</span></div>

            <label class="form-label" for="categorySearch">Search Products</label>
            <div class="input-group mb-3">
              <span class="input-group-text"><i class="fa-solid fa-magnifying-glass"></i></span>
              <input type="search" class="form-control" id="categorySearch" placeholder="Search products">
            </div>

            <label class="form-label" for="sortSelect">Sort By</label>
            <select class="form-select mb-3" id="sortSelect">
              <option value="default">Featured</option>
              <option value="price-asc">Price Low to High</option>
              <option value="price-desc">Price High to Low</option>
              <option value="rating-desc">Highest Rated</option>
            </select>

            <button class="btn btn-outline-brand w-100" type="button" id="resetCategoryFilters">Reset Filters</button>
          </div>
        </div>

        <div class="col-lg-9">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <p class="mb-0 text-muted" id="categoryResultCount"></p>
            <div class="text-muted">Responsive navigation and dynamic product filtering</div>
          </div>
          <div class="row g-4" id="categoryProductGrid"></div>

          <nav class="mt-4" aria-label="Category pagination">
            <ul class="pagination justify-content-center mb-0" id="categoryPagination"></ul>
          </nav>
        </div>
      </div>
    </section>
  `;

  const categoryTitle = root.querySelector("#categoryTitle");
  const categoryDescription = root.querySelector("#categoryDescription");
  const categoryHeroImage = root.querySelector("#categoryHeroImage");
  const categoryNav = root.querySelector("#categoryNav");
  const categoryFilter = root.querySelector("#categoryFilter");
  const priceFilter = root.querySelector("#priceFilter");
  const priceFilterValue = root.querySelector("#priceFilterValue");
  const categorySearch = root.querySelector("#categorySearch");
  const sortSelect = root.querySelector("#sortSelect");
  const resetButton = root.querySelector("#resetCategoryFilters");
  const categoryGrid = root.querySelector("#categoryProductGrid");
  const pagination = root.querySelector("#categoryPagination");
  const resultCount = root.querySelector("#categoryResultCount");

  let activeCategory = initialCategory;
  let currentPage = 1;
  const pageSize = 4;

  categoryFilter.innerHTML = ['All', ...CATEGORIES].map((category) => `<option value="${category}">${category}</option>`).join("");
  categoryFilter.value = activeCategory;

  categoryNav.innerHTML = CATEGORIES.map((category) => `
    <button class="filter-chip ${category === activeCategory ? 'active' : ''}" type="button" data-category-nav="${category}">
      <i class="fa-solid fa-layer-group me-2"></i>${category}
    </button>
  `).join("");

  const getFilteredProducts = () => {
    const query = categorySearch.value.trim().toLowerCase();
    const maxPrice = Number(priceFilter.value);
    const selectedCategory = categoryFilter.value;

    let filtered = PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
      const matchesPrice = product.discountPrice <= maxPrice;
      const matchesSearch = !query || product.name.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
      return matchesCategory && matchesPrice && matchesSearch;
    });

    if (activeCategory !== "All") {
      filtered = filtered.filter((product) => product.category === activeCategory);
    }

    switch (sortSelect.value) {
      case 'price-asc':
        filtered.sort((a, b) => a.discountPrice - b.discountPrice);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.discountPrice - a.discountPrice);
        break;
      case 'rating-desc':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        filtered.sort((a, b) => a.id - b.id);
    }

    return filtered;
  };

  const renderBanner = () => {
    const info = CATEGORY_INFO[activeCategory] || CATEGORY_INFO.Electronics;
    categoryTitle.textContent = info.title;
    categoryDescription.textContent = info.description;
    categoryHeroImage.style.backgroundImage = `url('${info.image}')`;
    categoryHeroImage.style.minHeight = '320px';
    categoryHeroImage.style.backgroundSize = 'cover';
    categoryHeroImage.style.backgroundPosition = 'center';
  };

  const renderPagination = (pageCount) => {
    pagination.innerHTML = `
      <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
        <button class="page-link" type="button" data-page-nav="prev">Previous</button>
      </li>
      ${Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => `
        <li class="page-item ${page === currentPage ? 'active' : ''}"><button class="page-link" type="button" data-page-number="${page}">${page}</button></li>
      `).join('')}
      <li class="page-item ${currentPage === pageCount ? 'disabled' : ''}">
        <button class="page-link" type="button" data-page-nav="next">Next</button>
      </li>
    `;
  };

  const renderCards = () => {
    renderBanner();
    const filtered = getFilteredProducts();
    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
    currentPage = Math.min(currentPage, pageCount);
    const startIndex = (currentPage - 1) * pageSize;
    const visibleItems = filtered.slice(startIndex, startIndex + pageSize);

    resultCount.textContent = `${filtered.length} products found`;
    priceFilterValue.textContent = `$${priceFilter.value}`;

    categoryGrid.innerHTML = visibleItems.length ? visibleItems.map((product) => `
      <div class="col-md-6">
        <div class="product-card h-100">
          <div class="product-thumb">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="p-4 d-grid gap-2">
            <small class="text-uppercase text-success fw-semibold">${product.category}</small>
            <h5 class="mb-1">${product.name}</h5>
            <p class="text-muted mb-0">${product.description.slice(0, 96)}${product.description.length > 96 ? '...' : ''}</p>
            <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-1">
              <div>
                <div class="rating">${renderStars(product.rating)}</div>
                <strong class="price">$${product.discountPrice.toFixed(2)}</strong>
              </div>
              <div class="d-flex gap-2 flex-wrap">
                <button class="btn btn-brand btn-sm" data-add-to-cart="${product.id}"><i class="fa-solid fa-cart-plus me-1"></i>Add To Cart</button>
                <a class="btn btn-outline-brand btn-sm" href="product-view.html?id=${product.id}">View Details</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    `).join('') : `
      <div class="col-12">
        <div class="alert alert-light border rounded-4 mb-0">No products match your current filters.</div>
      </div>
    `;

    renderPagination(pageCount);
  };

  categoryNav.querySelectorAll("[data-category-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.categoryNav;
      categoryFilter.value = activeCategory;
      currentPage = 1;
      categoryNav.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      renderCards();
    });
  });

  categoryFilter.addEventListener("change", () => {
    activeCategory = categoryFilter.value === "All" ? "All" : categoryFilter.value;
    currentPage = 1;
    categoryNav.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.categoryNav === activeCategory));
    renderCards();
  });

  priceFilter.addEventListener("input", () => {
    currentPage = 1;
    renderCards();
  });

  categorySearch.addEventListener("input", () => {
    currentPage = 1;
    renderCards();
  });

  sortSelect.addEventListener("change", () => {
    currentPage = 1;
    renderCards();
  });

  resetButton.addEventListener("click", () => {
    activeCategory = initialCategory;
    currentPage = 1;
    categoryFilter.value = activeCategory;
    categorySearch.value = "";
    priceFilter.value = "300";
    sortSelect.value = "default";
    categoryNav.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.categoryNav === activeCategory));
    renderCards();
  });

  pagination.addEventListener("click", (event) => {
    const pageNumberButton = event.target.closest("[data-page-number]");
    const navButton = event.target.closest("[data-page-nav]");

    if (pageNumberButton) {
      currentPage = Number(pageNumberButton.dataset.pageNumber);
      renderCards();
      return;
    }

    if (!navButton) {
      return;
    }

    const filteredCount = getFilteredProducts().length;
    const pageCount = Math.max(1, Math.ceil(filteredCount / pageSize));
    if (navButton.dataset.pageNav === 'prev' && currentPage > 1) {
      currentPage -= 1;
    }
    if (navButton.dataset.pageNav === 'next' && currentPage < pageCount) {
      currentPage += 1;
    }
    renderCards();
  });

  renderCards();
}