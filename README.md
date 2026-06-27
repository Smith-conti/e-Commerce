# iTech Store — Carrito de Compras E-commerce

Proyecto académico de una tienda de tecnología (productos Apple) con carrito de compras funcional en JavaScript vanilla. Implementa los 12 criterios de la rúbrica Consolidado-2.

## Tecnologías

- **HTML5** — estructura semántica
- **CSS3** — diseño responsive con variables, gradientes y animaciones
- **JavaScript (ES6+)** — lógica del carrito, DOM, localStorage, clases, Map, polimorfismo
- **Bootstrap 5.3** — layout, grid, navbar, formularios
- **FontAwesome 6** — iconografía
- **SweetAlert2** — diálogos de confirmación y notificaciones

## Estructura del Proyecto

```
/
├── index.html                 # Tienda (hero, categorías, grilla de productos, newsletter)
├── cart.html                  # Carrito de compras
├── product-detail.html        # Detalle de producto
├── checkout.html              # Pago y confirmación
├── order-confirmation.html    # Confirmación de pedido
├── Consolidado-2.pdf          # Rúbrica del proyecto
├── css/
│   └── style.css              # Estilos completos (modo claro, responsive)
├── js/
│   ├── data.js                # Catálogo de productos, clases, Map, funciones
│   ├── store.js               # Carrito con localStorage, #items privado
│   ├── utils.js               # Toast, navbar, tarjetas de producto, confirmación
│   ├── home.js                # Lógica de la página principal
│   ├── cart-page.js           # Lógica del carrito
│   ├── product-detail.js      # Lógica del detalle de producto
│   └── checkout.js            # Lógica del formulario de pago
└── assets/                    # Imágenes de productos y hero
```

## Funcionalidades (Criterios de la Rúbrica)

| Criterio | Implementación |
|----------|---------------|
| **Valores, tipos, operadores** | Precios, cantidades, descuentos, impuestos en `data.js` |
| **Estructuras de control** | `if/else`, `for`, `switch` en productos, stock, validaciones |
| **Funciones (flecha, recursiva, factory)** | Arrow functions, `calculateBulkDiscount` recursiva, `formatPrice` factory |
| **Objetos y arreglos** | Catálogo de productos como arreglo de objetos, métodos `map`, `filter`, `find` |
| **Encapsulación** | Campos privados `#items` en `CartStore`, getters `getState()` |
| **Clases / Prototipos** | Clase `Product`, `CartItem`, `CartStore` |
| **Map / Polimorfismo** | `Map` para items del carrito, polimorfismo con `getCategoryLabel` |
| **Eventos del DOM (focus/blur)** | Newsletter, búsqueda, filtros, selectores de cantidad |
| **Propagación de eventos** | Delegación en grilla de productos (`e.target.closest`) |
| **Temporizadores** | `setInterval` para rotación del hero, `setTimeout` para toasts |
| **LocalStorage** | Persistencia del carrito entre páginas |
| **SweetAlert2** | Confirmación al agregar/eliminar productos, vaciar carrito, checkout |

## Cómo usar

1. Abre `index.html` en un navegador (no requiere servidor)
2. Explora productos por categoría, busca por nombre, ordena por precio
3. Agrega productos al carrito — aparece diálogo para ir al carrito o seguir
4. En el carrito ajusta cantidades, aplica descuento por volumen, elimina productos
5. Finaliza la compra en el formulario de pago
6. Recibe confirmación del pedido

## Autor

Proyecto académico — Diseño Web, Unidad 3
