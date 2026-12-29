// Athithi Core Application Engine

let pendingBookingHotelId = undefined;

function getLogoSVG(idPrefix = 'header') {
  const bgId = `${idPrefix}-logo-bg`;
  const goldId = `${idPrefix}-logo-gold`;
  return `
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${bgId}" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0b3b36"/>
          <stop offset="100%" stop-color="#195c4b"/>
        </linearGradient>
        <linearGradient id="${goldId}" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f3d28a"/>
          <stop offset="100%" stop-color="#cf9238"/>
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#${bgId})"/>
      <rect x="4" y="4" width="56" height="56" rx="13" stroke="url(#${goldId})" stroke-opacity="0.38" stroke-width="1.5"/>
      <path d="M32 14L17 48H24.2L27.5 39.5H36.5L39.8 48H47L32 14ZM29.7 33.8L32 27.6L34.3 33.8H29.7Z" fill="#ffffff"/>
      <circle cx="32" cy="11.5" r="2.6" fill="url(#${goldId})"/>
      <path d="M15 51H49" stroke="url(#${goldId})" stroke-width="2.6" stroke-linecap="round"/>
    </svg>
  `;
}

function getServiceIcon(name) {
  const icons = {
    bed: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
    utensils: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
    bell: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z"/><path d="M12 4v2"/><path d="M19 15a7 7 0 0 0-14 0"/></svg>`,
    waves: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
    sparkles: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>`,
    wifi: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 20 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
    car: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`
  };
  return icons[name] || icons.bed;
}

function showToast(msg) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3600);
}

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

