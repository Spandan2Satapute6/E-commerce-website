document.addEventListener('DOMContentLoaded', () => {
  renderSearchPage();
  bindSearchEvents();
});

function renderSearchPage() {
  const root = document.querySelector('#searchPageRoot');
  if (!root) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';

  root.innerHTML = `
    <section class="page-banner container">
      <div class="search-hero card-clean overflow-hidden mb-5">
        <div class="row g-0 align-items-stretch">
          <div class="col-lg-6 p-4 p-md-5 d-flex align-items-center">
            <div>
              <p class="text-uppercase text-success fw-semibold mb-2">Search Products</p>
              <h1 class="display-4 mb-3">Find the right product fast.</h1>
              <p class="section-subtitle mb-0">Search by name or category, refine by price and rating, and jump straight to a product detail page.</p>
            </div>
          </div>
          <div class="col-lg-6 search-hero-media" style="background-image:url('https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1400&q=80')"></div>
        </div>
      </div>

      <div class="search-panel summary-card p-3 p-md-4 mb-4">
        <div class="row g-3 align-items-center">
          <div class="col-lg-6">
            <label class="form-label" for="searchInput">Search</label>
            <div class="input-group input-group-lg">
              <span class="input-group-text bg-white"><i class="fa-solid fa-magnifying-glass text-success"></i></span>
              <input id="searchInput" class="form-control" type="search" placeholder="Search products, categories, or keywords" value="${escapeHtml(initialQuery)}">
              <button class="btn btn-brand" type="button" id="searchButton">Search</button>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="row g-3">
              <div class="col-md-4">
                <label class="form-label" for="searchCategoryFilter">Category</label>
                <select id="searchCategoryFilter" class="form-select"></select>
              </div>
              <div class="col-md-4">
                <label class="form-label" for="searchPriceFilter">Max Price</label>
                <input id="searchPriceFilter" type="range" class="form-range" min="50" max="300" step="1" value="300">
                <div class="small text-muted d-flex justify-content-between"><span>$50</span><span id="searchPriceValue">$300</span></div>
              </div>
              <div class="col-md-4">
                <label class="form-label" for="searchRatingFilter">Rating</label>
                <select id="searchRatingFilter" class="form-select">
                  <option value="0">All Ratings</option>
                  <option value="4">4 Stars & Up</option>
                  <option value="4.5">4.5 Stars & Up</option>
                  <option value="4.8">4.8 Stars & Up</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <div>
          <p class="text-uppercase text-success fw-semibold mb-1">Search Products Listing</p>
          <p class="mb-0 text-muted" id="searchResultCount"></p>
        </div>
        <button type="button" class="btn btn-outline-brand btn-sm" id="clearSearchFilters"><i class="fa-solid fa-rotate-left me-2"></i>Clear Filters</button>
      </div>

      <div class="row g-4" id="searchResultsGrid"></div>
    </section>
  `;
}

function bindSearchEvents() {
  const input = document.querySelector('#searchInput');
  const button = document.querySelector('#searchButton');
  const categoryFilter = document.querySelector('#searchCategoryFilter');
  const priceFilter = document.querySelector('#searchPriceFilter');
  const priceValue = document.querySelector('#searchPriceValue');
  const ratingFilter = document.querySelector('#searchRatingFilter');
  const resultsGrid = document.querySelector('#searchResultsGrid');
  const resultCount = document.querySelector('#searchResultCount');
  const clearButton = document.querySelector('#clearSearchFilters');

  if (!input || !button || !categoryFilter || !priceFilter || !ratingFilter || !resultsGrid || !resultCount || !clearButton) {
    return;
  }

  categoryFilter.innerHTML = ['All', ...new Set(PRODUCTS.map((product) => product.category))]
    .map((category) => `<option value="${category}">${category}</option>`)
    .join('');

  const runSearch = () => {
    const query = input.value.trim().toLowerCase();
    const selectedCategory = categoryFilter.value;
    const maxPrice = Number(priceFilter.value);
    const minRating = Number(ratingFilter.value);

    const filtered = PRODUCTS.filter((product) => {
      const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query) || product.description.toLowerCase().includes(query);
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.discountPrice <= maxPrice;
      const matchesRating = minRating === 0 || product.rating >= minRating;
      return matchesQuery && matchesCategory && matchesPrice && matchesRating;
    });

    resultCount.textContent = `${filtered.length} products found`;
    priceValue.textContent = `$${priceFilter.value}`;

    resultsGrid.innerHTML = filtered.length ? filtered.map((product) => `
      <div class="col-sm-6 col-lg-4">
        <div class="search-product-card h-100">
          <div class="product-thumb">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="p-4 d-grid gap-2">
            <small class="text-uppercase text-success fw-semibold">${product.category}</small>
            <h5 class="mb-1">${product.name}</h5>
            <div class="rating">${renderStars(product.rating)}</div>
            <strong class="price">$${product.discountPrice.toFixed(2)}</strong>
            <div class="d-flex flex-wrap gap-2 pt-1">
              <button class="btn btn-brand btn-sm" data-add-to-cart="${product.id}"><i class="fa-solid fa-cart-plus me-1"></i>Add To Cart</button>
              <a class="btn btn-outline-brand btn-sm" href="product-view.html?id=${product.id}">View Details</a>
            </div>
          </div>
        </div>
      </div>
    `).join('') : `
      <div class="col-12">
        <div class="summary-card p-4 text-center">
          <div class="fs-1 text-success mb-3"><i class="fa-solid fa-magnifying-glass"></i></div>
          <h4 class="mb-2">No results found</h4>
          <p class="text-muted mb-0">Try a different keyword or clear the filters.</p>
        </div>
      </div>
    `;
  };

  button.addEventListener('click', runSearch);
  input.addEventListener('input', runSearch);
  categoryFilter.addEventListener('change', runSearch);
  priceFilter.addEventListener('input', runSearch);
  ratingFilter.addEventListener('change', runSearch);

  clearButton.addEventListener('click', () => {
    input.value = '';
    categoryFilter.value = 'All';
    priceFilter.value = '300';
    ratingFilter.value = '0';
    runSearch();
  });

  runSearch();
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
  }[character] || character));
}
