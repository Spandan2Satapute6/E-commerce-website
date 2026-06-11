document.addEventListener('DOMContentLoaded', () => {
  renderContactPage();
  bindContactForm();
});

function renderContactPage() {
  const root = document.querySelector('#contactPageRoot');
  if (!root) {
    return;
  }

  root.innerHTML = `
    <section class="page-banner container">
      <div class="contact-hero card-clean overflow-hidden mb-5">
        <div class="row g-0 align-items-stretch">
          <div class="col-lg-6 p-4 p-md-5 d-flex align-items-center">
            <div>
              <p class="text-uppercase text-success fw-semibold mb-2">Contact Us</p>
              <h1 class="display-4 mb-3">We’d love to hear from you.</h1>
              <p class="section-subtitle mb-0">Reach out with questions, feedback, or support requests and our team will get back to you quickly.</p>
            </div>
          </div>
          <div class="col-lg-6 contact-hero-media" style="background-image:url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=80')"></div>
        </div>
      </div>

      <div class="row g-4 mb-4">
        ${[
          { icon: 'fa-solid fa-location-dot', title: 'Address', text: '123 Market Street, New York, USA' },
          { icon: 'fa-solid fa-phone', title: 'Phone', text: '+1 (555) 012-3456' },
          { icon: 'fa-solid fa-envelope', title: 'Email', text: 'support@ecomart.com' },
          { icon: 'fa-solid fa-clock', title: 'Working Hours', text: 'Mon - Fri: 9:00 AM - 6:00 PM' },
        ].map((item) => `
          <div class="col-md-6 col-lg-3">
            <div class="contact-info-card p-4 h-100">
              <i class="${item.icon} fs-3 text-success mb-3"></i>
              <h5 class="mb-2">${item.title}</h5>
              <p class="mb-0 text-muted">${item.text}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="row g-4 align-items-start">
        <div class="col-lg-7">
          <form class="contact-form-card p-4 p-md-5 needs-validation" id="contactForm" novalidate>
            <h3 class="mb-4">Send us a message</h3>
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label" for="fullName">Full Name</label>
                <input type="text" class="form-control" id="fullName" required>
                <div class="invalid-feedback">Please enter your full name.</div>
              </div>
              <div class="col-md-6">
                <label class="form-label" for="emailAddress">Email Address</label>
                <input type="email" class="form-control" id="emailAddress" required>
                <div class="invalid-feedback">Please enter a valid email address.</div>
              </div>
              <div class="col-12">
                <label class="form-label" for="subject">Subject</label>
                <input type="text" class="form-control" id="subject" required>
                <div class="invalid-feedback">Please enter a subject.</div>
              </div>
              <div class="col-12">
                <label class="form-label" for="message">Message</label>
                <textarea class="form-control" id="message" rows="6" required></textarea>
                <div class="invalid-feedback">Please write your message.</div>
              </div>
              <div class="col-12 d-grid d-md-flex justify-content-md-end pt-2">
                <button class="btn btn-brand px-4" type="submit"><i class="fa-solid fa-paper-plane me-2"></i>Send Message</button>
              </div>
            </div>
          </form>
        </div>

        <div class="col-lg-5 d-grid gap-4">
          <div class="contact-social-card p-4">
            <h4 class="mb-3">Follow Us</h4>
            <div class="d-flex flex-wrap gap-3 fs-5">
              <a class="share-icon" href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a class="share-icon" href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a class="share-icon" href="#" aria-label="Twitter"><i class="fa-brands fa-x-twitter"></i></a>
              <a class="share-icon" href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            </div>
          </div>
          <div class="contact-map-card overflow-hidden">
            <iframe
              title="EcoMart Location Map"
              src="https://www.google.com/maps?q=New%20York%20City&z=12&output=embed"
              width="100%"
              height="360"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"></iframe>
          </div>
        </div>
      </div>
    </section>
  `;
}

function bindContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form || typeof window.jQuery !== 'function') {
    if (!form) {
      return;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      form.classList.remove('was-validated');
      form.reset();
      showContactToast('Your message has been sent successfully.');
    });
    return;
  }

  const $form = window.jQuery(form);
  const $fields = $form.find('input, textarea');

  function setFieldState($field, isValid) {
    $field.toggleClass('is-valid', isValid);
    $field.toggleClass('is-invalid', !isValid);
  }

  function validateField($field) {
    const value = $field.val().trim();
    const id = $field.attr('id');
    let isValid = value.length > 0;

    if (id === 'emailAddress') {
      isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    setFieldState($field, isValid);
    return isValid;
  }

  $fields.on('blur input', function () {
    validateField(window.jQuery(this));
  });

  $form.on('submit', function (event) {
    event.preventDefault();

    const isFormValid = $fields.toArray().every((field) => validateField(window.jQuery(field)));
    if (!isFormValid) {
      $form.addClass('was-validated');
      return;
    }

    $form.removeClass('was-validated');
    $fields.removeClass('is-valid is-invalid');
    form.reset();
    showContactToast('Your message has been sent successfully.');
  });
}

function showContactToast(message) {
  const toast = document.createElement('div');
  toast.className = 'alert alert-success shadow rounded-4 px-3 py-2 position-fixed top-0 end-0 m-3 contact-toast';
  toast.style.zIndex = '2000';
  toast.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i>${message}`;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2000);
}
