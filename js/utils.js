(() => {
  'use strict';

  const SD = window.STORE_DATA;

  /* ===== Toast notifications ===== */
  function showToast(message, type = 'success') {
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle', warning: 'fa-exclamation-circle' };
    const container = document.getElementById('toastContainer') || (() => {
      const c = document.createElement('div');
      c.id = 'toastContainer';
      c.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      c.style.zIndex = '9999';
      document.body.appendChild(c);
      return c;
    })();

    const toast = document.createElement('div');
    toast.className = 'toast-apple d-flex align-items-center gap-2 mb-2';
    toast.style.animation = 'fadeInUp 0.3s ease';
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  /* ===== Navbar cart badge update ===== */
  function updateCartBadge() {
    const badges = document.querySelectorAll('.cart-badge');
    const state = window.CART_STORE.getState();
    badges.forEach(el => {
      el.textContent = state.totalQty;
      el.style.display = state.totalQty > 0 ? 'inline' : 'none';
    });
  }

  /* ===== Cart confirm dialog ===== */
  function showCartConfirm(productName) {
    Swal.fire({
      title: '¡Agregado al carrito!',
      text: `${productName} se añadió a tu bolsa.`,
      icon: 'success',
      showCancelButton: true,
      confirmButtonColor: '#6c5ce7',
      cancelButtonColor: '#6c757d',
      confirmButtonText: '<i class="fas fa-shopping-bag me-1"></i>Ir al carrito',
      cancelButtonText: 'Seguir comprando',
      reverseButtons: true,
    }).then(r => {
      if (r.isConfirmed) window.location.href = 'cart.html';
    });
  }

  /* ===== Render navbar (reused across pages) ===== */
  function renderNavbar() {
    const navPlaceholders = document.querySelectorAll('.navbar-placeholder');
    navPlaceholders.forEach(ph => {
      const page = ph.dataset.page || 'index';
      const links = [
        { href: 'index.html', label: 'Inicio', icon: 'fa-home', page: 'index' },
        { href: 'cart.html', label: 'Bolsa', icon: 'fa-shopping-bag', page: 'cart' },
      ];
      ph.innerHTML = `
        <nav class="navbar navbar-expand-lg navbar-light fixed-top" id="mainNav">
          <div class="container">
            <a class="navbar-brand" href="index.html"><i class="fas fa-cube me-2"></i>iTech Store</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navGlobal">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navGlobal">
              <ul class="navbar-nav me-auto">
                <li class="nav-item"><a class="nav-link ${page === 'index' ? 'active' : ''}" href="index.html">Productos</a></li>
              </ul>
              <div class="d-flex align-items-center gap-2">
                <a href="cart.html" class="btn btn-outline-light position-relative" id="globalCartBtn">
                  <i class="fas fa-shopping-bag"></i>
                  <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger cart-badge">0</span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      `;
    });
    updateCartBadge();

    /* Re-sync badge on storage changes */
    window.addEventListener('storage', (e) => {
      if (e.key === 'itech_store_cart') updateCartBadge();
    });
  }

  /* ===== Hero snippet reusable ===== */
  function renderHero(container, productId, subtitle, title, text) {
    if (!container) return;
    container.innerHTML = `
      <div class="hero d-flex align-items-center justify-content-center text-center" style="min-height:70vh;">
        <div class="container">
          <h2 class="hero-subtitle">${subtitle}</h2>
          <h1 class="hero-title">${title}</h1>
          <p class="hero-text">${text}</p>
          <button class="hero-link btn-add-hero" data-id="${productId}">Comprar <i class="fas fa-chevron-right ms-1"></i></button>
        </div>
      </div>
    `;
  }

  /* ===== Product card HTML ===== */
  function productCardHTML(p) {
    const badgeHtml = p.badge ? `<span class="badge-new">${p.badge}</span>` : '';
    const imgHtml = p.image
      ? `<img src="${p.image}" alt="${p.name}" class="product-img" loading="lazy">`
      : `<i class="fas ${p.icon}"></i>`;
    return `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="product-card" data-id="${p.id}">
          ${badgeHtml}
          <div class="img-wrapper">${imgHtml}</div>
          <div class="category-label">${SD.getCategoryLabel(p.category)}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-desc">${p.desc}</div>
          <div class="product-price">${SD.formatPrice(p.price)}</div>
          <div class="price-note">Antes de impuestos</div>
          <div class="d-flex gap-2">
            <button class="btn-add flex-grow-1" data-id="${p.id}"><i class="fas fa-plus me-1"></i>Agregar</button>
            <a href="product-detail.html?id=${p.id}" class="btn btn-outline-secondary btn-sm d-flex align-items-center justify-content-center" style="width:40px;border-radius:20px;"><i class="fas fa-eye"></i></a>
          </div>
        </div>
      </div>
    `;
  }

  /* Expose utilities */
  window.STORE_UI = {
    showToast,
    showCartConfirm,
    updateCartBadge,
    renderNavbar,
    renderHero,
    productCardHTML,
  };

  /* Auto-render navbar on DOMContentLoaded if placeholder exists */
  document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.navbar-placeholder')) renderNavbar();
  });

})();