function getTodayISO(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function checkHotelAvailability(hotelId, checkIn, checkOut) {
  const hotels = StayEasyStore.getHotels();
  const hotel = hotels.find((h) => h.id === hotelId);
  if (!hotel || !hotel.available) return { available: false, roomsLeft: 0 };

  if (!checkIn || !checkOut) return { available: true, roomsLeft: hotel.totalRooms };

  const bookings = StayEasyStore.getBookings().filter(
    (b) => b.hotelId === hotelId && b.status !== 'Cancelled' && b.status !== 'Completed'
  );
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  let overlapping = 0;

  bookings.forEach((b) => {
    const bStart = new Date(b.checkIn);
    const bEnd = new Date(b.checkOut);
    if (start < bEnd && end > bStart) overlapping += 1;
  });

  const roomsLeft = Math.max(0, hotel.totalRooms - overlapping);
  return { available: roomsLeft > 0, roomsLeft };
}

// ================= HEADER & FOOTER =================
function renderHeader(activePage) {
  const user = StayEasyStore.getCurrentUser();
  const lang = StayEasyStore.getLang();
  const wishlistCount = StayEasyStore.getWishlist().length;
  const header = document.getElementById('site-header');
  if (!header) return;

  const servicesMenuItems = HOTEL_SERVICES.map(
    (s) => `<a class="dropdown-item" href="services.html?service=${s.id}">• ${getLocalizedField(s, 'title')}</a>`
  ).join('');

  const hotelCategoryItems = HOTEL_CATEGORIES.map(
    (cat) => `<a class="dropdown-item" href="hotels.html?category=${encodeURIComponent(cat)}">🏨 ${cat} (5)</a>`
  ).join('');

  const langOptions = LANGUAGES.map(
    (l) => `<option value="${l.code}" ${lang === l.code ? 'selected' : ''}>${l.label}</option>`
  ).join('');

  header.innerHTML = `
    <div class="top-royal-ribbon">
      <span>✦ ROYAL WINTER ESCAPES · UP TO 20% OFF HERITAGE PALACES</span>
      <span class="ribbon-sep">◆</span>
      <span>24/7 ROYAL CONCIERGE: +91 22 4890 7700</span>
    </div>
    <div class="header-inner">
      <a class="logo" href="hotel.html">
        ${getLogoSVG()}
        <span>Athithi<span class="logo-accent">.</span></span>
      </a>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="hotel.html" class="${activePage === 'home' ? 'active' : ''}" data-i18n="nav_home">Home</a>

        <div class="nav-dropdown" id="hotels-dropdown">
          <button type="button" class="nav-dropdown-trigger ${activePage === 'hotels' ? 'active' : ''}" aria-expanded="false" onclick="toggleNavDropdown('hotels-dropdown', event)">
            <span data-i18n="nav_hotels">Hotels</span> ▾
          </button>
          <div class="nav-dropdown-menu">
            <div class="dropdown-section-title" data-i18n="filter_category">All Categories</div>
            <a class="dropdown-item" href="hotels.html">✨ <span data-i18n="hotels_view_all">View All Hotels</span></a>
            ${hotelCategoryItems}
          </div>
        </div>

        <div class="nav-dropdown" id="services-dropdown">
          <button type="button" class="nav-dropdown-trigger ${activePage === 'services' ? 'active' : ''}" aria-expanded="false" onclick="toggleNavDropdown('services-dropdown', event)">
            <span data-i18n="nav_services">Services</span> ▾
          </button>
          <div class="nav-dropdown-menu">
            <div class="dropdown-section-title" data-i18n="nav_services">Services</div>
            ${servicesMenuItems}
          </div>
        </div>

        <a href="about.html" class="${activePage === 'about' ? 'active' : ''}" data-i18n="nav_about">About</a>
        <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}" data-i18n="nav_contact">Contact</a>
      </nav>

      <div class="header-actions">
        <select id="lang-select" class="lang-select" aria-label="Select Language" onchange="switchLanguage(this.value)">
          ${langOptions}
        </select>

        <button type="button" class="wishlist-nav-btn" onclick="openWishlistModal()" title="Wishlist">
          <span style="color:#dc3545;">♥</span>
          <span class="hide-md" data-i18n="nav_wishlist">Wishlist</span>
          <span class="wishlist-badge" id="nav-wishlist-count">${wishlistCount}</span>
        </button>

        <button type="button" class="btn btn-primary btn-sm btn-book-nav" onclick="openBookingModal()" data-i18n="nav_book_stay">Book a Stay</button>

        <a href="customer-dashboard.html" onclick="openPanelWithAuth('customer', event)" class="btn btn-customer-nav btn-sm ${activePage === 'customer' ? 'active' : ''}" data-i18n="nav_customer_panel">Customer Panel</a>

        ${
          activePage === 'admin' || activePage === 'customer'
            ? `<a href="hotel.html?nosplash=1" onclick="sessionStorage.setItem('athithi_skip_splash','1')" class="btn btn-sm hide-mobile-nav btn-back-panel" title="Back to Website">← Website</a>`
            : user && user.role === 'admin'
              ? `<a href="admin-dashboard.html" onclick="openPanelWithAuth('admin', event)" class="btn btn-sm hide-mobile-nav btn-back-panel" title="Back to Admin">🛡️ Admin</a>`
              : user
                ? `<a href="customer-dashboard.html" onclick="openPanelWithAuth('customer', event)" class="btn btn-sm hide-mobile-nav btn-back-panel" title="Back to Customer">👤 Customer</a>`
                : ''
        }

        <button type="button" id="mobile-menu-btn" class="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false" onclick="toggleMobileDrawer()">☰</button>
      </div>
    </div>
  `;

  let drawer = document.getElementById('mobile-drawer');
  if (!drawer) {
    drawer = document.createElement('div');
    drawer.className = 'mobile-drawer';
    drawer.id = 'mobile-drawer';
    document.body.appendChild(drawer);
  }
  drawer.classList.remove('open');
  drawer.innerHTML = `
    <a href="hotel.html" class="${activePage === 'home' ? 'active' : ''}" data-i18n="nav_home">Home</a>
    <a href="hotels.html" class="${activePage === 'hotels' ? 'active' : ''}" data-i18n="nav_hotels">Hotels</a>
    <a href="services.html" class="${activePage === 'services' ? 'active' : ''}" data-i18n="nav_services">Services</a>
    <a href="about.html" class="${activePage === 'about' ? 'active' : ''}" data-i18n="nav_about">About</a>
    <a href="contact.html" class="${activePage === 'contact' ? 'active' : ''}" data-i18n="nav_contact">Contact</a>
    <a href="customer-dashboard.html" onclick="toggleMobileDrawer(); openPanelWithAuth('customer', event)" data-i18n="nav_customer_panel">Customer Panel</a>
    ${
      activePage === 'admin' || activePage === 'customer'
        ? `<a href="hotel.html?nosplash=1" onclick="sessionStorage.setItem('athithi_skip_splash','1')">← Back to Website</a>`
        : user && user.role === 'admin'
          ? `<a href="admin-dashboard.html" onclick="toggleMobileDrawer(); openPanelWithAuth('admin', event)">🛡️ Back to Admin</a>`
          : user
            ? `<a href="customer-dashboard.html" onclick="toggleMobileDrawer(); openPanelWithAuth('customer', event)">👤 Back to Customer</a>`
            : ''
    }
    <button type="button" class="btn btn-outline" onclick="toggleMobileDrawer(); openWishlistModal()">♥ <span data-i18n="nav_wishlist">Wishlist</span> (${wishlistCount})</button>
    <button type="button" class="btn btn-accent" onclick="toggleMobileDrawer(); openBookingModal()" data-i18n="nav_book_stay">Book a Stay</button>
  `;
}

function updateWishlistBadge() {
  const badge = document.getElementById('nav-wishlist-count');
  if (badge) badge.textContent = StayEasyStore.getWishlist().length;
}

function toggleNavDropdown(id, event) {
  if (event) event.stopPropagation();
  const target = document.getElementById(id);
  if (!target) return;
  const willOpen = !target.classList.contains('open');
  document.querySelectorAll('.nav-dropdown.open').forEach((d) => {
    d.classList.remove('open');
    const btn = d.querySelector('.nav-dropdown-trigger');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
  if (willOpen) {
    target.classList.add('open');
    const btn = target.querySelector('.nav-dropdown-trigger');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-dropdown')) {
    document.querySelectorAll('.nav-dropdown.open').forEach((d) => {
      d.classList.remove('open');
      const btn = d.querySelector('.nav-dropdown-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }
});

function toggleMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const btn = document.getElementById('mobile-menu-btn');
  if (!drawer) return;
  const isOpen = drawer.classList.toggle('open');
  if (btn) {
    btn.textContent = isOpen ? '✕' : '☰';
    btn.setAttribute('aria-expanded', String(isOpen));
  }
}

function renderFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;
  footer.className = 'site-footer';
  footer.innerHTML = `
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="logo" href="hotel.html">
          ${getLogoSVG('footer')}
          <span>Athithi<span class="logo-accent">.</span></span>
        </a>
        <p data-i18n="footer_tagline">Curated luxury stays, effortless online booking, and warm 24/7 hospitality across India.</p>
        <div class="social-links" aria-label="Social Media">
          <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a href="https://x.com" target="_blank" rel="noopener" aria-label="Twitter X">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4l16 16M20 4L4 20"/></svg>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener" aria-label="YouTube">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><polygon points="10 9 16 12 10 15"/></svg>
          </a>
        </div>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer_quick_links">Quick Links</h4>
        <ul>
          <li><a href="hotel.html" data-i18n="nav_home">Home</a></li>
          <li><a href="hotels.html" data-i18n="nav_hotels">Hotels</a></li>
          <li><a href="services.html" data-i18n="nav_services">Services</a></li>
          <li><a href="about.html" data-i18n="nav_about">About</a></li>
          <li><a href="contact.html" data-i18n="nav_contact">Contact</a></li>
        </ul>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer_services">Hotel Services</h4>
        <ul>
          ${HOTEL_SERVICES.slice(0, 5).map((s) => `<li><a href="services.html?service=${s.id}">${getLocalizedField(s, 'title')}</a></li>`).join('')}
        </ul>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer_contact">Contact Us</h4>
        <ul class="footer-contact-list">
          <li><span>📍</span> <span data-i18n="footer_address">42 Marine Drive, Colaba, Mumbai 400001, India</span></li>
          <li><span>📞</span> <span data-i18n="footer_phone">+91 22 4890 7700</span></li>
          <li><span>✉️</span> <span data-i18n="footer_email">concierge@athithi.in</span></li>
          <li><span>🕒</span> <span data-i18n="footer_hours">24/7 Guest Support Desk</span></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span data-i18n="footer_copyright">© 2026 Athithi Hospitality Pvt. Ltd. All rights reserved.</span>
      <span>6 Languages: EN · मराठी · हिन्दी · ગુજરાતી · தமிழ் · Español</span>
    </div>
  `;
}

// ================= GLOBAL MODALS =================
function ensureGlobalModals() {
  if (document.getElementById('booking-modal')) return;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <!-- BOOKING & PAYMENT MODAL -->
    <div class="modal-backdrop" id="booking-modal" role="dialog" aria-modal="true">
      <div class="modal-box booking-modal-modern">
        <div class="modal-head booking-modal-head">
          <div class="auth-brand-row">
            <span class="auth-brand-pill">Athithi Reservation</span>
            <h3 id="bk-modal-title" data-i18n="modal_book_title">Complete Your Reservation</h3>
          </div>
          <button type="button" class="modal-close" onclick="closeModal('booking-modal')">×</button>
        </div>
        <div class="modal-body booking-modal-body">
          <div id="bk-step-1">
            <div class="form-grid">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div class="form-group">
                  <label>Hotel</label>
                  <select id="bk-hotel" onchange="onBookingHotelChange()"></select>
                </div>
                <div class="form-group">
                  <label data-i18n="modal_select_room">Select Room Type</label>
                  <select id="bk-room" onchange="updateBookingSummary()"></select>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div class="form-group">
                  <label data-i18n="modal_checkin">Check-in Date</label>
                  <input type="date" id="bk-checkin" onchange="updateBookingSummary()">
                </div>
                <div class="form-group">
                  <label data-i18n="modal_checkout">Check-out Date</label>
                  <input type="date" id="bk-checkout" onchange="updateBookingSummary()">
                </div>
              </div>
              <div id="bk-avail-banner" style="font-size:12.5px;font-weight:700;padding:6px 10px;border-radius:8px;"></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div class="form-group">
                  <label data-i18n="modal_guests">Number of Guests</label>
                  <select id="bk-guests">
                    <option value="1">1</option>
                    <option value="2" selected>2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                  </select>
                </div>
                <div class="form-group">
                  <label data-i18n="modal_guest_phone">Phone Number</label>
                  <input type="tel" id="bk-phone" placeholder="+91 98765 43210" required>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div class="form-group">
                  <label data-i18n="modal_guest_name">Full Name</label>
                  <input type="text" id="bk-name" placeholder="Your Full Name" required>
                </div>
                <div class="form-group">
                  <label data-i18n="modal_guest_email">Email Address</label>
                  <input type="email" id="bk-email" placeholder="you@example.com" required>
                </div>
              </div>
            </div>

            <div class="price-summary-box" id="bk-price-summary"></div>
            <button type="button" class="btn btn-accent" style="width:100%;" onclick="goToPaymentStep()" data-i18n="modal_proceed_pay">Proceed to Payment</button>
          </div>

          <div id="bk-step-2" style="display:none;">
            <p style="margin-top:0;font-weight:700;" data-i18n="modal_pay_method">Choose Payment Method</p>
            <div class="pay-methods" id="pay-methods-list">
              <div class="pay-method-opt selected" data-method="UPI" onclick="selectPayMethod(this)">📱 <span data-i18n="modal_pay_upi">UPI / QR Instant Pay</span></div>
              <div class="pay-method-opt" data-method="Credit Card" onclick="selectPayMethod(this)">💳 <span data-i18n="modal_pay_card">Credit / Debit Card</span></div>
              <div class="pay-method-opt" data-method="Net Banking" onclick="selectPayMethod(this)">🏦 <span data-i18n="modal_pay_net">Net Banking</span></div>
              <div class="pay-method-opt" data-method="Pay at Hotel" onclick="selectPayMethod(this)">🏨 <span data-i18n="modal_pay_hotel">Pay at Hotel</span></div>
            </div>

            <div id="pay-fields-box" class="form-group" style="margin-bottom:16px;">
              <label>UPI ID (e.g. name@upi)</label>
              <input type="text" id="pay-detail-input" value="guest@okaxis">
            </div>

            <div class="price-summary-box" id="bk-pay-total-box"></div>

            <div style="display:flex;gap:10px;">
              <button type="button" class="btn btn-outline" onclick="backToBookingStep()" data-i18n="modal_back">Back</button>
              <button type="button" class="btn btn-primary" style="flex:1;" onclick="confirmAndPay()" data-i18n="modal_confirm_pay">Confirm &amp; Pay Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- UNIFIED MODERN SIGN IN & REGISTER MODAL -->
    <div class="modal-backdrop" id="auth-modal" role="dialog" aria-modal="true">
      <div class="modal-box auth-modal-modern" style="max-width:460px;">
        <div class="modal-head auth-modal-head">
          <svg class="auth-head-svg" viewBox="0 0 180 120" fill="none" aria-hidden="true">
            <circle cx="132" cy="54" r="46" stroke="rgba(243,210,138,0.22)" stroke-width="1.2" stroke-dasharray="4 4"/>
            <circle cx="132" cy="54" r="30" stroke="rgba(243,210,138,0.32)" stroke-width="1.2"/>
            <path d="M114 74V48C114 38.0589 122.059 30 132 30C141.941 30 150 38.0589 150 48V74" stroke="rgba(243,210,138,0.55)" stroke-width="1.6"/>
            <path d="M132 18L134.8 25.2L142 28L134.8 30.8L132 38L129.2 30.8L122 28L129.2 25.2L132 18Z" fill="rgba(243,210,138,0.65)"/>
            <circle cx="78" cy="24" r="3" fill="rgba(243,210,138,0.45)"/>
            <circle cx="164" cy="92" r="4" fill="rgba(243,210,138,0.35)"/>
          </svg>
          <div class="auth-brand-row">
            <div class="auth-pill-row">
              <span class="auth-brand-pill">Athithi Hospitality</span>
              <span class="auth-stars-mini">★ ★ ★ ★ ★</span>
            </div>
            <h3 id="auth-modal-title" data-i18n="auth_title_login">Welcome Back</h3>
            <p class="auth-head-sub">Luxury Stays · Instant Reservations · 24/7 Concierge</p>
          </div>
          <button type="button" class="modal-close" onclick="closeModal('auth-modal')">×</button>
        </div>
        <div class="modal-body auth-modal-body">
          <div id="auth-flow-notice" class="auth-flow-notice" style="display:none;" data-i18n="auth_reg_notice">
            Step 1: Register your account. Step 2: Sign in to complete your booking.
          </div>

          <form id="auth-form" class="form-grid auth-unified-form" onsubmit="handleAuthSubmit(event)">
            <div class="auth-segmented" role="tablist" aria-label="Authentication Mode">
              <button type="button" id="auth-tab-login" class="auth-seg-btn active" onclick="setAuthMode(false)" data-i18n="auth_btn_login">Sign In</button>
              <button type="button" id="auth-tab-register" class="auth-seg-btn" onclick="setAuthMode(true)" data-i18n="auth_btn_reg">Register</button>
            </div>

            <div class="auth-register-fields" id="auth-register-fields" style="display:none;">
              <div class="form-group">
                <label data-i18n="auth_name">Full Name</label>
                <div class="auth-input-icon-wrap">
                  <svg class="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <input type="text" id="auth-name">
                </div>
              </div>
              <div class="form-group">
                <label data-i18n="auth_phone">Phone Number</label>
                <div class="auth-input-icon-wrap">
                  <svg class="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  <input type="tel" id="auth-phone">
                </div>
              </div>
            </div>

            <div class="form-group">
              <label data-i18n="auth_email">Email Address</label>
              <div class="auth-input-icon-wrap">
                <svg class="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <input type="email" id="auth-email" required>
              </div>
            </div>

            <div class="form-group">
              <label data-i18n="auth_password">Password</label>
              <div class="password-field-wrap auth-input-icon-wrap">
                <svg class="auth-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <input type="password" id="auth-password" required>
                <button type="button" class="pwd-toggle-btn" onclick="togglePasswordVisibility('auth-password', this)" aria-label="Toggle password visibility">👁</button>
              </div>
            </div>

            <button type="submit" class="btn btn-primary auth-submit-cta" id="auth-submit-btn" data-i18n="auth_btn_login">Sign In</button>

            <div class="auth-demo-bar" id="auth-demo-bar">
              <span class="auth-demo-label">Quick Demo:</span>
              <button type="button" class="auth-demo-chip" onclick="fillDemoAuth('customer')" data-i18n="auth_demo_cust">Customer</button>
            </div>

            <div class="auth-security-foot">
              <span>🔒 256-Bit Encrypted</span>
              <span>✦ Instant Booking Sync</span>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- WISHLIST MODAL -->
    <div class="modal-backdrop" id="wishlist-modal" role="dialog" aria-modal="true">
      <div class="modal-box booking-modal-modern" style="max-width:720px;">
        <div class="modal-head booking-modal-head">
          <div>
            <span class="auth-brand-pill">♥ SAVED STAYS</span>
            <h3 data-i18n="wishlist_title">Your Saved Wishlist</h3>
          </div>
          <button type="button" class="modal-close" onclick="closeModal('wishlist-modal')">×</button>
        </div>
        <div class="modal-body booking-modal-body" id="wishlist-modal-body"></div>
      </div>
    </div>

    <!-- PROMO VIDEO MODAL -->
    <div class="modal-backdrop" id="promo-modal" role="dialog" aria-modal="true">
      <div class="modal-box" style="max-width:820px;background:#0e1b16;color:#fff;">
        <div class="modal-head" style="border-color:rgba(255,255,255,0.12);">
          <h3 style="color:#fff;">Athithi • Luxury Hospitality Film</h3>
          <button type="button" class="modal-close" style="background:rgba(255,255,255,0.15);color:#fff;" onclick="closePromoModal()">×</button>
        </div>
        <div class="modal-body" style="padding:0;position:relative;height:440px;background:#0e1b16;">
          <canvas id="promo-modal-canvas" style="width:100%;height:100%;display:block;"></canvas>
          <div style="position:absolute;left:20px;bottom:18px;right:20px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;">
            <span id="promo-slide-caption" style="background:rgba(14,27,22,0.72);backdrop-filter:blur(8px);padding:6px 14px;border-radius:999px;font-size:12.5px;font-weight:600;color:#f3d28a;border:1px solid rgba(243,210,138,0.3);">Athithi • Luxury Resorts &amp; Heritage Stays</span>
          </div>
        </div>
      </div>
    </div>

    <!-- REVIEW MODAL -->
    <div class="modal-backdrop" id="review-modal" role="dialog" aria-modal="true">
      <div class="modal-box booking-modal-modern" style="max-width:500px;">
        <div class="modal-head booking-modal-head">
          <div>
            <span class="auth-brand-pill">★ GUEST STORIES</span>
            <h3 data-i18n="reviews_add_btn">Write a Review</h3>
          </div>
          <button type="button" class="modal-close" onclick="closeModal('review-modal')">×</button>
        </div>
        <div class="modal-body booking-modal-body">
          <form class="form-grid" onsubmit="submitReview(event)">
            <div class="form-group">
              <label>Hotel</label>
              <select id="rev-hotel"></select>
            </div>
            <div class="form-group">
              <label>Your Name</label>
              <input type="text" id="rev-name" required placeholder="Aarav Deshmukh">
            </div>
            <div class="form-group">
              <label>Rating</label>
              <div class="rev-star-picker" id="rev-star-picker" role="radiogroup" aria-label="Select Star Rating">
                <button type="button" class="rev-star-btn active" data-val="5" onclick="setReviewRating(5)">★ 5</button>
                <button type="button" class="rev-star-btn" data-val="4" onclick="setReviewRating(4)">★ 4</button>
                <button type="button" class="rev-star-btn" data-val="3" onclick="setReviewRating(3)">★ 3</button>
                <button type="button" class="rev-star-btn" data-val="2" onclick="setReviewRating(2)">★ 2</button>
                <button type="button" class="rev-star-btn" data-val="1" onclick="setReviewRating(1)">★ 1</button>
              </div>
              <input type="hidden" id="rev-rating" value="5">
            </div>
            <div class="form-group">
              <label>Your Experience</label>
              <textarea id="rev-comment" rows="3" required placeholder="Share your stay experience, hospitality, and favorite moments..."></textarea>
            </div>
            <button type="submit" class="btn btn-accent" style="width:100%;border-radius:999px;">✦ Submit Review</button>
          </form>
        </div>
      </div>
    </div>

    <!-- RECEIPT MODAL -->
    <div class="modal-backdrop" id="receipt-modal" role="dialog" aria-modal="true">
      <div class="modal-box booking-modal-modern" style="max-width:480px;">
        <div class="modal-head booking-modal-head">
          <div>
            <span class="auth-brand-pill">✦ CONFIRMED</span>
            <h3>Booking Confirmation Receipt</h3>
          </div>
          <button type="button" class="modal-close" onclick="closeModal('receipt-modal')">×</button>
        </div>
        <div class="modal-body booking-modal-body" id="receipt-modal-body"></div>
      </div>
    </div>

    <!-- STAFF INFORMATION MODAL -->
    <div class="modal-backdrop" id="staff-info-modal" role="dialog" aria-modal="true">
      <div class="modal-box booking-modal-modern" style="max-width:500px;">
        <div class="modal-head booking-modal-head">
          <div>
            <span class="auth-brand-pill">👤 STAFF PROFILE</span>
            <h3 id="staff-info-title">Employee Information</h3>
          </div>
          <button type="button" class="modal-close" onclick="closeModal('staff-info-modal')">×</button>
        </div>
        <div class="modal-body booking-modal-body" id="staff-info-modal-body"></div>
      </div>
    </div>
  `;
  document.body.appendChild(wrapper);
}

function lockBackgroundScroll(lock) {
  const method = lock ? 'add' : 'remove';
  document.documentElement.classList[method]('modal-scroll-lock');
  document.body.classList[method]('modal-scroll-lock');
}

function initScrollLockGuards() {
  if (window.__athithiScrollGuardInstalled) return;
  window.__athithiScrollGuardInstalled = true;
  const preventBgScroll = (e) => {
    const isLocked =
      document.documentElement.classList.contains('modal-scroll-lock') ||
      document.documentElement.classList.contains('splash-scroll-lock');
    if (!isLocked) return;
    const scrollable = e.target && e.target.closest ? e.target.closest('.modal-box') : null;
    if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 2) return;
    e.preventDefault();
  };
  window.addEventListener('wheel', preventBgScroll, { passive: false });
  window.addEventListener('touchmove', preventBgScroll, { passive: false });
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('open');
  if (id === 'auth-modal') {
    pendingBookingHotelId = undefined;
    pendingPanelTarget = null;
  }
  if (!document.querySelector('.modal-backdrop.open')) {
    lockBackgroundScroll(false);
  }
}

// ================= WISHLIST MODAL =================
function openWishlistModal() {
  ensureGlobalModals();
  const savedIds = StayEasyStore.getWishlist();
  const savedHotels = StayEasyStore.getHotels().filter((h) => savedIds.includes(h.id));
  const body = document.getElementById('wishlist-modal-body');

  if (!savedHotels.length) {
    body.innerHTML = `<p style="text-align:center;color:var(--muted);padding:24px 0;" data-i18n="wishlist_empty">${t('wishlist_empty')}</p>`;
  } else {
    body.innerHTML = `
      <div style="display:grid;gap:14px;">
        ${savedHotels
          .map(
            (h) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px;border:1px solid var(--border);border-radius:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${h.image}" alt="${h.name}" style="width:76px;height:60px;object-fit:cover;border-radius:8px;">
              <div>
                <strong style="font-size:15px;">${getLocalizedField(h, 'name')}</strong>
                <div style="font-size:12.5px;color:var(--muted);">📍 ${getLocalizedField(h, 'location')} • ${formatINR(h.price)}${t('per_night')}</div>
              </div>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-accent btn-sm" onclick="closeModal('wishlist-modal'); openBookingModal('${h.id}')">${t('view_stay')}</button>
              <button type="button" class="btn btn-outline btn-sm" onclick="removeWishlistItem('${h.id}')">Remove</button>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;
  }
  document.getElementById('wishlist-modal').classList.add('open');
}

function removeWishlistItem(hotelId) {
  StayEasyStore.toggleWishlist(hotelId);
  updateWishlistBadge();
  openWishlistModal();
  if (typeof window.onStayEasyDataChanged === 'function') window.onStayEasyDataChanged();
}

// ================= BOOKING & PAYMENT LOGIC (WITH REGISTRATION -> LOGIN GATE) =================
let selectedPayMethod = 'UPI';
let pendingBookingCalc = null;

function openBookingModal(hotelId = null) {
  ensureGlobalModals();

  // Requirement 5: Customer must Register first, then Login before booking!
  const user = StayEasyStore.getCurrentUser();
  if (!user) {
    pendingBookingHotelId = hotelId;
    openAuthModal(true, true);
    showToast('Please register and sign in to continue booking.');
    return;
  }

  const hotels = StayEasyStore.getHotels();
  const select = document.getElementById('bk-hotel');
  select.innerHTML = hotels
    .map((h) => `<option value="${h.id}">${getLocalizedField(h, 'name')} (${getLocalizedField(h, 'location')})</option>`)
    .join('');

  if (hotelId) select.value = hotelId;

  const ci = document.getElementById('bk-checkin');
  const co = document.getElementById('bk-checkout');
  if (!ci.value) ci.value = getTodayISO(1);
  if (!co.value) co.value = getTodayISO(3);

  document.getElementById('bk-name').value = user.name || '';
  document.getElementById('bk-email').value = user.email || '';
  document.getElementById('bk-phone').value = user.phone || '';

  document.getElementById('bk-step-1').style.display = 'block';
  document.getElementById('bk-step-2').style.display = 'none';
  onBookingHotelChange();
  document.getElementById('booking-modal').classList.add('open');
  document.documentElement.classList.add('modal-scroll-lock');
  document.body.classList.add('modal-scroll-lock');
  applyTranslations();
}

function onBookingHotelChange() {
  const hotelId = document.getElementById('bk-hotel').value;
  const hotel = StayEasyStore.getHotels().find((h) => h.id === hotelId);
  const roomSelect = document.getElementById('bk-room');
  if (!hotel) return;

  roomSelect.innerHTML = hotel.rooms
    .map((r, idx) => `<option value="${idx}">${getLocalizedField(r, 'type')} — ${formatINR(r.price)}/night (${r.size})</option>`)
    .join('');
  updateBookingSummary();
}

function updateBookingSummary() {
  const hotelId = document.getElementById('bk-hotel').value;
  const roomIdx = Number(document.getElementById('bk-room').value || 0);
  const checkIn = document.getElementById('bk-checkin').value;
  const checkOut = document.getElementById('bk-checkout').value;
  const hotel = StayEasyStore.getHotels().find((h) => h.id === hotelId);
  if (!hotel) return;

  const room = hotel.rooms[roomIdx] || hotel.rooms[0];
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  let nights = Math.round((end - start) / (1000 * 60 * 60 * 24));
  if (isNaN(nights) || nights < 1) nights = 1;

  const avail = checkHotelAvailability(hotelId, checkIn, checkOut);
  const banner = document.getElementById('bk-avail-banner');
  if (avail.available) {
    banner.style.background = '#e6f6ed';
    banner.style.color = '#1c7c47';
    banner.textContent = `✓ ${t('modal_availability_ok')} (${avail.roomsLeft} ${t('rooms_left')})`;
  } else {
    banner.style.background = '#fdecec';
    banner.style.color = '#b42318';
    banner.textContent = `✕ ${t('modal_availability_no')}`;
  }

  const subtotal = room.price * nights;
  const taxes = Math.round(subtotal * 0.12);
  const total = subtotal + taxes;

  pendingBookingCalc = { hotel, room, checkIn, checkOut, nights, subtotal, taxes, total, available: avail.available };

  document.getElementById('bk-price-summary').innerHTML = `
    <div class="price-row"><span>${formatINR(room.price)} × ${nights} ${t('modal_nights')}</span><span>${formatINR(subtotal)}</span></div>
    <div class="price-row"><span>${t('modal_taxes')}</span><span>${formatINR(taxes)}</span></div>
    <div class="price-row total"><span>${t('modal_total')}</span><span>${formatINR(total)}</span></div>
  `;
}

function goToPaymentStep() {
  if (!pendingBookingCalc || !pendingBookingCalc.available) {
    showToast(t('modal_availability_no'));
    return;
  }
  const name = document.getElementById('bk-name').value.trim();
  const email = document.getElementById('bk-email').value.trim();
  const phone = document.getElementById('bk-phone').value.trim();
  if (!name || !email || !phone) {
    showToast('Please fill in your name, email, and phone number.');
    return;
  }
  document.getElementById('bk-pay-total-box').innerHTML = `
    <div class="price-row"><span>${pendingBookingCalc.hotel.name} (${pendingBookingCalc.room.type})</span><span>${pendingBookingCalc.nights} ${t('modal_nights')}</span></div>
    <div class="price-row total"><span>${t('modal_total')}</span><span>${formatINR(pendingBookingCalc.total)}</span></div>
  `;
  document.getElementById('bk-step-1').style.display = 'none';
  document.getElementById('bk-step-2').style.display = 'block';
}

function backToBookingStep() {
  document.getElementById('bk-step-2').style.display = 'none';
  document.getElementById('bk-step-1').style.display = 'block';
}

function selectPayMethod(el) {
  document.querySelectorAll('.pay-method-opt').forEach((o) => o.classList.remove('selected'));
  el.classList.add('selected');
  selectedPayMethod = el.dataset.method;
  const box = document.getElementById('pay-fields-box');
  if (selectedPayMethod === 'UPI') {
    box.innerHTML = `<label>UPI ID (GPay / PhonePe / Paytm)</label><input type="text" id="pay-detail-input" value="guest@okaxis">`;
  } else if (selectedPayMethod === 'Credit Card') {
    box.innerHTML = `<label>Card Number (Demo)</label><input type="text" id="pay-detail-input" value="4532 •••• •••• 8891">`;
  } else if (selectedPayMethod === 'Net Banking') {
    box.innerHTML = `<label>Select Bank</label><select id="pay-detail-input"><option>HDFC Bank</option><option>ICICI Bank</option><option>SBI</option><option>Axis Bank</option></select>`;
  } else {
    box.innerHTML = `<label>Pay at Check-in Desk</label><input type="text" id="pay-detail-input" value="Pay upon arrival at hotel" readonly>`;
  }
}

function confirmAndPay() {
  const bookings = StayEasyStore.getBookings();
  const newBooking = {
    id: 'BK-2026-' + Math.floor(1000 + Math.random() * 9000),
    hotelId: pendingBookingCalc.hotel.id,
    hotelName: pendingBookingCalc.hotel.name,
    roomType: pendingBookingCalc.room.type,
    guestName: document.getElementById('bk-name').value.trim(),
    guestEmail: document.getElementById('bk-email').value.trim(),
    guestPhone: document.getElementById('bk-phone').value.trim(),
    checkIn: pendingBookingCalc.checkIn,
    checkOut: pendingBookingCalc.checkOut,
    nights: pendingBookingCalc.nights,
    guests: Number(document.getElementById('bk-guests').value),
    pricePerNight: pendingBookingCalc.room.price,
    taxes: pendingBookingCalc.taxes,
    totalAmount: pendingBookingCalc.total,
    paymentMethod: selectedPayMethod,
    paymentStatus: selectedPayMethod === 'Pay at Hotel' ? 'Pay at Hotel' : 'Paid',
    status: 'Confirmed',
    createdAt: getTodayISO(0)
  };
  bookings.unshift(newBooking);
  StayEasyStore.saveBookings(bookings);
  closeModal('booking-modal');
  showToast('Booking Confirmed! ID: ' + newBooking.id);
  openReceiptModal(newBooking.id);
  if (typeof window.onStayEasyDataChanged === 'function') window.onStayEasyDataChanged();
}

function openReceiptModal(bookingId) {
  ensureGlobalModals();
  const b = StayEasyStore.getBookings().find((x) => x.id === bookingId);
  if (!b) return;
  document.getElementById('receipt-modal-body').innerHTML = `
    <div style="text-align:center;margin-bottom:16px;">
      <div style="font-size:36px;">✅</div>
      <h4 style="margin:6px 0;color:var(--green);font-size:20px;">Reservation Confirmed</h4>
      <p style="margin:0;color:var(--muted);font-size:13px;">Booking ID: <strong>${b.id}</strong></p>
    </div>
    <div class="price-summary-box">
      <div class="price-row"><span>Guest</span><strong>${b.guestName}</strong></div>
      <div class="price-row"><span>Hotel</span><strong>${b.hotelName}</strong></div>
      <div class="price-row"><span>Room</span><span>${b.roomType}</span></div>
      <div class="price-row"><span>Dates</span><span>${b.checkIn} → ${b.checkOut} (${b.nights} nights)</span></div>
      <div class="price-row"><span>Payment</span><span>${b.paymentMethod} (${b.paymentStatus})</span></div>
      <div class="price-row total"><span>Total Paid</span><span>${formatINR(b.totalAmount)}</span></div>
    </div>
    <div style="display:flex;gap:10px;">
      <button type="button" class="btn btn-outline" style="flex:1;" onclick="window.print()">🖨️ Print</button>
      <a href="customer-dashboard.html" class="btn btn-primary" style="flex:1;">Go to Customer Panel</a>
    </div>
  `;
  document.getElementById('receipt-modal').classList.add('open');
}

// ================= AUTH LOGIC (REGISTER -> LOGIN) =================
let isRegisterMode = false;
let pendingPanelTarget = null;

function openPanelWithAuth(panelType, event) {
  const user = StayEasyStore.getCurrentUser();
  if (panelType === 'admin') {
    if (user && user.role === 'admin' && user.email.toLowerCase() === ADMIN_CREDENTIALS.email) return;
    if (event) event.preventDefault();
    pendingPanelTarget = 'admin';
    openAuthModal(false, false);
  } else if (panelType === 'customer') {
    if (user) return;
    if (event) event.preventDefault();
    pendingPanelTarget = 'customer';
    openAuthModal(false, false);
  }
}

function openAuthModal(startInRegister = false, showBookingFlowNotice = false) {
  ensureGlobalModals();
  if (!showBookingFlowNotice) {
    pendingBookingHotelId = undefined;
  }
  isRegisterMode = Boolean(startInRegister);
  syncAuthModalUI();
  const notice = document.getElementById('auth-flow-notice');
  if (notice) notice.style.display = showBookingFlowNotice ? 'block' : 'none';
  document.getElementById('auth-modal').classList.add('open');
  document.documentElement.classList.add('modal-scroll-lock');
  document.body.classList.add('modal-scroll-lock');
}

function setAuthMode(registerMode) {
  isRegisterMode = Boolean(registerMode);
  syncAuthModalUI();
}

function toggleAuthMode(e) {
  if (e) e.preventDefault();
  isRegisterMode = !isRegisterMode;
  syncAuthModalUI();
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isPwd = input.type === 'password';
  input.type = isPwd ? 'text' : 'password';
  if (btn) btn.textContent = isPwd ? '🙈' : '👁';
}

function syncAuthModalUI() {
  const isAdminFlow = pendingPanelTarget === 'admin';
  if (isAdminFlow) {
    isRegisterMode = false;
  }
  const regFields = document.getElementById('auth-register-fields');
  if (regFields) regFields.style.display = isRegisterMode ? 'grid' : 'none';
  const nameEl = document.getElementById('auth-name');
  const phoneEl = document.getElementById('auth-phone');
  if (nameEl) nameEl.required = isRegisterMode;
  if (phoneEl) phoneEl.required = isRegisterMode;

  const tabLogin = document.getElementById('auth-tab-login');
  const tabReg = document.getElementById('auth-tab-register');
  const segWrap = document.querySelector('#auth-form .auth-segmented');
  if (segWrap) segWrap.classList.toggle('single-tab', isAdminFlow);
  if (tabLogin) tabLogin.classList.toggle('active', !isRegisterMode);
  if (tabReg) {
    tabReg.classList.toggle('active', isRegisterMode);
    tabReg.style.display = isAdminFlow ? 'none' : '';
  }
  const demoBar = document.getElementById('auth-demo-bar');
  if (demoBar) demoBar.style.display = isAdminFlow ? 'none' : 'flex';

  const titleEl = document.getElementById('auth-modal-title');
  const btnEl = document.getElementById('auth-submit-btn');
  if (titleEl) titleEl.textContent = isAdminFlow ? 'Admin Panel Sign In' : (isRegisterMode ? t('auth_title_reg') : t('auth_title_login'));
  if (btnEl) btnEl.textContent = isRegisterMode ? t('auth_btn_reg') : t('auth_btn_login');
}

function fillDemoAuth(role) {
  if (role === 'admin') return;
  isRegisterMode = false;
  syncAuthModalUI();
  document.getElementById('auth-email').value = 'customer@athithi.in';
  document.getElementById('auth-password').value = 'password123';
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim().toLowerCase();
  const password = document.getElementById('auth-password').value;
  const users = StayEasyStore.getUsers();

  if (isRegisterMode) {
    if (pendingPanelTarget === 'admin' || email === ADMIN_CREDENTIALS.email) {
      showToast('Admin registration is disabled. Only the authorized Admin can sign in.');
      isRegisterMode = false;
      syncAuthModalUI();
      return;
    }
    const name = document.getElementById('auth-name').value.trim() || 'Guest User';
    const phone = document.getElementById('auth-phone').value.trim() || '+91 98000 00000';
    if (users.some((u) => u.email.toLowerCase() === email)) {
      showToast('Account already exists! Please sign in below.');
      isRegisterMode = false;
      syncAuthModalUI();
      return;
    }
    const newUser = { id: 'usr-' + Date.now(), name, email, phone, password, role: 'customer' };
    users.push(newUser);
    StayEasyStore.saveUsers(users);

    // Switch to Login form after Registration as required!
    isRegisterMode = false;
    syncAuthModalUI();
    document.getElementById('auth-password').value = '';
    showToast('Registration complete! Now sign in to continue.');
  } else {
    const found = users.find((u) => u.email.toLowerCase() === email && u.password === password);
    if (!found) {
      showToast('Invalid email or password.');
      return;
    }
    if (pendingPanelTarget === 'admin') {
      if (found.role !== 'admin' || found.email.toLowerCase() !== ADMIN_CREDENTIALS.email) {
        showToast('Access denied! Customers cannot log in to Admin Panel.');
        return;
      }
    }

    const targetPanel = pendingPanelTarget;
    StayEasyStore.setCurrentUser(found);
    pendingPanelTarget = null;
    closeModal('auth-modal');
    showToast('Signed in as ' + found.name);

    if (targetPanel === 'admin') {
      window.location.href = window.location.protocol === 'file:' ? 'admin/index.html' : '/admin/';
    } else if (targetPanel === 'customer') {
      window.location.href = 'customer-dashboard.html';
    } else if (pendingBookingHotelId !== undefined) {
      const targetHotel = pendingBookingHotelId;
      pendingBookingHotelId = undefined;
      renderHeader(document.body.dataset.page || 'home');
      applyTranslations();
      openBookingModal(targetHotel);
    } else {
      location.reload();
    }
  }
}

function logoutUser() {
  StayEasyStore.setCurrentUser(null);
  showToast('Logged out successfully.');
  const page = document.body.dataset.page;
  if (page === 'customer' || page === 'admin') {
    window.location.replace(new URL('hotel.html', document.baseURI).href);
    return;
  }
  location.reload();
}

// ================= HERO PROMOTIONAL VIDEO ENGINE =================
let heroCanvasAnimId = null;
let heroCanvasPaused = false;
let promoModalAnimId = null;

function getBannerVideoSlides() {
  return [
    {
      src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85',
      tag: 'GOA · COASTAL LUXURY',
      title: 'Azure Beach Resort',
      caption: 'Sun-Kissed Coastal Resorts & Infinity Pools',
      highlight: 'Private Infinity Pools · Sunset Cabanas · Butler Service',
      price: 'From ₹5,200 / night'
    },
    {
      src: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=85',
      tag: 'JAIPUR · ROYAL HERITAGE',
      title: 'The Royal Heritage Palace',
      caption: 'Royal Heritage Palaces & Courtyard Stays',
      highlight: 'Maharaja Suites · Courtyard Dining · Cultural Evenings',
      price: 'From ₹6,800 / night'
    },
    {
      src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
      tag: 'MUMBAI · SIGNATURE SUITES',
      title: 'Colaba Seafront Suites',
      caption: 'Signature Luxury Suites & 24/7 Room Service',
      highlight: 'Ocean-View Balconies · 24/7 Concierge · Fine Dining',
      price: 'From ₹7,400 / night'
    },
    {
      src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85',
      tag: 'UDAIPUR · LAKESIDE SANCTUARY',
      title: 'Serene Lake Palace',
      caption: 'Lakeside Lounges & Evening Cabanas',
      highlight: 'Private Boat Transfers · Candlelight Decks · Heated Pool',
      price: 'From ₹8,200 / night'
    },
    {
      src: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=85',
      tag: 'MANALI · HIMALAYAN RETREAT',
      title: 'Mountain View Lodge',
      caption: 'Misty Mountain Sanctuaries & Forest Villas',
      highlight: 'Heated Timber Chalets · Valley Views · Bonfire Lounges',
      price: 'From ₹4,600 / night'
    },
    {
      src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
      tag: 'KERALA · WELLNESS & SPA',
      title: 'Malabar Coast Retreat',
      caption: 'Ayurveda & Holistic Wellness Retreats',
      highlight: 'Authentic Ayurveda Spa · Yoga Pavilions · Backwater Views',
      price: 'From ₹4,900 / night'
    }
  ];
}

function initHeroPromoVideo() {
  const canvas = document.getElementById('hero-bg-canvas');
  if (!canvas) return;
  canvas.style.display = 'block';
  startHeroCanvasShowcase(canvas);
}

function drawCoverImage(ctx, img, width, height, scale, panX, alpha) {
  if (!img || !img.complete || img.naturalWidth === 0) return;
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canRatio = width / height;
  let dw, dh;
  if (canRatio > imgRatio) {
    dw = width * scale;
    dh = dw / imgRatio;
  } else {
    dh = height * scale;
    dw = dh * imgRatio;
  }
  const dx = (width - dw) / 2 + panX;
  const dy = (height - dh) / 2;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

function startHeroCanvasShowcase(canvas, isModal = false) {
  const ctx = canvas.getContext('2d');
  const slides = getBannerVideoSlides();
  const imgs = slides.map((s) => {
    const im = new Image();
    im.src = s.src;
    return im;
  });

  // Floating golden bokeh & light-spark particles for rich banner graphics
  const particles = Array.from({ length: 20 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 1.8 + (i % 4) * 1.4,
    speedY: 0.025 + (i % 5) * 0.012,
    speedX: (i % 2 === 0 ? 1 : -1) * (0.008 + (i % 3) * 0.005),
    alpha: 0.18 + (i % 4) * 0.08
  }));

  function syncCanvasSize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const targetW = Math.max(640, parent.clientWidth || 1200);
    const targetH = Math.max(380, parent.clientHeight || 560);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
  }
  syncCanvasSize();

  const startTime = performance.now();
  const slideDuration = 3.4;
  const fadeDuration = 0.75;

  function drawRoundedBox(x, y, bw, bh, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + bw - r, y);
    ctx.quadraticCurveTo(x + bw, y, x + bw, y + r);
    ctx.lineTo(x + bw, y + bh - r);
    ctx.quadraticCurveTo(x + bw, y + bh, x + bw - r, y + bh);
    ctx.lineTo(x + r, y + bh);
    ctx.quadraticCurveTo(x, y + bh, x, y + bh - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawBannerGraphics(elapsed, idx, progress, w, h) {
    const slide = slides[idx];
    const enterT = Math.min(1, progress * 3.8);
    const exitT = Math.min(1, (1 - progress) * 4.5);
    const easeOut = 1 - Math.pow(1 - enterT, 3);
    const masterAlpha = easeOut * exitT;
    const slideShift = (1 - easeOut) * 26;

    // 1. Dynamic diagonal golden lens-flare sweep
    const beamPos = ((elapsed * 0.28) % 1.8) - 0.4;
    const beamGrad = ctx.createLinearGradient(w * beamPos, 0, w * (beamPos + 0.38), h);
    beamGrad.addColorStop(0, 'rgba(243, 210, 138, 0)');
    beamGrad.addColorStop(0.5, 'rgba(243, 210, 138, 0.16)');
    beamGrad.addColorStop(1, 'rgba(243, 210, 138, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(0, 0, w, h);

    // 2. Warm corner sun-flare orb (animated breathing)
    const flareX = w * (0.78 + 0.06 * Math.sin(elapsed * 0.7));
    const flareY = h * (0.22 + 0.05 * Math.cos(elapsed * 0.5));
    const flare = ctx.createRadialGradient(flareX, flareY, 0, flareX, flareY, w * 0.32);
    flare.addColorStop(0, 'rgba(243, 210, 138, 0.22)');
    flare.addColorStop(0.45, 'rgba(226, 123, 80, 0.08)');
    flare.addColorStop(1, 'rgba(243, 210, 138, 0)');
    ctx.fillStyle = flare;
    ctx.fillRect(0, 0, w, h);

    // 3. Floating golden bokeh particles with twinkling pulse
    particles.forEach((p, pi) => {
      const px = ((p.x + elapsed * p.speedX) % 1 + 1) % 1 * w;
      const py = ((p.y - elapsed * p.speedY) % 1 + 1) % 1 * h;
      const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.8 + pi);
      const glow = ctx.createRadialGradient(px, py, 0, px, py, p.r * 4.2);
      glow.addColorStop(0, `rgba(249, 228, 173, ${(p.alpha * 1.2 * pulse).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(243, 210, 138, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, p.r * 4.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // 4. Cinematic flash transition at scene switch
    if (progress < 0.14) {
      const flashAlpha = (1 - progress / 0.14) * 0.24;
      ctx.fillStyle = `rgba(249, 228, 173, ${flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }

    // 5. Soft cinematic vignette
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.18, w * 0.5, h * 0.5, w * 0.82);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(1, 'rgba(6, 18, 14, 0.66)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    // 6. Cinema Letterbox + Animated Soundwave HUD (Promo Modal)
    if (isModal) {
      ctx.fillStyle = 'rgba(7, 18, 14, 0.86)';
      ctx.fillRect(0, 0, w, 38);
      ctx.fillRect(0, h - 38, w, 38);
      ctx.strokeStyle = 'rgba(243, 210, 138, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, 38);
      ctx.lineTo(w, 38);
      ctx.moveTo(0, h - 38);
      ctx.lineTo(w, h - 38);
      ctx.stroke();

      // Animated 7-bar cinema soundwave indicator
      for (let b = 0; b < 7; b++) {
        const bh = 4 + Math.abs(Math.sin(elapsed * 5.2 + b * 0.8)) * 10;
        ctx.fillStyle = b % 2 === 0 ? '#f3d28a' : '#e27b50';
        ctx.fillRect(20 + b * 4, 19 - bh / 2, 2.2, bh);
      }

      ctx.font = '700 10.5px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#f3d28a';
      ctx.fillText('ATHITHI CINEMA REEL  •  5-STAR LUXURY SHOWCASE', 56, 23);
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.fillText('★ 4.9/5 GUEST RATING  •  PAN-INDIA', w - 22, 23);
      ctx.textAlign = 'left';
    }

    // 7. Thumbnail Showreel Strip in Promo Modal (bottom-right)
    if (isModal && w >= 680) {
      const thumbW = 46;
      const thumbH = 30;
      const gap = 6;
      const totalStripW = slides.length * thumbW + (slides.length - 1) * gap;
      const stripX = w - totalStripW - 24;
      const stripY = h - thumbH - 58;
      slides.forEach((s, si) => {
        const tx = stripX + si * (thumbW + gap);
        ctx.save();
        drawRoundedBox(tx, stripY, thumbW, thumbH, 6);
        ctx.clip();
        drawCoverImage(ctx, imgs[si], thumbW, thumbH, 1.05, 0, si === idx ? 1 : 0.45);
        ctx.restore();
        drawRoundedBox(tx, stripY, thumbW, thumbH, 6);
        ctx.lineWidth = si === idx ? 2 : 1;
        ctx.strokeStyle = si === idx ? '#f3d28a' : 'rgba(255, 255, 255, 0.25)';
        ctx.stroke();
      });
    }

    // 8. Segmented Story-Style Progress Bars (Modal only; Hero stays ultra-clean)
    if (isModal) {
      const segCount = slides.length;
      const totalW = w - 48;
      const segGap = 6;
      const segW = (totalW - segGap * (segCount - 1)) / segCount;
      const startX = 24;
      const barY = h - 20;

      for (let i = 0; i < segCount; i++) {
        const sx = startX + i * (segW + segGap);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.fillRect(sx, barY, segW, 3);
        const fillRatio = i < idx ? 1 : i === idx ? progress : 0;
        if (fillRatio > 0) {
          const pGrad = ctx.createLinearGradient(sx, 0, sx + segW, 0);
          pGrad.addColorStop(0, '#f3d28a');
          pGrad.addColorStop(1, '#e27b50');
          ctx.fillStyle = pGrad;
          ctx.fillRect(sx, barY, segW * fillRatio, 3);
        }
      }
    }
  }

  function draw(now) {
    const paused = !isModal && heroCanvasPaused;
    if (!paused) {
      syncCanvasSize();
      const w = canvas.width;
      const h = canvas.height;

      const elapsed = Math.max(0, (now - startTime) / 1000);
      const idx = ((Math.floor(elapsed / slideDuration) % imgs.length) + imgs.length) % imgs.length;
      const nextIdx = (idx + 1) % imgs.length;
      const timeInSlide = elapsed % slideDuration;
      const progress = timeInSlide / slideDuration;
      const eased = 0.5 - Math.cos(progress * Math.PI) / 2;

      ctx.fillStyle = '#0e1d18';
      ctx.fillRect(0, 0, w, h);

      // Alternating zoom-in / zoom-out + smooth pan for dynamic camera motion
      const zoomIn = idx % 2 === 0;
      const scale = zoomIn ? 1.03 + eased * 0.14 : 1.17 - eased * 0.12;
      const panX = (idx % 2 === 0 ? -1 : 1) * eased * 42;
      drawCoverImage(ctx, imgs[idx], w, h, scale, panX, 1);

      if (timeInSlide > slideDuration - fadeDuration) {
        const fadeAlpha = (timeInSlide - (slideDuration - fadeDuration)) / fadeDuration;
        const nextZoomIn = nextIdx % 2 === 0;
        const nextScale = nextZoomIn ? 1.03 : 1.17;
        drawCoverImage(ctx, imgs[nextIdx], w, h, nextScale, 0, fadeAlpha);
      }

      drawBannerGraphics(elapsed, idx, progress, w, h);

      if (isModal) {
        const cap = document.getElementById('promo-slide-caption');
        if (cap) cap.textContent = `${slides[idx].title} • ${slides[idx].caption} (${slides[idx].price})`;
      }
    }

    const id = requestAnimationFrame(draw);
    if (isModal) {
      promoModalAnimId = id;
    } else {
      heroCanvasAnimId = id;
    }
  }

  if (isModal) {
    if (promoModalAnimId) cancelAnimationFrame(promoModalAnimId);
    promoModalAnimId = requestAnimationFrame(draw);
  } else {
    if (heroCanvasAnimId) cancelAnimationFrame(heroCanvasAnimId);
    heroCanvasAnimId = requestAnimationFrame(draw);
  }
}

function toggleHeroVideo() {
  const btn = document.getElementById('toggle-hero-video-btn');
  if (!btn) return;
  heroCanvasPaused = !heroCanvasPaused;
  btn.innerHTML = heroCanvasPaused
    ? `▶ <span data-i18n="hero_video_play">${t('hero_video_play')}</span>`
    : `⏸ <span data-i18n="hero_video_pause">${t('hero_video_pause')}</span>`;
}

function openPromoModal() {
  ensureGlobalModals();
  initScrollLockGuards();
  const modal = document.getElementById('promo-modal');
  modal.classList.add('open');
  lockBackgroundScroll(true);
  const canvas = document.getElementById('promo-modal-canvas');
  if (canvas) startHeroCanvasShowcase(canvas, true);
}

function closePromoModal() {
  if (promoModalAnimId) {
    cancelAnimationFrame(promoModalAnimId);
    promoModalAnimId = null;
  }
  closeModal('promo-modal');
}

function setReviewRating(val) {
  const input = document.getElementById('rev-rating');
  if (input) input.value = String(val);
  document.querySelectorAll('#rev-star-picker .rev-star-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.val) === Number(val));
  });
}

// ================= REVIEWS =================
function openReviewModal() {
  ensureGlobalModals();
  initScrollLockGuards();
  const select = document.getElementById('rev-hotel');
  select.innerHTML = StayEasyStore.getHotels()
    .map((h) => `<option value="${h.id}">${getLocalizedField(h, 'name')}</option>`)
    .join('');
  const user = StayEasyStore.getCurrentUser();
  if (user) document.getElementById('rev-name').value = user.name;
  setReviewRating(5);
  document.getElementById('review-modal').classList.add('open');
  lockBackgroundScroll(true);
}

function submitReview(e) {
  e.preventDefault();
  const hotelId = document.getElementById('rev-hotel').value;
  const hotel = StayEasyStore.getHotels().find((h) => h.id === hotelId);
  const reviews = StayEasyStore.getReviews();
  reviews.unshift({
    id: 'rev-' + Date.now(),
    guestName: document.getElementById('rev-name').value.trim(),
    hotelId,
    hotelName: hotel ? hotel.name : 'Athithi Hotel',
    rating: Number(document.getElementById('rev-rating').value),
    date: getTodayISO(0),
    comment: document.getElementById('rev-comment').value.trim()
  });
  StayEasyStore.saveReviews(reviews);
  closeModal('review-modal');
  showToast('Thank you! Your review has been published.');
  if (typeof window.onStayEasyDataChanged === 'function') window.onStayEasyDataChanged();
}

// ================= SHARED SECTION RENDERERS =================
function renderHotelCardHTML(hotel) {
  const wishlist = StayEasyStore.getWishlist();
  const isSaved = wishlist.includes(hotel.id);
  const avail = checkHotelAvailability(hotel.id, getTodayISO(1), getTodayISO(2));

  return `
    <article class="hotel-card">
      <div class="hotel-media">
        <img src="${hotel.image}" alt="${hotel.name}" loading="lazy">
        <span class="hotel-badge">${getLocalizedField(hotel, 'badge')}</span>
        <button type="button" class="wishlist-btn ${isSaved ? 'saved' : ''}" aria-label="Save hotel" onclick="handleToggleWishlist('${hotel.id}', this)">
          ${isSaved ? '♥' : '♡'}
        </button>
      </div>
      <div class="hotel-info">
        <div class="hotel-meta-top">
          <p class="location">📍 ${getLocalizedField(hotel, 'location')}</p>
          <span class="avail-pill ${avail.available ? 'ok' : 'no'}">
            ${avail.available ? `${avail.roomsLeft} ${t('rooms_left')}` : t('sold_out_badge')}
          </span>
        </div>
        <div class="hotel-title">
          <h3>${getLocalizedField(hotel, 'name')}</h3>
          <span class="rating-badge">★ ${hotel.rating}</span>
        </div>
        <p class="description">${getLocalizedField(hotel, 'description')}</p>
        <div class="amenity-chips">
          ${hotel.amenities.slice(0, 4).map((a) => `<span class="amenity-chip">${a}</span>`).join('')}
        </div>
        <div class="hotel-bottom">
          <div class="price-box">
            <span class="orig-price">${formatINR(hotel.originalPrice || hotel.price + 1000)}</span>
            <strong>${formatINR(hotel.price)}</strong>
            <span class="per">${t('per_night')}</span>
          </div>
          <button type="button" class="btn btn-accent btn-sm" onclick="openBookingModal('${hotel.id}')">${t('view_stay')}</button>
        </div>
      </div>
    </article>
  `;
}

function handleToggleWishlist(hotelId, btn) {
  const list = StayEasyStore.toggleWishlist(hotelId);
  const saved = list.includes(hotelId);
  btn.classList.toggle('saved', saved);
  btn.textContent = saved ? '♥' : '♡';
  updateWishlistBadge();
  showToast(saved ? 'Saved to your Wishlist!' : 'Removed from Wishlist.');
  if (typeof window.onStayEasyDataChanged === 'function') window.onStayEasyDataChanged();
}

function renderPopularCards(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = POPULAR_CARDS.map(
    (c) => `
    <article class="pop-card" onclick="window.location.href='hotels.html?category=${encodeURIComponent(c.filterCategory)}'">
      <img src="${c.image}" alt="${c.title}" loading="lazy">
      <div class="pop-card-overlay"></div>
      <div class="pop-card-body">
        <span class="pop-tag">${getLocalizedField(c, 'tag')}</span>
        <h3>${getLocalizedField(c, 'title')}</h3>
        <p>${getLocalizedField(c, 'subtitle')}</p>
        <div class="pop-card-foot">
          <span>${getLocalizedField(c, 'staysCount')}</span>
          <span>${t('cards_explore')} →</span>
        </div>
      </div>
    </article>
  `
  ).join('');
}

function renderServicesGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = HOTEL_SERVICES.map(
    (s) => `
    <article class="service-card" style="cursor:pointer;" onclick="window.location.href='services.html?service=${s.id}'">
      <div class="service-icon">${getServiceIcon(s.icon)}</div>
      <h3>${getLocalizedField(s, 'title')}</h3>
      <p>${getLocalizedField(s, 'short')}</p>
      <div class="service-foot">
        <span>🕒 ${getLocalizedField(s, 'hours')}</span>
        <span class="service-tag ${s.included ? '' : 'req'}">${s.included ? t('services_included') : t('services_ondemand')}</span>
      </div>
    </article>
  `
  ).join('');
}

function renderReviewsGrid(containerId, limit = 4) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const reviews = StayEasyStore.getReviews().slice(0, limit);
  el.innerHTML = reviews
    .map(
      (r) => `
    <article class="review-card">
      <div class="review-head">
        <div class="review-author">
          <div class="avatar-circle">${r.guestName.charAt(0)}</div>
          <div>
            <strong>${r.guestName}</strong>
            <span>${r.hotelName} • ${r.date}</span>
          </div>
        </div>
        <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      </div>
      <p>"${getLocalizedField(r, 'comment')}"</p>
    </article>
  `
    )
    .join('');
}

// ================= LANGUAGE SWITCHER =================
function switchLanguage(lang) {
  StayEasyStore.setLang(lang);
  renderHeader(document.body.dataset.page || 'home');
  renderFooter();
  applyTranslations();
  if (typeof window.onStayEasyLanguageChange === 'function') {
    window.onStayEasyLanguageChange(lang);
  }
}

function initScrollAnimations() {
  const targets = document.querySelectorAll(
    '.section-heading, .pop-card, .hotel-card, .service-card, .review-card, .about-gallery, .about-content, .cta-banner, .stat-box, .contact-info-card, .filter-bar, .service-detail-banner, .kpi-card, .search-form'
  );
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.classList.add('reveal-up');
    el.style.transitionDelay = `${Math.min((idx % 4) * 65, 195)}ms`;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('in-view');
    }
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function initLuxuryCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = document.querySelectorAll('.hotel-card, .pop-card');
  cards.forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

function initStatCounters() {
  const stats = document.querySelectorAll('.stat-box strong, .about-metrics strong');
  if (!stats.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d,.]+)(.*)$/);
      if (!match) return;
      const target = parseFloat(match[1].replace(/,/g, ''));
      const suffix = match[2] || '';
      const isDecimal = match[1].includes('.');
      const duration = 1100;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent = (isDecimal ? val.toFixed(1) : Math.round(val).toLocaleString()) + suffix;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.35 });
  stats.forEach((el) => observer.observe(el));
}

function renderAdminReportGraphs(containerId) {
  const container = document.getElementById(containerId);
  if (!container || typeof StayEasyStore === 'undefined') return;

  const bookings = StayEasyStore.getBookings();
  const hotels = StayEasyStore.getHotels();

  // 1. Booking Status Breakdown
  const statusMap = {
    Confirmed: { count: 0, color: '#245c46' },
    'Checked-In': { count: 0, color: '#d49b38' },
    Pending: { count: 0, color: '#e27b50' },
    Cancelled: { count: 0, color: '#9aa7a1' }
  };
  bookings.forEach((b) => {
    const key = statusMap[b.status] ? b.status : 'Confirmed';
    statusMap[key].count += 1;
  });
  const totalBookings = Math.max(1, bookings.length);
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;
  const donutSegments = Object.entries(statusMap).map(([label, info]) => {
    const pct = info.count / totalBookings;
    const dash = pct * circumference;
    const seg = `<circle cx="70" cy="70" r="${radius}" fill="none" stroke="${info.color}" stroke-width="18" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 70 70)"/>`;
    offset += dash;
    return { label, ...info, pct: Math.round(pct * 100), seg };
  });

  // 2. Monthly Revenue Trend (last 6 months combining baseline + live bookings)
  const monthNames = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyData = monthNames.map((m, idx) => ({
    label: m,
    revenue: 42000 + idx * 14500 + (idx % 2 === 0 ? 8000 : 0),
    count: 4 + idx * 2
  }));
  bookings.forEach((b) => {
    if (b.status === 'Cancelled') return;
    const d = new Date(b.checkIn || Date.now());
    const mIdx = isNaN(d.getTime()) ? 5 : d.getMonth() % 6;
    monthlyData[mIdx].revenue += Number(b.totalAmount || 0);
    monthlyData[mIdx].count += 1;
  });
  const maxRev = Math.max(...monthlyData.map((d) => d.revenue), 1);

  // 3. Top Hotels by Revenue
  const hotelRevMap = {};
  bookings.forEach((b) => {
    if (b.status === 'Cancelled') return;
    const name = b.hotelName || 'Athithi Resort';
    hotelRevMap[name] = (hotelRevMap[name] || 0) + Number(b.totalAmount || 0);
  });
  let topHotels = Object.entries(hotelRevMap)
    .map(([name, rev]) => ({ name, rev }));
  if (topHotels.length < 6) {
    hotels.slice(0, 8).forEach((h) => {
      const hName = typeof getLocalizedField === 'function' ? getLocalizedField(h, 'name') : h.name;
      if (!topHotels.some((t) => t.name === hName)) {
        topHotels.push({ name: hName, rev: Number(h.price || 5500) * 3 });
      }
    });
  }
  topHotels = topHotels.sort((a, b) => b.rev - a.rev).slice(0, 6);
  const maxHotelRev = Math.max(...topHotels.map((h) => h.rev), 1);

  const peakMonth = monthlyData.reduce((best, cur) => (cur.revenue > best.revenue ? cur : best), monthlyData[0]);
  const avgMonthly = Math.round(monthlyData.reduce((s, d) => s + d.revenue, 0) / monthlyData.length);

  container.innerHTML = `
    <div class="admin-reports-grid">
      <div class="report-card">
        <div class="report-card-head">
          <div>
            <span class="report-eyebrow">Revenue Analytics</span>
            <h3>Monthly Revenue Trend</h3>
          </div>
          <span class="report-badge">Last 6 Months</span>
        </div>
        <div class="report-bars-wrap">
          <div class="report-bars">
            ${monthlyData
              .map((d) => {
                const hPct = Math.max(12, Math.round((d.revenue / maxRev) * 100));
                return `
                  <div class="report-bar-col" title="${d.label}: ${formatINR(d.revenue)} (${d.count} bookings)">
                    <span class="report-bar-val">${formatINR(d.revenue)}</span>
                    <div class="report-bar-track">
                      <div class="report-bar-fill" style="height:${hPct}%"></div>
                    </div>
                    <span class="report-bar-lbl">${d.label}</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
        <div class="report-foot">
          <span>Peak: <strong>${peakMonth.label} (${formatINR(peakMonth.revenue)})</strong></span>
          <span>Avg / Mo: <strong>${formatINR(avgMonthly)}</strong></span>
        </div>
      </div>

      <div class="report-card">
        <div class="report-card-head">
          <div>
            <span class="report-eyebrow">Reservation Mix</span>
            <h3>Booking Status</h3>
          </div>
          <span class="report-badge">${bookings.length} Total</span>
        </div>
        <div class="donut-wrap">
          <svg class="donut-svg" viewBox="0 0 140 140" aria-label="Booking Status Donut Chart">
            <circle cx="70" cy="70" r="${radius}" fill="none" stroke="rgba(27, 46, 40, 0.08)" stroke-width="18"/>
            ${donutSegments.map((s) => s.seg).join('')}
            <text x="70" y="67" text-anchor="middle" class="donut-total">${bookings.length}</text>
            <text x="70" y="84" text-anchor="middle" class="donut-sub">Bookings</text>
          </svg>
          <div class="donut-legend">
            ${donutSegments
              .map(
                (s) => `
              <div class="donut-legend-row">
                <span class="donut-dot" style="background:${s.color}"></span>
                <span class="donut-lbl">${s.label}</span>
                <strong>${s.count} (${s.pct}%)</strong>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
        <div class="report-foot">
          <span>Active Rate: <strong>${Math.round(((statusMap.Confirmed.count + statusMap['Checked-In'].count) / totalBookings) * 100)}%</strong></span>
          <span>Cancelled: <strong>${statusMap.Cancelled.count}</strong></span>
        </div>
      </div>

      <div class="report-card report-card-wide">
        <div class="report-card-head">
          <div>
            <span class="report-eyebrow">Property Performance</span>
            <h3>Top Hotels by Revenue</h3>
          </div>
          <span class="report-badge">Live Breakdown</span>
        </div>
        <div class="hbar-list">
          ${topHotels
            .map((h, i) => {
              const wPct = Math.max(10, Math.round((h.rev / maxHotelRev) * 100));
              return `
                <div class="hbar-row">
                  <div class="hbar-meta">
                    <span class="hbar-title"><em class="hbar-rank">#${i + 1}</em> ${h.name}</span>
                    <strong>${formatINR(h.rev)}</strong>
                  </div>
                  <div class="hbar-track">
                    <div class="hbar-fill" style="width:${wPct}%"></div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </div>
  `;
}

function renderAdminNotifications() {
  const badge = document.getElementById('admin-notif-badge');
  const list = document.getElementById('admin-notif-list');
  if (!badge || !list || typeof StayEasyStore === 'undefined') return;

  const msgs = StayEasyStore.getContactMessages();
  const unreadCount = msgs.filter((m) => !m.read).length;

  badge.textContent = unreadCount;
  badge.style.display = unreadCount > 0 ? 'inline-grid' : 'none';

  if (!msgs.length) {
    list.innerHTML = `<div class="notif-empty">No user enquiries yet.</div>`;
    return;
  }

  list.innerHTML = msgs
    .map((m) => {
      const timeStr = m.date
        ? new Date(m.date).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
        : 'Just now';
      return `
        <div class="notif-item${m.read ? '' : ' is-unread'}" onclick="markAdminEnquiryRead('${m.id || ''}')">
          <div class="notif-item-head">
            <strong>${m.name || 'Guest'}</strong>
            <span>${timeStr}</span>
          </div>
          <div class="notif-subject">${m.subject || 'Website Enquiry'}</div>
          <p class="notif-msg">${m.message || ''}</p>
          <div class="notif-contact">${m.email || ''}</div>
        </div>
      `;
    })
    .join('');
}

function toggleAdminNotifDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById('admin-notif-dropdown');
  if (!dd) return;
  const willOpen = !dd.classList.contains('open');
  dd.classList.toggle('open', willOpen);
  if (willOpen) renderAdminNotifications();
}

function markAdminEnquiryRead(id) {
  if (id && typeof StayEasyStore.markEnquiryRead === 'function') {
    StayEasyStore.markEnquiryRead(id);
  }
  renderAdminNotifications();
}

function markAllAdminEnquiriesRead() {
  if (typeof StayEasyStore.markAllEnquiriesRead === 'function') {
    StayEasyStore.markAllEnquiriesRead();
  }
  renderAdminNotifications();
}

function filterAdminHotelsTable(query) {
  const q = (query || '').trim().toLowerCase();
  const rows = document.querySelectorAll('#admin-hotels-table tbody tr');
  rows.forEach((tr) => {
    const hay = tr.dataset.search || '';
    tr.style.display = !q || hay.includes(q) ? '' : 'none';
  });
}

function updateAdminHotelPreview() {
  const name = (document.getElementById('new-h-name')?.value || '').trim() || 'Konkan Cliff Resort';
  const loc = (document.getElementById('new-h-loc')?.value || '').trim() || 'Ratnagiri, India';
  const cat = document.getElementById('new-h-cat')?.value || 'Beach Resort';
  const price = Number(document.getElementById('new-h-price')?.value || 4800);
  const rooms = Number(document.getElementById('new-h-rooms')?.value || 10);
  const img = (document.getElementById('new-h-img')?.value || '').trim() || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85';

  const prevImg = document.getElementById('prev-h-img');
  const prevName = document.getElementById('prev-h-name');
  const prevLoc = document.getElementById('prev-h-loc');
  const prevCat = document.getElementById('prev-h-cat');
  const prevPrice = document.getElementById('prev-h-price');
  const prevRooms = document.getElementById('prev-h-rooms');

  if (prevImg) prevImg.src = img;
  if (prevName) prevName.textContent = name;
  if (prevLoc) prevLoc.textContent = loc;
  if (prevCat) prevCat.textContent = cat;
  if (prevPrice) prevPrice.textContent = formatINR(price);
  if (prevRooms) prevRooms.textContent = `${rooms} Rooms`;
}

function renderAdminStaffView(containerId) {
  const box = document.getElementById(containerId);
  if (!box || typeof StayEasyStore === 'undefined') return;

  const staff = StayEasyStore.getStaff();
  const presentCount = staff.filter((s) => s.status === 'Present').length;
  const absentCount = staff.length - presentCount;
  const presentPct = staff.length ? Math.round((presentCount / staff.length) * 100) : 0;

  // Group staff by hotel
  const hotelMap = {};
  staff.forEach((s) => {
    if (!hotelMap[s.hotelName]) {
      hotelMap[s.hotelName] = { hotelName: s.hotelName, total: 0, present: 0, absent: 0 };
    }
    hotelMap[s.hotelName].total += 1;
    if (s.status === 'Present') hotelMap[s.hotelName].present += 1;
    else hotelMap[s.hotelName].absent += 1;
  });
  const hotelStats = Object.values(hotelMap);
  const hotelOptions = hotelStats.map((h) => `<option value="${h.hotelName}">${h.hotelName} (${h.total})</option>`).join('');

  box.innerHTML = `
    <div class="staff-summary-grid">
      <div class="staff-sum-card">
        <div class="staff-sum-top"><span>Total Scheduled Staff</span><i>👥</i></div>
        <strong>${staff.length}</strong>
        <small>450+ chain-wide workforce</small>
      </div>
      <div class="staff-sum-card is-present">
        <div class="staff-sum-top"><span>Live Present Today</span><i>✅</i></div>
        <strong>${presentCount}</strong>
        <small>${presentPct}% attendance active</small>
      </div>
      <div class="staff-sum-card is-absent">
        <div class="staff-sum-top"><span>Absent / On Leave</span><i>⏳</i></div>
        <strong>${absentCount}</strong>
        <small>Live shift coverage tracked</small>
      </div>
      <div class="staff-sum-card">
        <div class="staff-sum-top"><span>Hotels Covered</span><i>🏨</i></div>
        <strong>${hotelStats.length}</strong>
        <small>Click a hotel below to filter</small>
      </div>
    </div>

    <div class="panel-card" style="margin-bottom:20px;">
      <div class="admin-table-head">
        <div>
          <span class="report-eyebrow">Hotel-Wise Attendance</span>
          <h3>Staff Count by Hotel (Live Present / Absent)</h3>
        </div>
        <button type="button" class="btn btn-outline btn-sm" style="border-radius:999px;" onclick="selectStaffHotelFilter('')">Show All Hotels</button>
      </div>
      <div class="staff-hotel-grid">
        ${hotelStats
          .map((h) => {
            const pct = h.total ? Math.round((h.present / h.total) * 100) : 0;
            return `
          <button type="button" class="staff-hotel-card" onclick="selectStaffHotelFilter('${h.hotelName.replace(/'/g, "\\'")}')">
            <div class="staff-hotel-top">
              <strong>${h.hotelName}</strong>
              <span class="admin-room-pill">${h.total} Staff</span>
            </div>
            <div class="staff-hotel-counts">
              <span class="staff-pill-present">● ${h.present} Present</span>
              <span class="staff-pill-absent">● ${h.absent} Absent</span>
            </div>
            <div class="staff-hotel-bar"><span style="width:${pct}%"></span></div>
          </button>`;
          })
          .join('')}
      </div>
    </div>

    <div class="panel-card table-responsive">
      <div class="admin-table-head">
        <div>
          <span class="report-eyebrow">Live Duty Roster</span>
          <h3>All Staff Schedule</h3>
        </div>
        <div class="admin-table-tools">
          <select id="staff-flt-hotel" class="admin-search-input" style="min-width:170px;" onchange="filterAdminStaffTable()">
            <option value="">All Hotels</option>
            ${hotelOptions}
          </select>
          <select id="staff-flt-status" class="admin-search-input" style="min-width:120px;" onchange="filterAdminStaffTable()">
            <option value="">All Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
          <input type="search" id="staff-flt-query" class="admin-search-input" placeholder="Search staff or role..." oninput="filterAdminStaffTable()">
        </div>
      </div>
      <table class="data-table" id="admin-staff-table">
        <thead>
          <tr>
            <th>Staff ID</th>
            <th>Employee &amp; Role</th>
            <th>Assigned Hotel</th>
            <th>Department</th>
            <th>Shift Schedule</th>
            <th>Live Attendance</th>
          </tr>
        </thead>
        <tbody>
          ${staff
            .map((s) => {
              const initials = s.name.replace(/^Chef\s+|^Dr\.\s+/i, '').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
              return `
            <tr data-hotel="${s.hotelName}" data-status="${s.status}" data-search="${(s.id + ' ' + s.name + ' ' + s.role + ' ' + s.department + ' ' + s.hotelName + ' ' + s.shift).toLowerCase()}">
              <td><button type="button" class="admin-id-pill staff-id-btn" onclick="openStaffInfoModal('${s.id}')" title="View Staff Information">${s.id}</button></td>
              <td>
                <div class="admin-avatar-cell">
                  <span class="admin-avatar-pill">${initials}</span>
                  <div><strong>${s.name}</strong><br><span style="font-size:12px;color:var(--muted);">${s.role} • ${s.phone}</span></div>
                </div>
              </td>
              <td><strong>${s.hotelName}</strong></td>
              <td><span class="admin-cat-pill">${s.department}</span></td>
              <td><span class="staff-shift-pill">${s.shift}</span></td>
              <td>
                <select onchange="updateStaffAttendance('${s.id}', this.value)" class="staff-status-select ${s.status === 'Present' ? 'is-present' : 'is-absent'}">
                  <option value="Present" ${s.status === 'Present' ? 'selected' : ''}>● Present</option>
                  <option value="Absent" ${s.status === 'Absent' ? 'selected' : ''}>● Absent</option>
                </select>
              </td>
            </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function selectStaffHotelFilter(hotelName) {
  const sel = document.getElementById('staff-flt-hotel');
  if (sel) sel.value = hotelName;
  filterAdminStaffTable();
}

function filterAdminStaffTable() {
  const hVal = document.getElementById('staff-flt-hotel')?.value || '';
  const stVal = document.getElementById('staff-flt-status')?.value || '';
  const qVal = (document.getElementById('staff-flt-query')?.value || '').trim().toLowerCase();

  document.querySelectorAll('#admin-staff-table tbody tr').forEach((tr) => {
    const okHotel = !hVal || tr.dataset.hotel === hVal;
    const okStatus = !stVal || tr.dataset.status === stVal;
    const okQuery = !qVal || (tr.dataset.search || '').includes(qVal);
    tr.style.display = okHotel && okStatus && okQuery ? '' : 'none';
  });
}

function updateStaffAttendance(id, status) {
  const updated = StayEasyStore.getStaff().map((s) => {
    if (s.id !== id) return s;
    const todayHours = status === 'Present' ? (Number(s.todayHours) > 0 ? s.todayHours : 8) : 0;
    const checkInTime = status === 'Present' ? (s.checkInTime && s.checkInTime !== '—' ? s.checkInTime : new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase()) : '—';
    return { ...s, status, todayHours, checkInTime };
  });
  StayEasyStore.saveStaff(updated);
  showToast(`Staff ${id} marked ${status}`);
  renderAdminStaffView('admin-tab-content');
  if (typeof renderAdminKPIs === 'function') renderAdminKPIs();
}

function renderAdminStaffTimeView(containerId) {
  const box = document.getElementById(containerId);
  if (!box || typeof StayEasyStore === 'undefined') return;

  const staff = StayEasyStore.getStaff();
  const checkedIn = staff.filter((s) => s.status === 'Present').length;
  const notCheckedIn = staff.length - checkedIn;
  const hotels = [...new Set(staff.map((s) => s.hotelName))];

  box.innerHTML = `
    <div class="staff-summary-grid">
      <div class="staff-sum-card is-present">
        <div class="staff-sum-top"><span>Checked In Today</span><i>🕒</i></div>
        <strong>${checkedIn}</strong>
        <small>Active on duty now</small>
      </div>
      <div class="staff-sum-card is-absent">
        <div class="staff-sum-top"><span>Not Checked In</span><i>⏳</i></div>
        <strong>${notCheckedIn}</strong>
        <small>Absent / on leave</small>
      </div>
      <div class="staff-sum-card">
        <div class="staff-sum-top"><span>Total Shift Roster</span><i>📋</i></div>
        <strong>${staff.length}</strong>
        <small>Across ${hotels.length} properties</small>
      </div>
      <div class="staff-sum-card">
        <div class="staff-sum-top"><span>Shift Coverage</span><i>📈</i></div>
        <strong>${staff.length ? Math.round((checkedIn / staff.length) * 100) : 0}%</strong>
        <small>Morning, Afternoon &amp; Night</small>
      </div>
    </div>

    <div class="panel-card table-responsive">
      <div class="admin-table-head">
        <div>
          <span class="report-eyebrow">Live Job Attendance Log</span>
          <h3>Staff Check-In Time (Job Join Time)</h3>
        </div>
        <div class="admin-table-tools">
          <select id="time-flt-hotel" class="admin-search-input" style="min-width:170px;" onchange="filterStaffTimeTable()">
            <option value="">All Hotels</option>
            ${hotels.map((h) => `<option value="${h}">${h}</option>`).join('')}
          </select>
          <input type="search" id="time-flt-query" class="admin-search-input" placeholder="Search employee or time..." oninput="filterStaffTimeTable()">
        </div>
      </div>
      <table class="data-table" id="admin-staff-time-table">
        <thead>
          <tr>
            <th>Staff ID</th>
            <th>Employee &amp; Role</th>
            <th>Hotel</th>
            <th>Assigned Shift</th>
            <th>Job Join Time</th>
            <th>Status &amp; Quick Action</th>
          </tr>
        </thead>
        <tbody>
          ${staff
            .map((s) => {
              const initials = s.name.replace(/^Chef\s+|^Dr\.\s+/i, '').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
              return `
            <tr data-hotel="${s.hotelName}" data-search="${(s.id + ' ' + s.name + ' ' + s.role + ' ' + s.hotelName + ' ' + s.checkInTime).toLowerCase()}">
              <td><button type="button" class="admin-id-pill staff-id-btn" onclick="openStaffInfoModal('${s.id}')" title="View Staff Information">${s.id}</button></td>
              <td>
                <div class="admin-avatar-cell">
                  <span class="admin-avatar-pill">${initials}</span>
                  <div><strong>${s.name}</strong><br><span style="font-size:12px;color:var(--muted);">${s.role}</span></div>
                </div>
              </td>
              <td><strong>${s.hotelName}</strong></td>
              <td><span class="staff-shift-pill">${s.shift}</span></td>
              <td>
                <input type="text" class="staff-time-input" value="${s.checkInTime || '—'}" onchange="updateStaffCheckInTime('${s.id}', this.value)">
              </td>
              <td>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span class="${s.status === 'Present' ? 'staff-pill-present' : 'staff-pill-absent'}">● ${s.status}</span>
                  <button type="button" class="btn btn-outline btn-sm" style="border-radius:999px;" onclick="clockInStaffNow('${s.id}')">🕒 Clock In Now</button>
                </div>
              </td>
            </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

function filterStaffTimeTable() {
  const hVal = document.getElementById('time-flt-hotel')?.value || '';
  const qVal = (document.getElementById('time-flt-query')?.value || '').trim().toLowerCase();
  document.querySelectorAll('#admin-staff-time-table tbody tr').forEach((tr) => {
    const okH = !hVal || tr.dataset.hotel === hVal;
    const okQ = !qVal || (tr.dataset.search || '').includes(qVal);
    tr.style.display = okH && okQ ? '' : 'none';
  });
}

function updateStaffCheckInTime(id, timeVal) {
  const clean = (timeVal || '').trim() || '—';
  const status = clean === '—' ? 'Absent' : 'Present';
  const updated = StayEasyStore.getStaff().map((s) =>
    s.id === id ? { ...s, checkInTime: clean, status, todayHours: status === 'Present' ? (s.todayHours || 8) : 0 } : s
  );
  StayEasyStore.saveStaff(updated);
  showToast(`Updated ${id} join time to ${clean}`);
  renderAdminStaffTimeView('admin-tab-content');
  if (typeof renderAdminKPIs === 'function') renderAdminKPIs();
}

function clockInStaffNow(id) {
  const nowStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }).toUpperCase();
  updateStaffCheckInTime(id, nowStr);
}

function renderAdminSalarySheetView(containerId) {
  const box = document.getElementById(containerId);
  if (!box || typeof StayEasyStore === 'undefined') return;

  const staff = StayEasyStore.getStaff();
  const totalDailyHours = staff.reduce((sum, s) => sum + Number(s.todayHours || 0), 0);
  const totalMonthlyHours = staff.reduce((sum, s) => sum + Number(s.monthlyHours || 0), 0);
  const totalGrossPayroll = staff.reduce((sum, s) => sum + Number(s.monthlyHours || 0) * Number(s.hourlyRate || 0), 0);
  const hotels = [...new Set(staff.map((s) => s.hotelName))];

  box.innerHTML = `
    <div class="staff-summary-grid">
      <div class="staff-sum-card">
        <div class="staff-sum-top"><span>Total Employees</span><i>👥</i></div>
        <strong>${staff.length}</strong>
        <small>Active payroll sheet</small>
      </div>
      <div class="staff-sum-card is-present">
        <div class="staff-sum-top"><span>Today's Total Hours</span><i>⏱️</i></div>
        <strong>${totalDailyHours}h</strong>
        <small>Logged across shifts</small>
      </div>
      <div class="staff-sum-card">
        <div class="staff-sum-top"><span>Monthly Total Hours</span><i>📅</i></div>
        <strong>${totalMonthlyHours}h</strong>
        <small>Basis for salary payout</small>
      </div>
      <div class="staff-sum-card is-present">
        <div class="staff-sum-top"><span>Total Monthly Salary</span><i>💵</i></div>
        <strong>${formatINR(totalGrossPayroll)}</strong>
        <small>Monthly Hours × Hourly Rate</small>
      </div>
    </div>

    <div class="panel-card table-responsive">
      <div class="admin-table-head">
        <div>
          <span class="report-eyebrow">Monthly Payroll Register</span>
          <h3>Employee Salary Sheet</h3>
        </div>
        <div class="admin-table-tools">
          <select id="sal-flt-hotel" class="admin-search-input" style="min-width:170px;" onchange="filterSalarySheetTable()">
            <option value="">All Hotels</option>
            ${hotels.map((h) => `<option value="${h}">${h}</option>`).join('')}
          </select>
          <input type="search" id="sal-flt-query" class="admin-search-input" placeholder="Search employee..." oninput="filterSalarySheetTable()">
          <button type="button" class="btn btn-primary btn-sm" style="border-radius:999px;" onclick="window.print()">🖨️ Print Sheet</button>
        </div>
      </div>
      <table class="data-table" id="admin-salary-table">
        <thead>
          <tr>
            <th>Staff ID</th>
            <th>Employee &amp; Role</th>
            <th>Hotel</th>
            <th>Rate (₹/hr)</th>
            <th>Daily Hours</th>
            <th>Monthly Hours</th>
            <th>Gross Salary</th>
          </tr>
        </thead>
        <tbody>
          ${staff
            .map((s) => {
              const salary = Math.round(Number(s.monthlyHours || 0) * Number(s.hourlyRate || 0));
              const initials = s.name.replace(/^Chef\s+|^Dr\.\s+/i, '').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
              return `
            <tr data-hotel="${s.hotelName}" data-search="${(s.id + ' ' + s.name + ' ' + s.role + ' ' + s.hotelName).toLowerCase()}">
              <td><button type="button" class="admin-id-pill staff-id-btn" onclick="openStaffInfoModal('${s.id}')" title="View Staff Information">${s.id}</button></td>
              <td>
                <div class="admin-avatar-cell">
                  <span class="admin-avatar-pill">${initials}</span>
                  <div><strong>${s.name}</strong><br><span style="font-size:12px;color:var(--muted);">${s.role}</span></div>
                </div>
              </td>
              <td><strong>${s.hotelName}</strong></td>
              <td><span class="admin-room-pill">${formatINR(s.hourlyRate)}/hr</span></td>
              <td>
                <input type="number" min="0" max="24" step="0.5" class="staff-num-input" value="${s.todayHours}" onchange="updateSalarySheetHours('${s.id}', 'todayHours', this.value)">
              </td>
              <td>
                <input type="number" min="0" max="400" step="1" class="staff-num-input" value="${s.monthlyHours}" onchange="updateSalarySheetHours('${s.id}', 'monthlyHours', this.value)">
              </td>
              <td><span class="salary-gross-pill">${formatINR(salary)}</span></td>
            </tr>`;
            })
            .join('')}
        </tbody>
        <tfoot>
          <tr class="salary-total-row">
            <td colspan="4"><strong>Total Monthly Payroll (${staff.length} Staff)</strong></td>
            <td><strong>${totalDailyHours}h</strong></td>
            <td><strong>${totalMonthlyHours}h</strong></td>
            <td><strong class="salary-grand-total">${formatINR(totalGrossPayroll)}</strong></td>
          </tr>
        </tfoot>
      </table>
    </div>
  `;
}

function filterSalarySheetTable() {
  const hVal = document.getElementById('sal-flt-hotel')?.value || '';
  const qVal = (document.getElementById('sal-flt-query')?.value || '').trim().toLowerCase();
  document.querySelectorAll('#admin-salary-table tbody tr').forEach((tr) => {
    const okH = !hVal || tr.dataset.hotel === hVal;
    const okQ = !qVal || (tr.dataset.search || '').includes(qVal);
    tr.style.display = okH && okQ ? '' : 'none';
  });
}

function updateSalarySheetHours(id, field, val) {
  const num = Math.max(0, Number(val || 0));
  const updated = StayEasyStore.getStaff().map((s) => (s.id === id ? { ...s, [field]: num } : s));
  StayEasyStore.saveStaff(updated);
  showToast(`Updated ${id} salary sheet`);
  renderAdminSalarySheetView('admin-tab-content');
}

function openStaffInfoModal(staffId) {
  ensureGlobalModals();
  initScrollLockGuards();
  const s = StayEasyStore.getStaff().find((x) => x.id === staffId);
  if (!s) return;

  const initials = s.name.replace(/^Chef\s+|^Dr\.\s+/i, '').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const salary = Math.round(Number(s.monthlyHours || 0) * Number(s.hourlyRate || 0));
  const titleEl = document.getElementById('staff-info-title');
  if (titleEl) titleEl.textContent = `${s.name} (${s.id})`;

  document.getElementById('staff-info-modal-body').innerHTML = `
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;">
      <span class="admin-avatar-pill" style="width:52px;height:52px;font-size:17px;">${initials}</span>
      <div>
        <strong style="font-size:17px;color:var(--ink);display:block;">${s.name}</strong>
        <span style="font-size:13px;color:var(--muted);">${s.role} • ${s.department}</span>
      </div>
      <span class="${s.status === 'Present' ? 'staff-pill-present' : 'staff-pill-absent'}" style="margin-left:auto;">● ${s.status}</span>
    </div>

    <div class="staff-modal-profile">
      <div class="staff-modal-row"><span>Staff ID</span><strong>${s.id}</strong></div>
      <div class="staff-modal-row"><span>Assigned Hotel</span><strong>${s.hotelName}</strong></div>
      <div class="staff-modal-row"><span>Shift Schedule</span><span>${s.shift}</span></div>
      <div class="staff-modal-row"><span>Today's Join Time</span><strong>${s.checkInTime || '—'}</strong></div>
      <div class="staff-modal-row"><span>Phone Number</span><span>${s.phone}</span></div>
      <div class="staff-modal-row"><span>Daily / Monthly Hours</span><strong>${s.todayHours}h today • ${s.monthlyHours}h / month</strong></div>
      <div class="staff-modal-row"><span>Hourly Rate &amp; Monthly Salary</span><strong style="color:#194232;">${formatINR(s.hourlyRate)}/hr • ${formatINR(salary)}</strong></div>
    </div>

    <button type="button" class="btn btn-primary" style="width:100%;margin-top:16px;border-radius:999px;" onclick="closeModal('staff-info-modal')">Close</button>
  `;

  document.getElementById('staff-info-modal').classList.add('open');
  lockBackgroundScroll(true);
}

document.addEventListener('click', (e) => {
  const wrap = document.getElementById('admin-notif-wrap');
  const dd = document.getElementById('admin-notif-dropdown');
  if (dd && wrap && !wrap.contains(e.target)) {
    dd.classList.remove('open');
  }
});

function initSplashPreloader(activePage) {
  initScrollLockGuards();
  if (activePage !== 'home') return;
  const params = new URLSearchParams(window.location.search);
  if (params.get('nosplash') === '1' || sessionStorage.getItem('athithi_skip_splash') === '1') {
    sessionStorage.removeItem('athithi_skip_splash');
    if (params.get('nosplash') === '1' && window.history.replaceState) {
      params.delete('nosplash');
      const cleanUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
      window.history.replaceState({}, '', cleanUrl);
    }
    return;
  }
  if (document.getElementById('site-splash')) return;

  const splash = document.createElement('div');
  splash.id = 'site-splash';
  splash.className = 'site-splash';

  const heroSlides = typeof getBannerVideoSlides === 'function' ? getBannerVideoSlides() : [];
  const bgSlidesHTML = heroSlides.map((slide, idx) =>
    `<div class="splash-bg-slide${idx === 0 ? ' is-active' : ''}" style="background-image:url('${slide.src}')"></div>`
  ).join('');
  const circleSlidesHTML = heroSlides.map((slide, idx) =>
    `<div class="splash-circle-slide${idx === 0 ? ' is-active' : ''}" style="background-image:url('${slide.src}')"></div>`
  ).join('');

  const particlesHTML = Array.from({ length: 18 }, (_, idx) => {
    const left = (idx * 17 + 7) % 96;
    const delay = ((idx * 0.37) % 3.5).toFixed(2);
    const duration = (4.2 + (idx % 4) * 1.1).toFixed(2);
    const size = 2 + (idx % 3) * 1.5;
    return `<span class="splash-particle" style="left:${left}%;width:${size}px;height:${size}px;animation-delay:${delay}s;animation-duration:${duration}s;"></span>`;
  }).join('');

  splash.innerHTML = `
    <div class="splash-bg-gallery" aria-hidden="true">${bgSlidesHTML}</div>
    <div class="splash-lattice" aria-hidden="true"></div>
    <div class="splash-spotlight" aria-hidden="true"></div>
    <div class="splash-gfx-layer" aria-hidden="true">
      <div class="splash-orb orb-1"></div>
      <div class="splash-orb orb-2"></div>
      <div class="splash-orb orb-3"></div>
      <svg class="splash-arch-svg left" viewBox="0 0 220 420" fill="none">
        <defs>
          <linearGradient id="archGradL" x1="0" y1="0" x2="220" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f3d28a" stop-opacity="0.55"/>
            <stop offset="50%" stop-color="#2dd4bf" stop-opacity="0.40"/>
            <stop offset="100%" stop-color="#e27b50" stop-opacity="0.45"/>
          </linearGradient>
        </defs>
        <path d="M20 400 V160 C20 80 110 30 110 30 C110 30 200 80 200 160 V400" stroke="url(#archGradL)" stroke-width="1.4" stroke-dasharray="4 6"/>
        <path d="M44 400 V172 C44 106 110 62 110 62 C110 62 176 106 176 172 V400" stroke="url(#archGradL)" stroke-width="1"/>
        <circle cx="110" cy="150" r="36" stroke="#f3d28a" stroke-opacity="0.35" stroke-width="1.2"/>
        <polygon points="110,104 120,140 156,150 120,160 110,196 100,160 64,150 100,140" fill="url(#archGradL)" fill-opacity="0.24"/>
      </svg>
      <svg class="splash-arch-svg right" viewBox="0 0 220 420" fill="none">
        <defs>
          <linearGradient id="archGradR" x1="220" y1="0" x2="0" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#c084fc" stop-opacity="0.50"/>
            <stop offset="50%" stop-color="#f3d28a" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="#2dd4bf" stop-opacity="0.40"/>
          </linearGradient>
        </defs>
        <path d="M20 400 V160 C20 80 110 30 110 30 C110 30 200 80 200 160 V400" stroke="url(#archGradR)" stroke-width="1.4" stroke-dasharray="4 6"/>
        <path d="M44 400 V172 C44 106 110 62 110 62 C110 62 176 106 176 172 V400" stroke="url(#archGradR)" stroke-width="1"/>
        <circle cx="110" cy="150" r="36" stroke="#c084fc" stroke-opacity="0.38" stroke-width="1.2"/>
        <polygon points="110,104 120,140 156,150 120,160 110,196 100,160 64,150 100,140" fill="url(#archGradR)" fill-opacity="0.24"/>
      </svg>
    </div>
    <div class="splash-particles" aria-hidden="true">${particlesHTML}</div>
    <div class="splash-curtain splash-curtain-left" aria-hidden="true"></div>
    <div class="splash-curtain splash-curtain-right" aria-hidden="true"></div>

    <!-- Royal Corner Filigree Frames -->
    <div class="splash-corner tl" aria-hidden="true"><span></span></div>
    <div class="splash-corner tr" aria-hidden="true"><span></span></div>
    <div class="splash-corner bl" aria-hidden="true"><span></span></div>
    <div class="splash-corner br" aria-hidden="true"><span></span></div>

    <!-- Top Heritage Strip -->
    <div class="splash-top-bar">
      <span class="splash-estd">ESTD. 2012</span>
      <span class="splash-top-dot">◆</span>
      <span class="splash-sanskrit">ATITHI DEVO BHAVA</span>
      <span class="splash-top-dot">◆</span>
      <span class="splash-estd">INDIA</span>
    </div>

    <div class="splash-stage" id="splash-stage">
      <div class="splash-aura"></div>
      <svg class="splash-crest-svg" viewBox="0 0 420 420" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="420" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f9e4ad"/>
            <stop offset="50%" stop-color="#d49b38"/>
            <stop offset="100%" stop-color="#f3d28a"/>
          </linearGradient>
        </defs>
        <circle cx="210" cy="210" r="196" stroke="url(#crestGold)" stroke-opacity="0.22" stroke-width="1" stroke-dasharray="2 8"/>
        <circle cx="210" cy="210" r="176" stroke="url(#crestGold)" stroke-opacity="0.35" stroke-width="1.2"/>
        <circle cx="210" cy="210" r="158" stroke="url(#crestGold)" stroke-opacity="0.18" stroke-width="1" stroke-dasharray="6 6"/>
        <!-- Royal Crown / Lotus Top & Bottom -->
        <path d="M210 14L217 28L232 30L220 39L224 54L210 46L196 54L200 39L188 30L203 28Z" fill="url(#crestGold)" fill-opacity="0.75"/>
        <path d="M210 406L215 394L227 392L218 384L220 372L210 379L200 372L202 384L193 392L205 394Z" fill="url(#crestGold)" fill-opacity="0.65"/>
        <!-- Ornamental Laurel Petals Left & Right -->
        <path d="M36 210C48 175 68 150 96 134M36 210C48 245 68 270 96 286" stroke="url(#crestGold)" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
        <path d="M384 210C372 175 352 150 324 134M384 210C372 245 352 270 324 286" stroke="url(#crestGold)" stroke-opacity="0.45" stroke-width="1.5" stroke-linecap="round"/>
        <circle cx="42" cy="182" r="3" fill="#f3d28a" fill-opacity="0.7"/><circle cx="42" cy="238" r="3" fill="#f3d28a" fill-opacity="0.7"/>
        <circle cx="378" cy="182" r="3" fill="#f3d28a" fill-opacity="0.7"/><circle cx="378" cy="238" r="3" fill="#f3d28a" fill-opacity="0.7"/>
      </svg>
      <div class="splash-orbit o1"><span></span></div>
      <div class="splash-orbit o2"><span></span></div>
      <div class="splash-circle-bezel">
        <div class="splash-ring-outer" aria-hidden="true"></div>
        <div class="splash-ring" aria-hidden="true"></div>
        <div class="splash-circle">
          <div class="splash-circle-bg" aria-hidden="true">${circleSlidesHTML}</div>
          <span class="splash-sparkle s1">✦</span>
          <span class="splash-sparkle s2">✦</span>
          <span class="splash-sparkle s3">✧</span>
          <div class="splash-stars" aria-label="5 Star Luxury">★ ★ ★ ★ ★</div>
          <div class="splash-logo-wrap">${getLogoSVG()}</div>
          <div class="splash-welcome-label">Welcome to</div>
          <div class="splash-hotel-name">Athithi<span>.</span></div>
          <div class="splash-divider"><span></span><i>❖</i><span></span></div>
          <div class="splash-hotel-sub">Palaces &amp; Resorts</div>
        </div>
      </div>

      <div class="splash-tagline">Five-Star Luxury · Royal Heritage · Warmth</div>
      <div class="splash-destinations">JAIPUR · UDAIPUR · GOA · MUMBAI · KERALA · MANALI</div>

      <div class="splash-pillars" aria-label="Signature Amenities">
        <span>✦ Royal Suites</span>
        <span>✦ Ayurveda Spa</span>
        <span>✦ 24/7 Butler</span>
        <span>✦ Fine Dining</span>
      </div>

      <div class="splash-loader-meta">
        <span class="splash-status" id="splash-status-text">Preparing Royal Suites...</span>
        <span class="splash-percent" id="splash-percent-text">0%</span>
      </div>
      <div class="splash-progress"><div class="splash-progress-fill"></div></div>
    </div>

    <div class="splash-bottom-bar">
      <span class="splash-bottom-note">Curated Luxury Hospitality Across India</span>
      <button type="button" class="splash-skip-btn" id="splash-skip-btn">Enter Experience →</button>
    </div>
  `;
  document.body.appendChild(splash);
  document.documentElement.classList.add('splash-scroll-lock');
  document.body.classList.add('splash-scroll-lock');

  let closed = false;
  let slideTimer = null;
  const closeSplash = () => {
    if (closed) return;
    closed = true;
    clearInterval(progressTimer);
    if (slideTimer) clearInterval(slideTimer);
    splash.classList.add('is-hidden');
    document.documentElement.classList.remove('splash-scroll-lock');
    document.body.classList.remove('splash-scroll-lock');
    setTimeout(() => splash.remove(), 3400);
  };

  if (heroSlides.length > 1) {
    let slideIdx = 0;
    const bgEls = splash.querySelectorAll('.splash-bg-slide');
    const circleEls = splash.querySelectorAll('.splash-circle-slide');
    slideTimer = setInterval(() => {
      bgEls[slideIdx]?.classList.remove('is-active');
      circleEls[slideIdx]?.classList.remove('is-active');
      slideIdx = (slideIdx + 1) % heroSlides.length;
      bgEls[slideIdx]?.classList.add('is-active');
      circleEls[slideIdx]?.classList.add('is-active');
    }, 1500);
  }

  // Interactive parallax on mouse move
  const stage = document.getElementById('splash-stage');
  splash.addEventListener('mousemove', (e) => {
    if (!stage || closed) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 14;
    stage.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  });

  // Live percentage & cycling status messages
  const statusEl = document.getElementById('splash-status-text');
  const percentEl = document.getElementById('splash-percent-text');
  const messages = [
    'Preparing Royal Suites...',
    'Curating Heritage Palaces...',
    'Setting Concierge Experience...',
    'Welcome to Athithi'
  ];
  const startTime = Date.now();
  const duration = 5800;
  const progressTimer = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const pct = Math.min(100, Math.round((elapsed / duration) * 100));
    if (percentEl) percentEl.textContent = `${pct}%`;
    if (statusEl) {
      const msgIdx = Math.min(messages.length - 1, Math.floor((pct / 100) * messages.length));
      statusEl.textContent = messages[msgIdx];
    }
    if (pct >= 100) clearInterval(progressTimer);
  }, 60);

  const skipBtn = document.getElementById('splash-skip-btn');
  if (skipBtn) skipBtn.addEventListener('click', closeSplash);

  setTimeout(closeSplash, 6000);
}

function initStayEasyPage(activePage) {
  initSplashPreloader(activePage);
  document.body.dataset.page = activePage;
  renderHeader(activePage);
  renderFooter();
  ensureGlobalModals();
  applyTranslations();
  setTimeout(() => {
    initScrollAnimations();
    initLuxuryCardTilt();
    initStatCounters();
  }, 60);

  let progBar = document.getElementById('scroll-progress-bar');
  if (!progBar) {
    progBar = document.createElement('div');
    progBar.id = 'scroll-progress-bar';
    progBar.className = 'scroll-progress-bar';
    document.body.appendChild(progBar);
  }

  let topBtn = document.getElementById('scroll-top-btn');
  if (!topBtn) {
    topBtn = document.createElement('button');
    topBtn.id = 'scroll-top-btn';
    topBtn.type = 'button';
    topBtn.className = 'scroll-top-btn';
    topBtn.setAttribute('aria-label', 'Back to top');
    topBtn.title = 'Back to top';
    topBtn.textContent = '↑';
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(topBtn);
  }

  window.addEventListener('scroll', () => {
    const hdr = document.getElementById('site-header');
    if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 12);
    if (topBtn) topBtn.classList.toggle('visible', window.scrollY > 320);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll > 0) {
      progBar.style.width = `${Math.min(100, (window.scrollY / maxScroll) * 100)}%`;
    }
  });
}
