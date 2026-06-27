(() => {
  'use strict';

  const SD = window.STORE_DATA;
  const store = window.CART_STORE;
  const ui = window.STORE_UI;

  const container = document.getElementById('productDetail');
  const relatedGrid = document.getElementById('relatedGrid');

  function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return Number(params.get('id')) || 1;
  }

  function render() {
    const id = getProductId();
    const p = SD.findProductById(id);
    if (!p) {
      container.innerHTML = `<div class="container"><div class="empty-state"><i class="fas fa-exclamation-triangle"></i><h5>Producto no encontrado</h5><a href="index.html" class="btn btn-outline-light rounded-pill px-4 mt-3">Volver</a></div></div>`;
      return;
    }

    document.title = `${p.name} - iTech Store`;

    const product = new SD.Product(p);
    const priceWithTax = product.getPriceWithTax();
    const stockLabel = product.getStockLabel();
    const inStock = product.isAvailable();

    const imgHtml = p.image
      ? `<img src="${p.image}" alt="${p.name}" class="detail-img">`
      : `<i class="fas ${p.icon}"></i>`;

    container.innerHTML = `
      <div class="container fade-in">
        <nav aria-label="breadcrumb" class="mb-3">
          <ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="index.html" class="text-muted">Inicio</a></li>
            <li class="breadcrumb-item"><a href="index.html?cat=${p.category}" class="text-muted">${SD.getCategoryLabel(p.category)}</a></li>
            <li class="breadcrumb-item active">${p.name}</li>
          </ol>
        </nav>
        <div class="row g-5 align-items-start">
          <div class="col-md-6">
            <div class="img-display position-relative">
              ${imgHtml}
              ${p.badge ? `<span class="badge-new" style="position:absolute;top:20px;left:20px;font-size:0.85rem;padding:0.35rem 1rem;">${p.badge}</span>` : ''}
            </div>
          </div>
          <div class="col-md-6">
            <div class="category-label mb-2">${SD.getCategoryLabel(p.category)}</div>
            <h1 class="detail-title mb-3">${p.name}</h1>
            <div class="detail-price mb-3">${SD.formatPrice(p.price)}</div>
            <p class="detail-desc mb-3">${p.desc}</p>

            <div class="d-flex align-items-center gap-3 mb-3">
              <span class="badge ${inStock ? 'bg-success' : 'bg-danger'} rounded-pill px-3 py-2">${stockLabel}</span>
              <small class="text-muted"><i class="fas fa-box me-1"></i>${p.stock} disponibles</small>
            </div>

            <div class="d-flex align-items-center gap-3 mb-4">
              <label class="fw-semibold small">Cantidad:</label>
              <div class="qty-selector" id="qtySelector">
                <button id="qtyDec">−</button>
                <span id="qtyDisplay">1</span>
                <button id="qtyInc">+</button>
              </div>
            </div>

            <div class="d-flex gap-3">
              <button class="btn btn-outline-light rounded-pill px-5 py-3 flex-grow-1" id="addToCartBtn">
                <i class="fas fa-shopping-bag me-2"></i>Agregar a la bolsa
              </button>
              <a href="cart.html" class="btn btn-outline-light rounded-pill px-4 py-3">
                <i class="fas fa-eye me-1"></i>Bolsa
              </a>
            </div>

            <div class="mt-4 pt-4 border-top">
              <div class="row g-3 text-center small text-muted">
                <div class="col-4"><i class="fas fa-truck fa-lg d-block mb-1"></i>Envío gratis</div>
                <div class="col-4"><i class="fas fa-undo fa-lg d-block mb-1"></i>Devolución 14 días</div>
                <div class="col-4"><i class="fas fa-shield-alt fa-lg d-block mb-1"></i>Garantía 1 año</div>
              </div>
            </div>

            <div class="mt-4 p-3 bg-light rounded-3">
              <p class="small text-muted mb-1"><strong>Precio con impuestos:</strong> ${SD.formatPrice(priceWithTax)}</p>
              <p class="small text-muted mb-0"><strong>Precio con descuento estudiantil:</strong> ${SD.formatPrice(SD.createDiscountStrategy(500, 0.1)(p.price))}</p>
            </div>
          </div>
        </div>
      </div>
    `;

    /* ---- Qty selector ---- */
    let qty = 1;
    const qtyDisplay = document.getElementById('qtyDisplay');
    document.getElementById('qtyDec').addEventListener('click', () => { if (qty > 1) { qty--; qtyDisplay.textContent = qty; } });
    document.getElementById('qtyInc').addEventListener('click', () => { if (qty < p.stock) { qty++; qtyDisplay.textContent = qty; } });

    /* ---- Add to cart ---- */
    document.getElementById('addToCartBtn').addEventListener('click', () => {
      for (let i = 0; i < qty; i++) {
        const result = store.addToCart(p.id);
        if (!result.ok) {
          if (i === 0) Swal.fire({ icon: 'warning', title: 'Oops', text: result.msg, confirmButtonColor: '#6c5ce7' });
          break;
        }
      }
      ui.updateCartBadge();
      ui.showCartConfirm(`${qty} × ${p.name}`);
    });
  }

  /* ---- Related products ---- */
  function renderRelated() {
    const id = getProductId();
    const p = SD.findProductById(id);
    if (!p) return;

    const related = SD.products
      .filter(pr => pr.category === p.category && pr.id !== p.id)
      .slice(0, 4);

    if (related.length === 0) {
      relatedGrid.innerHTML = '<p class="text-muted">No hay productos relacionados.</p>';
      return;
    }
    relatedGrid.innerHTML = related.map(pr => SD.STORE_UI ? window.STORE_UI.productCardHTML(pr) : '').join('');

    relatedGrid.querySelectorAll('.btn-add').forEach(btn =>
      btn.addEventListener('click', () => {
        const result = store.addToCart(Number(btn.dataset.id));
        if (result.ok) { ui.updateCartBadge(); ui.showCartConfirm(result.productName); }
      })
    );
  }

  render();
  renderRelated();

})();
