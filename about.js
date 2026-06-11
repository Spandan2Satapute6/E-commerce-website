document.addEventListener('DOMContentLoaded', () => {
  renderAboutPage();
});

function renderAboutPage() {
  const root = document.querySelector('#aboutPageRoot');
  if (!root) {
    return;
  }

  root.innerHTML = `
    <section class="page-banner container">
      <div class="about-hero card-clean overflow-hidden mb-5">
        <div class="row g-0 align-items-stretch">
          <div class="col-lg-6 p-4 p-md-5 d-flex align-items-center">
            <div>
              <p class="text-uppercase text-success fw-semibold mb-2">About Us</p>
              <h1 class="display-4 mb-3">We build shopping experiences people enjoy using.</h1>
              <p class="section-subtitle mb-0">EcoMart is a modern e-commerce concept focused on clean discovery, simple checkout, and a friendly brand experience across every device.</p>
            </div>
          </div>
          <div class="col-lg-6 about-hero-media" style="background-image:url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1400&q=80')"></div>
        </div>
      </div>
    </section>

    <section class="section-padding pt-0 container">
      <div class="row g-4 align-items-center">
        <div class="col-lg-6">
          <img class="img-fluid rounded-5 shadow" src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80" alt="Team collaboration">
        </div>
        <div class="col-lg-6">
          <p class="text-uppercase text-success fw-semibold mb-2">Images & Text</p>
          <h2 class="section-title">Our Story</h2>
          <p class="text-muted">EcoMart started with a simple goal: make online shopping feel calmer, faster, and more intuitive. The storefront was shaped around product clarity, smooth navigation, and a checkout journey that reduces friction.</p>
          <p class="text-muted mb-0">Over time, our focus expanded from just good visuals to a fuller shopping system with category discovery, responsive layouts, local-storage cart behavior, and a stronger mobile-first experience.</p>
        </div>
      </div>
    </section>

    <section class="section-padding soft-bg rounded-5 container my-4">
      <div class="row g-4">
        <div class="col-lg-6">
          <div class="info-panel p-4 h-100">
            <h3 class="mb-3">Mission</h3>
            <p class="text-muted mb-0">To create a straightforward, trustworthy shopping experience with fast product discovery, clear pricing, and easy purchasing on any screen size.</p>
          </div>
        </div>
        <div class="col-lg-6">
          <div class="info-panel p-4 h-100">
            <h3 class="mb-3">Vision</h3>
            <p class="text-muted mb-0">To become a polished digital storefront pattern for modern commerce, where browsing, buying, and returning to shop again all feel natural.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-padding container">
      <div class="text-center mb-4">
        <p class="text-uppercase text-success fw-semibold mb-2">Features</p>
        <h2 class="section-title">Why Choose Us</h2>
        <p class="section-subtitle mx-auto">We prioritize quality, convenience, and confidence at every stage of the experience.</p>
      </div>
      <div class="row g-4">
        ${[
          { icon: 'fa-solid fa-award', title: 'Quality Products', text: 'Carefully presented products with strong visuals, ratings, and useful details.' },
          { icon: 'fa-solid fa-truck-fast', title: 'Fast Delivery', text: 'Designed to support a faster path from product discovery to checkout.' },
          { icon: 'fa-solid fa-shield-heart', title: 'Secure Payments', text: 'Clear trust signals and payment-ready layouts built into the experience.' },
          { icon: 'fa-solid fa-face-smile', title: 'Customer Satisfaction', text: 'A clean interface that helps people browse confidently and return easily.' },
        ].map((item) => `
          <div class="col-md-6 col-lg-3">
            <div class="feature-card p-4 h-100 about-feature-card">
              <i class="${item.icon} fs-3 text-success mb-3"></i>
              <h5>${item.title}</h5>
              <p class="mb-0 text-muted">${item.text}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="section-padding pt-0 container">
      <div class="text-center mb-4">
        <h2 class="section-title">Our Team</h2>
        <p class="section-subtitle mx-auto">A small cross-functional group focused on product, design, and customer experience.</p>
      </div>
      <div class="row g-4">
        ${[
          { name: 'Maya Patel', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80' },
          { name: 'Ethan Brooks', role: 'Product Lead', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80' },
          { name: 'Sofia Chen', role: 'Customer Experience', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=900&q=80' },
          { name: 'Daniel Ahmed', role: 'Frontend Engineer', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80' },
        ].map((member) => `
          <div class="col-md-6 col-lg-3">
            <div class="team-card text-center p-4 h-100">
              <img src="${member.image}" alt="${member.name}" class="team-avatar mb-3">
              <h5 class="mb-1">${member.name}</h5>
              <p class="text-muted mb-3">${member.role}</p>
              <div class="d-flex justify-content-center gap-3 fs-5">
                <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
                <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="section-padding soft-bg rounded-5 container my-4">
      <div class="text-center mb-4">
        <p class="text-uppercase text-success fw-semibold mb-2">Testimonials</p>
        <h2 class="section-title">Customer Testimonials</h2>
        <p class="section-subtitle mx-auto">A few impressions from people browsing the EcoMart concept.</p>
      </div>
      <div class="row g-4">
        ${[
          { name: 'Sarah M.', text: 'The pages feel premium and very easy to follow on mobile.' },
          { name: 'David K.', text: 'Filtering and browsing products feels quick and intentional.' },
          { name: 'Amina R.', text: 'The design makes the whole shopping experience feel trustworthy.' },
        ].map((quote) => `
          <div class="col-lg-4">
            <div class="testimonial-card p-4 h-100">
              <div class="d-flex align-items-center gap-3 mb-3">
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80" class="testimonial-avatar" alt="Customer">
                <div>
                  <strong class="d-block">${quote.name}</strong>
                  <small class="text-muted">Verified shopper</small>
                </div>
              </div>
              <p class="mb-0 text-muted">"${quote.text}"</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}
