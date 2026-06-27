(() => {
  'use strict';

  const SD = window.STORE_DATA;
  const store = window.CART_STORE;
  const ui = window.STORE_UI;

  const cartContent = document.getElementById('cartContent');

  function renderFullCart() {
    const state = store.getState();

    if (state.items.length === 0) {
      cartContent.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-shopping-bag"></i>
          <h5>Tu bolsa está vacía</h5>
          <p class="text-muted">Explora nuestros productos y agrega lo que te guste.</p>
          <a href="index.html" class="btn-checkout-sm mt-3">Ir a la tienda</a>
        </div>
      `;
      return;
    }

    const tableRows = state.items.map(item => {
      const p = item.product;
      const bulkDiscount = SD.calculateBulkDiscount(p.price, item.quantity);
      return `
        <tr>
          <td>
            <div class="product-info">
              ${p.image ? `<img src="${p.image}" alt="${p.name}" class="cart-product-img">` : `<div class="product-icon"><i class="fas ${p.icon}"></i></div>`}
              <div>
                <div class="fw-semibold">${p.name}</div>
                <small class="text-muted">${SD.formatPrice(p.price)} c/u</small>
              </div>
            </div>
          </td>
          <td>
            <div class="qty-control">
              <button class="qty-dec" data-id="${p.id}">−</button>
              <span>${item.quantity}</span>
              <button class="qty-inc" data-id="${p.id}">+</button>
            </div>
          </td>
          <td class="fw-semibold">${SD.formatPrice(item.subtotal)}</td>
          <td>
            <button class="btn-remove" data-id="${p.id}"><i class="fas fa-trash-alt"></i></button>
          </td>
        </tr>
      `;
    }).join('');

    cartContent.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <div class="table-responsive">
            <table class="cart-table">
              <thead>
                <tr><th>Producto</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>
          <div class="mt-3 d-flex gap-2 flex-wrap">
            <button class="btn btn-outline-danger btn-sm rounded-pill px-3" id="clearCartBtn"><i class="fas fa-trash-alt me-1"></i>Vaciar bolsa</button>
          </div>
        </div>
        <div class="col-lg-4">
          <div class="summary-card">
            <h5 class="fw-semibold mb-3">Resumen</h5>
            <div class="summary-row">
              <span>Subtotal</span>
              <span>${SD.formatPrice(state.subtotal)}</span>
            </div>
            <div class="summary-row">
              <span>Descuento por volumen</span>
              <span class="text-success">-${SD.formatPrice(state.discount)}</span>
            </div>
            <div class="summary-row">
              <span>Impuestos (${Math.round(SD.TAX_RATE * 100)}%)</span>
              <span>${SD.formatPrice(state.tax)}</span>
            </div>
            <div class="summary-row">
              <span>Envío</span>
              <span class="text-success">Gratis</span>
            </div>
            <div class="summary-row total">
              <span>Total</span>
              <span>${SD.formatPrice(state.total)}</span>
            </div>
            <small class="text-muted d-block mb-3">Incluye descuento por cantidad.</small>
            <a href="checkout.html" class="btn-checkout d-block text-center"><i class="fas fa-lock me-2"></i>Pagar ahora</a>
          </div>
        </div>
      </div>
    `;

    /* Eventos de cantidad */
    cartContent.querySelectorAll('.qty-dec').forEach(b =>
      b.addEventListener('click', () => { store.updateQty(Number(b.dataset.id), -1); afterUpdate(); })
    );
    cartContent.querySelectorAll('.qty-inc').forEach(b =>
      b.addEventListener('click', () => { store.updateQty(Number(b.dataset.id), 1); afterUpdate(); })
    );
    cartContent.querySelectorAll('.btn-remove').forEach(b =>
      b.addEventListener('click', () => {
        const id = Number(b.dataset.id);
        const item = state.items.find(i => i.product.id === id);
        const name = item ? item.product.name : 'Producto';
        Swal.fire({
          title: '¿Eliminar producto?',
          text: `${name} será removido de tu bolsa.`,
          icon: 'question',
          showCancelButton: true,
          confirmButtonColor: '#ff3b30',
          cancelButtonColor: '#6c757d',
          confirmButtonText: 'Sí, eliminar',
          cancelButtonText: 'Cancelar',
        }).then(r => {
          if (r.isConfirmed) {
            store.removeItem(id);
            ui.showToast(`${name} eliminado`, 'info');
            afterUpdate();
          }
        });
      })
    );
    document.getElementById('clearCartBtn')?.addEventListener('click', () => {
      if (store.getState().items.length === 0) return;
      Swal.fire({
        title: '¿Vaciar bolsa?',
        text: 'Los productos serán eliminados.',
        icon: 'question', showCancelButton: true,
        confirmButtonColor: '#ff3b30', cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, vaciar', cancelButtonText: 'Cancelar',
      }).then(r => { if (r.isConfirmed) { store.clear(); afterUpdate(); ui.showToast('Bolsa vaciada', 'info'); } });
    });
  }

  function afterUpdate() {
    ui.updateCartBadge();
    renderFullCart();
  }

  store.subscribe(() => { ui.updateCartBadge(); });
  renderFullCart();

})();
