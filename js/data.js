(() => {
  'use strict';

  window.STORE_DATA = {};

  const TAX_RATE = 0.18;

  const products = [
    { id: 1,  name: 'iPhone 16 Pro',        price: 1199, category: 'iphone',     stock: 12, desc: 'El más potente. Titanio y A18 Pro. Sistema de cámara Pro de 48 MP.', icon: 'fa-mobile-alt',     badge: 'Nuevo', image: 'assets/iphone16pro.jpg' },
    { id: 2,  name: 'iPhone 16',             price: 899,  category: 'iphone',     stock: 15, desc: 'Innovación a tu alcance. Chip A18 y cámara de 48 MP.',         icon: 'fa-mobile-alt',                                          image: 'assets/iphone16.jpg' },
    { id: 3,  name: 'iPhone 15',             price: 749,  category: 'iphone',     stock: 8,  desc: 'Excelente rendimiento. Diseño icónico con Dynamic Island.',   icon: 'fa-mobile-alt',                                          image: 'assets/iphone-15-finish-select-202309-6-1inch.jpg' },
    { id: 4,  name: 'MacBook Pro 16"',       price: 2499, category: 'mac',        stock: 6,  desc: 'Chip M3 Max. Hasta 22h de batería. Pantalla Liquid Retina XDR.', icon: 'fa-laptop',        badge: 'Pro',                 image: 'assets/macbook-pro-16-m3-max-silver.jpg' },
    { id: 5,  name: 'MacBook Air M3',        price: 1299, category: 'mac',        stock: 10, desc: 'Ultraligera. Potencia increíble. Chip M3 y 18h de batería.',     icon: 'fa-laptop',                                              image: 'assets/macbook-air-m3-midnight.jpg' },
    { id: 6,  name: 'Mac mini M4',           price: 799,  category: 'mac',        stock: 7,  desc: 'Más potencia. Más mini. Chip M4 con Neural Engine.',           icon: 'fa-desktop',      badge: 'Nuevo',                 image: 'assets/mac-mini-m4-silver.jpg' },
    { id: 7,  name: 'iMac M4',               price: 1599, category: 'mac',        stock: 4,  desc: 'Todo en uno. Colores vibrantes. Pantalla 24" 4.5K.',            icon: 'fa-desktop',                                              image: 'assets/imac-m4-blue.jpg' },
    { id: 8,  name: 'iPad Pro M4',           price: 1099, category: 'ipad',       stock: 9,  desc: 'Pantalla Ultra Retina XDR. Chip M4. Apple Pencil Pro.',         icon: 'fa-tablet-alt',   badge: 'Nuevo',                 image: 'assets/ipad-pro-m4-13inch-silver.jpg' },
    { id: 9,  name: 'iPad Air M2',           price: 699,  category: 'ipad',       stock: 11, desc: 'Versatilidad y rendimiento. Chip M2. Ideal para creativos.',      icon: 'fa-tablet-alt',                                           image: 'assets/ipad-air-m2-11inch-starlight.jpg' },
    { id: 10, name: 'iPad 10ª gen',          price: 449,  category: 'ipad',       stock: 14, desc: 'Perfecto para el día a día. Chip A14 Bionic.',                  icon: 'fa-tablet-alt',                                           image: 'assets/ipad-10th-gen-wifi-blue.jpg' },
    { id: 11, name: 'Apple Watch Ultra 2',   price: 799,  category: 'watch',      stock: 5,  desc: 'Resistente. Precisa. Aventurera. Caja de titanio.',             icon: 'fa-clock',        badge: 'Nuevo',                 image: 'assets/apple-watch-ultra-2.jpg' },
    { id: 12, name: 'Apple Watch Series 10', price: 499,  category: 'watch',      stock: 8,  desc: 'Salud y conexión. Sensor de temperatura y ECG.',                icon: 'fa-clock',                                                image: 'assets/apple-watch-series-10.jpg' },
    { id: 13, name: 'AirPods Pro 2',         price: 249,  category: 'audio',      stock: 20, desc: 'Cancelación activa de ruido. Audio adaptativo.',                icon: 'fa-headphones',   badge: 'Popular',               image: 'assets/airpods-pro-2-usb-c.jpg' },
    { id: 14, name: 'AirPods 4',             price: 179,  category: 'audio',      stock: 18, desc: 'Sonido envolvente personalizado. USB-C.',                      icon: 'fa-headphones',                                           image: 'assets/airpods-4.jpg' },
    { id: 15, name: 'AirPods Max',           price: 549,  category: 'audio',      stock: 3,  desc: 'Sonido de referencia. Cancelación activa de ruido.',            icon: 'fa-headphones',                                           image: 'assets/airpods-max-select-midnight-202409.jpg' },
    { id: 16, name: 'Vision Pro',            price: 3499, category: 'accesorios', stock: 2,  desc: 'Computación espacial. Apple Silicon. visionOS.',                icon: 'fa-vr-cardboard', badge: 'Nuevo',                     image: 'assets/apple-vision-pro.jpg' },
    { id: 17, name: 'AirTag',                price: 39,   category: 'accesorios', stock: 30, desc: 'No pierdas nada. Precisión milimétrica. Red de busqueda.',       icon: 'fa-tag',                                                  image: 'assets/airtag-1hr-2024.jpg' },
    { id: 18, name: 'Apple Pencil Pro',      price: 149,  category: 'accesorios', stock: 15, desc: 'Precisión milimétrica. Giro y presión. Carga inalámbrica.',     icon: 'fa-pencil-alt',   badge: 'Nuevo',                     image: 'assets/apple-pencil-pro-usb-c.jpg' },
    { id: 19, name: 'MagSafe Charger',       price: 49,   category: 'accesorios', stock: 22, desc: 'Carga inalámbrica rápida. Compatible con iPhone.',              icon: 'fa-bolt',                                                  image: 'assets/magsafe-charger.jpg' },
    { id: 20, name: 'Funda iPhone 16',       price: 59,   category: 'accesorios', stock: 25, desc: 'Protección con estilo. Silicona y microfibra.',                 icon: 'fa-shield-alt',                                           image: 'assets/iphone-16-silicone-case-black.jpg' },
  ];

  const categoryIcons = {
    iphone: 'fa-mobile-alt', mac: 'fa-laptop', ipad: 'fa-tablet-alt',
    watch: 'fa-clock', audio: 'fa-headphones', accesorios: 'fa-plug'
  };

  /* ===== CRITERIO 7: Map ===== */
  const categoryMap = new Map();
  const cats = [...new Set(products.map(p => p.category))];
  cats.forEach(c => categoryMap.set(c, products.filter(p => p.category === c)));
  categoryMap.set('all', [...products]);

  /* ===== CRITERIO 6: Clases con herencia ===== */
  class Product {
    constructor(d) {
      this.id = d.id; this.name = d.name; this.price = d.price;
      this.category = d.category; this.stock = d.stock; this.desc = d.desc;
      this.icon = d.icon; this.badge = d.badge || null; this.image = d.image || null;
    }
    getPriceWithTax() { return +(this.price * (1 + TAX_RATE)).toFixed(2); }
    getStockLabel() { return this.stock <= 0 ? 'Agotado' : this.stock <= 3 ? 'Pocas unidades' : this.stock <= 10 ? 'Disponible' : 'Stock completo'; }
    isAvailable() { return this.stock > 0; }
    static fromObject(o) { return new Product(o); }
  }

  class DiscountedProduct extends Product {
    constructor(d, rate = 0.05) { super(d); this.discountRate = rate; }
    getPriceWithTax() { return +(this.price * (1 - this.discountRate) * (1 + TAX_RATE)).toFixed(2); }
  }

  class BundleProduct extends Product {
    constructor(d, items = []) { super(d); this.bundledItems = items; }
    getPriceWithTax() {
      const total = this.bundledItems.reduce((s, i) => s + i.price, this.price);
      return +(total * (1 + TAX_RATE)).toFixed(2);
    }
  }

  Product.prototype.getPriceDisplay = function () { return '$' + this.price.toLocaleString('en-US'); };

  /* ===== CRITERIO 1: Valores, Tipos y Operadores ===== */
  function demoTypes() {
    const examples = [
      { label: 'String',  value: 'iTech Store',           type: typeof 'text' },
      { label: 'Number',  value: TAX_RATE,                type: typeof 1 },
      { label: 'Boolean', value: true,                    type: typeof true },
      { label: 'Object',  value: { a: 1 },                type: typeof {} },
      { label: 'Array',   value: [1, 2, 3],               type: typeof [] },
      { label: 'Undefined', value: undefined,             type: typeof undefined },
      { label: 'Symbol',  value: Symbol('id'),            type: typeof Symbol() },
      { label: 'BigInt',  value: 9007199254740991n,       type: typeof 1n },
    ];
    console.table(examples);
    return examples;
  }

  function applyDiscount(price = 0, discount = 0) {
    if (typeof price !== 'number' || typeof discount !== 'number') return 0;
    const afterDisc = price - price * discount;
    const extra = price > 1000 && discount > 0 ? 50 : 0;
    return afterDisc - extra;
  }

  /* ===== CRITERIO 2: Estructuras de Control ===== */
  function getCategoryLabel(c) {
    switch (c) {
      case 'iphone': return 'iPhone';
      case 'mac': return 'Mac';
      case 'ipad': return 'iPad';
      case 'watch': return 'Apple Watch';
      case 'audio': return 'Audio';
      case 'accesorios': return 'Accesorios';
      default: return 'Todos';
    }
  }

  function getStockStatus(stock) {
    if (stock <= 0) return 'agotado';
    if (stock <= 3) return 'pocas unidades';
    if (stock <= 10) return 'disponible';
    return 'stock completo';
  }

  function findProductById(id) {
    for (let i = 0; i < products.length; i++) if (products[i].id === id) return products[i];
    return null;
  }

  function findProductByIndex(id) {
    let i = 0;
    while (i < products.length) { if (products[i].id === id) return i; i++; }
    return -1;
  }

  function sumPrices(arr) {
    let total = 0, i = 0;
    do { total += arr[i].price; i++; } while (i < arr.length);
    return total;
  }

  function filterByPriceRange(min, max) {
    const r = [];
    for (const p of products) if (p.price >= min && p.price <= max) r.push(p);
    return r;
  }

  /* ===== CRITERIO 3: Funciones ===== */
  const formatPrice = (amount) => '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

  const filterByCategory = (cat) => cat === 'all' ? [...products] : products.filter(p => p.category === cat);

  function createProduct(name, price, category = 'accesorios', stock = 5) {
    return { id: Date.now(), name, price, category, stock, icon: categoryIcons[category] || 'fa-box', desc: '' };
  }

  function sumMultiplePrices(...prices) { return prices.reduce((a, b) => a + b, 0); }

  function calculateBulkDiscount(price, qty) {
    if (qty <= 1) return 0;
    return price * 0.02 + calculateBulkDiscount(price, qty - 1);
  }

  function createDiscountStrategy(threshold, rate) {
    return function (price) { return price >= threshold ? price * (1 - rate) : price; };
  }

  /* ===== CRITERIO 4: Métodos de Array ===== */
  function demoArrayMethods() {
    const names = products.map(p => p.name);
    const expensive = products.filter(p => p.price > 1000);
    const totalValue = products.reduce((s, p) => s + p.price * p.stock, 0);
    const found = products.find(p => p.id === 16);
    const anyWatch = products.some(p => p.category === 'watch');
    const allStocked = products.every(p => p.stock > 0);

    const [first, second, ...rest] = products;
    const { name, price } = products[0];
    const cloned = { ...products[0] };

    return { names, expensiveCount: expensive.length, totalValue, foundName: found?.name, anyWatch, allStocked, firstItem: first.name, restCount: rest.length };
  }

  /* ===== CRITERIO 7: Polimorfismo ===== */
  function demoPolymorphism() {
    const base = new Product({ id: 99, name: 'Base Product', price: 1000, category: 'accesorios', stock: 5, desc: '', icon: 'fa-box' });
    const disc = new DiscountedProduct({ id: 98, name: 'Discounted Product', price: 1000, category: 'accesorios', stock: 5, desc: '', icon: 'fa-box' }, 0.15);
    const bundle = new BundleProduct({ id: 97, name: 'Bundle', price: 1500, category: 'accesorios', stock: 3, desc: '', icon: 'fa-box' }, [{ name: 'A1', price: 200 }, { name: 'A2', price: 150 }]);
    return [base, disc, bundle].map(p => ({ name: p.name, priceWithTax: p.getPriceWithTax(), type: p.constructor.name }));
  }

  window.STORE_DATA = {
    products,
    categoryIcons,
    categoryMap,
    TAX_RATE,
    Product,
    DiscountedProduct,
    BundleProduct,
    demoTypes,
    applyDiscount,
    getCategoryLabel,
    getStockStatus,
    findProductById,
    findProductByIndex,
    sumPrices,
    filterByPriceRange,
    formatPrice,
    filterByCategory,
    createProduct,
    sumMultiplePrices,
    calculateBulkDiscount,
    createDiscountStrategy,
    demoArrayMethods,
    demoPolymorphism,
    categories: cats,
  };

})();
