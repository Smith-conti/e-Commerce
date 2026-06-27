(() => {
  'use strict';

  const SD = window.STORE_DATA;
  const store = window.CART_STORE;
  const ui = window.STORE_UI;

  const container = document.getElementById('checkoutContent');
  const scrollIndicator = document.getElementById('scrollIndicator');

  function render() {
    const state = store.getState();

    if (state.items.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <i class="fas fa-shopping-bag"></i>
          <h5>No hay productos para pagar</h5>
          <p class="text-muted">Agrega productos desde la tienda.</p>
          <a href="index.html" class="btn btn-outline-light rounded-pill px-4 mt-3"><i class="fas fa-store me-2"></i>Ir a la tienda</a>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="row g-5 fade-in">
        <div class="col-lg-7">
          <form id="checkoutForm" novalidate>
            <div class="form-section">
              <h5><i class="fas fa-user me-2 text-muted"></i>Información personal</h5>
              <div class="row g-3">
                <div class="col-sm-6">
                  <label class="form-label small fw-semibold">Nombre</label>
                  <input type="text" class="form-control" id="firstName" required placeholder="Juan">
                </div>
                <div class="col-sm-6">
                  <label class="form-label small fw-semibold">Apellido</label>
                  <input type="text" class="form-control" id="lastName" required placeholder="Pérez">
                </div>
                <div class="col-12">
                  <label class="form-label small fw-semibold">Email</label>
                  <input type="email" class="form-control" id="email" required placeholder="juan@email.com">
                </div>
                <div class="col-12">
                  <label class="form-label small fw-semibold">Teléfono</label>
                  <input type="tel" class="form-control" id="phone" required placeholder="+51 999 888 777">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h5><i class="fas fa-map-marker-alt me-2 text-muted"></i>Dirección de envío</h5>
              <div class="row g-3">
                <div class="col-12">
                  <label class="form-label small fw-semibold">Dirección</label>
                  <input type="text" class="form-control" id="address" required placeholder="Av. Principal 123">
                </div>
                <div class="col-sm-4">
                  <label class="form-label small fw-semibold">Ciudad</label>
                  <input type="text" class="form-control" id="city" required placeholder="Lima">
                </div>
                <div class="col-sm-4">
                  <label class="form-label small fw-semibold">País</label>
                  <select class="form-select" id="country">
                    <option value="PE">Perú</option>
                    <option value="MX">México</option>
                    <option value="CO">Colombia</option>
                    <option value="CL">Chile</option>
                    <option value="AR">Argentina</option>
                    <option value="ES">España</option>
                  </select>
                </div>
                <div class="col-sm-4">
                  <label class="form-label small fw-semibold">Código postal</label>
                  <input type="text" class="form-control" id="zip" required placeholder="15001">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h5><i class="fas fa-credit-card me-2 text-muted"></i>Método de pago</h5>
              <label class="payment-option selected">
                <input type="radio" name="payment" value="card" checked>
                <i class="fas fa-credit-card fa-lg"></i>
                <div><strong>Tarjeta de crédito/débito</strong><br><small class="text-muted">Visa, Mastercard, Amex</small></div>
              </label>
              <label class="payment-option">
                <input type="radio" name="payment" value="paypal">
                <i class="fab fa-paypal fa-lg"></i>
                <div><strong>PayPal</strong><br><small class="text-muted">Pago seguro online</small></div>
              </label>
              <label class="payment-option">
                <input type="radio" name="payment" value="transfer">
                <i class="fas fa-university fa-lg"></i>
                <div><strong>Transferencia bancaria</strong><br><small class="text-muted">Depósito directo</small></div>
              </label>
            </div>

            <button type="submit" class="btn btn-outline-light rounded-pill w-100 py-3 mt-3">
              <i class="fas fa-lock me-2"></i>Confirmar pedido — ${SD.formatPrice(state.total)}
            </button>
          </form>
        </div>

        <div class="col-lg-5">
          <div class="summary-card">
            <h5 class="fw-semibold mb-3">Resumen del pedido</h5>
            ${state.items.map(item => {
              const p = item.product;
              const imgChk = p.image
                ? `<img src="${p.image}" alt="${p.name}" style="width:50px;height:50px;object-fit:contain;border-radius:8px;">`
                : `<div style="width:45px;height:45px;background:var(--bg-elevated);border-radius:10px;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas ${p.icon}"></i></div>`;
              return `
                <div class="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                  ${imgChk}
                  <div class="flex-grow-1">
                    <div class="fw-semibold small">${p.name}</div>
                    <small class="text-muted">${item.quantity} × ${SD.formatPrice(p.price)}</small>
                  </div>
                  <div class="fw-semibold">${SD.formatPrice(item.subtotal)}</div>
                </div>
              `;
            }).join('')}
            <div class="summary-row"><span>Subtotal</span><span>${SD.formatPrice(state.subtotal)}</span></div>
            <div class="summary-row text-success"><span>Descuento</span><span>-${SD.formatPrice(state.discount)}</span></div>
            <div class="summary-row"><span>Impuestos</span><span>${SD.formatPrice(state.tax)}</span></div>
            <div class="summary-row"><span>Envío</span><span class="text-success">Gratis</span></div>
            <div class="summary-row total"><span>Total</span><span>${SD.formatPrice(state.total)}</span></div>
          </div>
        </div>
      </div>
    `;

    /* Payment option selection */
    container.querySelectorAll('.payment-option').forEach(el => {
      el.addEventListener('click', () => {
        container.querySelectorAll('.payment-option').forEach(e => e.classList.remove('selected'));
        el.classList.add('selected');
        el.querySelector('input[type="radio"]').checked = true;
      });
    });

    /* Form submit */
    document.getElementById('checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();

      const form = e.target;
      const requiredFields = form.querySelectorAll('[required]');
      let valid = true;
      requiredFields.forEach(f => { if (!f.value.trim()) { f.classList.add('is-invalid'); valid = false; } else f.classList.remove('is-invalid'); });
      if (!valid) return Swal.fire({ icon: 'error', title: 'Campos requeridos', text: 'Completa todos los campos.', confirmButtonColor: '#6c5ce7' });

      Swal.fire({
        title: '¿Confirmar pedido?',
        html: `<p>Tu pedido será procesado por <strong>${SD.formatPrice(state.total)}</strong></p>`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#6c5ce7',
        cancelButtonColor: '#6c757d',
        confirmButtonText: '<i class="fas fa-check me-1"></i>Confirmar',
        cancelButtonText: 'Cancelar'
      }).then(result => {
        if (!result.isConfirmed) return;

        /* Save order to sessionStorage for confirmation page */
        const orderNumber = 'iTECH-' + String(Date.now()).slice(-6);
        const order = {
          orderNumber,
          items: state.items.map(item => ({ product: item.product, quantity: item.quantity, subtotal: item.subtotal })),
          subtotal: state.subtotal,
          discount: state.discount,
          tax: state.tax,
          total: state.total,
          date: new Date().toISOString(),
          customer: {
            name: document.getElementById('firstName').value + ' ' + document.getElementById('lastName').value,
            email: document.getElementById('email').value,
          }
        };
        sessionStorage.setItem('last_order', JSON.stringify(order));

        Swal.fire({
          title: '¡Pedido exitoso!',
          html: `<p>Tu pedido <strong>${orderNumber}</strong> ha sido confirmado.</p><p class="text-muted">Recibirás un correo con los detalles.</p>`,
          icon: 'success',
          confirmButtonColor: '#6c5ce7',
          confirmButtonText: 'Ver confirmación'
        }).then(() => {
          window.location.href = 'order-confirmation.html';
        });
      });
    });
  }

  /* Scroll indicator */
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollIndicator.style.width = docHeight > 0 ? (scrollTop / docHeight) * 100 + '%' : '0%';
  });

  render();

})();
