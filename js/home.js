(() => {
  'use strict';

  const SD = window.STORE_DATA;
  const store = window.CART_STORE;
  const ui = window.STORE_UI;

  let currentCategory = 'all';
  let currentSort = 'default';
  let searchQuery = '';

  const productGrid = document.getElementById('productGrid');
  const sectionTitle = document.getElementById('sectionTitle');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const heroBtn = document.getElementById('heroBtn');
  const scrollIndicator = document.getElementById('scrollIndicator');

  /* ---- Render ---- */
  function render() {
    let filtered = currentCategory === 'all' ? [...SD.products] : SD.products.filter(p => p.category === currentCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
    }

    switch (currentSort) {
      case 'price-asc':  filtered.sort((a, b) => a.price - b.price); break;
      case 'price-desc': filtered.sort((a, b) => b.price - a.price); break;
      case 'name':       filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    if (filtered.length === 0) {
      productGrid.innerHTML = `<div class="col-12"><div class="empty-state"><i class="fas fa-search"></i><h5>Sin resultados</h5><p class="text-muted">Intenta con otros términos.</p></div></div>`;
      return;
    }

    productGrid.innerHTML = filtered.map(p => ui.productCardHTML(p)).join('');
  }

  /* ---- Eventos: categorías (burbujeo) ---- */
  document.getElementById('categoryFilter').addEventListener('click', (e) => {
    const btn = e.target.closest('.category-btn');
    if (!btn) return;
    document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    sectionTitle.textContent = currentCategory === 'all' ? 'Todos los productos' : SD.getCategoryLabel(currentCategory);
    render();
  });

  /* ---- Búsqueda ---- */
  searchInput.addEventListener('input', (e) => { searchQuery = e.target.value; render(); });

  /* ---- Ordenar ---- */
  sortSelect.addEventListener('change', (e) => { currentSort = e.target.value; render(); });

  /* ---- Agregar al carrito (delegación) ---- */
  productGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-add');
    if (!btn) return;
    e.preventDefault();
    const id = Number(btn.dataset.id);
    const result = store.addToCart(id);
    if (result.ok) {
      ui.updateCartBadge();
      ui.showCartConfirm(result.productName);
    } else {
      Swal.fire({ icon: 'warning', title: 'Oops', text: result.msg, confirmButtonColor: '#6c5ce7' });
    }
  });

  /* ---- Hero add ---- */
  heroBtn.addEventListener('click', () => {
    const result = store.addToCart(1);
    if (result.ok) { ui.updateCartBadge(); ui.showCartConfirm(result.productName); }
  });

  /* ---- Hero rotation (CRITERIO 10: setInterval) ---- */
  const heroSlides = [
    { subtitle: 'Nuevo', title: 'iPhone 16 Pro', text: 'Diseñado para el futuro. Potencia extraordinaria.', id: 1 },
    { subtitle: 'Potencia sin límites', title: 'MacBook Pro 16"', text: 'Chip M3 Max. Hasta 22h de batería.', id: 4 },
    { subtitle: 'El nuevo estándar', title: 'iPad Pro M4', text: 'Pantalla Ultra Retina XDR. Chip M4.', id: 8 },
  ];
  let slideIndex = 0;
  setInterval(() => {
    slideIndex = (slideIndex + 1) % heroSlides.length;
    const s = heroSlides[slideIndex];
    document.getElementById('heroSub').textContent = s.subtitle;
    document.getElementById('heroTitle').textContent = s.title;
    document.getElementById('heroText').textContent = s.text;
    document.getElementById('heroBtn').dataset.id = s.id;
  }, 5000);

  /* ---- Scroll indicator ---- */
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollIndicator.style.width = docHeight > 0 ? (scrollTop / docHeight) * 100 + '%' : '0%';
  });

  /* ---- Newsletter (CRITERIO 8: focus/blur + validación) ---- */
  const newsInput = document.getElementById('newsletterInput');
  const newsBtn = document.getElementById('newsletterBtn');

  newsInput.addEventListener('focus', () => newsInput.style.borderColor = '#0071e3');
  newsInput.addEventListener('blur', () => newsInput.style.borderColor = '#6c757d');
  newsBtn.addEventListener('click', () => {
    const email = newsInput.value.trim();
    if (!email) return Swal.fire({ icon: 'warning', title: 'Email requerido', confirmButtonColor: '#6c5ce7' });
    if (!email.includes('@')) return Swal.fire({ icon: 'error', title: 'Email inválido', confirmButtonColor: '#6c5ce7' });
    Swal.fire({ icon: 'success', title: '¡Suscrito!', text: 'Recibirás nuestras novedades.', confirmButtonColor: '#6c5ce7' });
    newsInput.value = '';
  });

  /* ---- Inicializar ---- */
  render();

})();
