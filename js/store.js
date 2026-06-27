(() => {
  'use strict';

  const STORAGE_KEY = 'itech_store_cart';

  /* ===== CRITERIO 5: Encapsulamiento con campos privados ===== */
  class CartItem {
    #product;
    #quantity;

    constructor(product, quantity = 1) {
      this.#product = { ...product };
      this.#quantity = Math.max(1, quantity);
    }

    get product() { return { ...this.#product }; }
    get quantity() { return this.#quantity; }
    set quantity(v) { if (v >= 0) this.#quantity = v; }
    get subtotal() { return this.#product.price * this.#quantity; }

    get subtotalWithDiscount() {
      return this.subtotal - window.STORE_DATA.calculateBulkDiscount(this.#product.price, this.#quantity);
    }

    increment(qty = 1) { this.#quantity += qty; }
    toJSON() { return { product: this.#product, quantity: this.#quantity }; }
  }

  /* ===== Store con persistencia localStorage ===== */
  class CartStore {
    #items;
    #listeners;

    constructor() {
      this.#items = new Map();
      this.#listeners = [];
      this.#load();
    }

    #load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          parsed.forEach(({ product, quantity }) => {
            this.#items.set(product.id, new CartItem(product, quantity));
          });
        }
      } catch { this.#items.clear(); }
    }

    #save() {
      const data = Array.from(this.#items.values()).map(item => item.toJSON());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      this.#notify();
    }

    #notify() {
      this.#listeners.forEach(fn => fn(this.getState()));
    }

    subscribe(fn) {
      this.#listeners.push(fn);
      return () => { this.#listeners = this.#listeners.filter(f => f !== fn); };
    }

    getState() {
      const items = Array.from(this.#items.values());
      const totalQty = items.reduce((s, i) => s + i.quantity, 0);
      const subtotal = items.reduce((s, i) => s + i.subtotal, 0);
      const discount = items.reduce((s, i) => s + (i.subtotal - i.subtotalWithDiscount), 0);
      const afterDiscount = subtotal - discount;
      const tax = afterDiscount * window.STORE_DATA.TAX_RATE;
      const total = afterDiscount + tax;
      return { items, totalQty, subtotal, discount, afterDiscount, tax, total };
    }

    addToCart(productId) {
      const product = window.STORE_DATA.findProductById(Number(productId));
      if (!product) return { ok: false, msg: 'Producto no encontrado' };
      if (product.stock <= 0) return { ok: false, msg: `${product.name} está agotado` };

      const item = this.#items.get(product.id);
      if (item) {
        if (item.quantity >= product.stock) return { ok: false, msg: `Stock máximo: ${product.stock} unidades` };
        item.increment(1);
      } else {
        this.#items.set(product.id, new CartItem(product, 1));
      }
      this.#save();
      return { ok: true, msg: `${product.name} agregado`, productName: product.name };
    }

    updateQty(id, delta) {
      if (!this.#items.has(id)) return;
      const item = this.#items.get(id);
      const newQty = item.quantity + delta;
      if (newQty <= 0) { this.#items.delete(id); }
      else {
        const product = window.STORE_DATA.findProductById(id);
        if (product && newQty > product.stock) return;
        item.quantity = newQty;
      }
      this.#save();
    }

    removeItem(id) {
      this.#items.delete(id);
      this.#save();
    }

    clear() {
      this.#items.clear();
      this.#save();
    }
  }

  window.CART_STORE = new CartStore();

})();
