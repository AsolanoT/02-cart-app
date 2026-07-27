# 🛒 CartApp — Carrito de Compras con React + Vite

Proyecto realizado como práctica de un curso de **Udemy**. Se trata de una aplicación de **carrito de compras (e‑commerce)** construida con **React** y **Vite**, en la que el usuario puede:

- Ver un **catálogo de productos**.
- **Agregar productos** al carrito (si el producto ya existe, se incrementa su cantidad en lugar de duplicarse).
- Ver el **carrito de compras** con el detalle de cada producto, cantidad y el total a pagar.
- **Eliminar productos** del carrito.
- Navegar entre las vistas (Catálogo / Carrito) usando rutas de React Router, manteniendo la app como una **SPA (Single Page Application)**.
- Conservar el contenido del carrito aunque se recargue la página, gracias al uso de `sessionStorage`.

---

## 📦 Instalación de dependencias

Además de las dependencias propias de un proyecto Vite + React, este proyecto instaló manualmente las siguientes librerías:

```bash
npm install react-icons
npm install react-router-dom
```

- **`react-icons`**: provee los íconos utilizados en la barra de navegación (`FaShoppingCart`, `FaHome`, `FaBox`, `FaUser`), evitando tener que crear o importar imágenes SVG manualmente.
- **`react-router-dom`**: permite manejar la navegación entre vistas (Catálogo y Carrito) sin recargar la página, definiendo rutas declarativas dentro de la aplicación (`Routes`, `Route`, `NavLink`, `useNavigate`, `Navigate`, `BrowserRouter`).

Para instalar el resto de dependencias del proyecto (React, Vite, etc.) y ejecutarlo localmente:

```bash
npm install
npm run dev
```

---

## 🗂️ Estructura del proyecto

```
src/
├── assets/                  # Recursos estáticos (imágenes, íconos por defecto de Vite/React)
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
│
├── components/               # Componentes visuales (presentacionales) de la app
│   ├── Navbar.jsx             # Barra de navegación superior
│   ├── CatalogView.jsx        # Vista que lista los productos del catálogo
│   ├── ProductCardView.jsx    # Tarjeta individual de un producto
│   └── CartView.jsx           # Vista del carrito de compras (tabla de items + total)
│
├── data/                     # Datos "mock" locales de la aplicación
│   └── products.js            # Arreglo con los productos disponibles (id, nombre, descripción, precio)
│
├── hooks/                     # Custom Hooks de React
│   └── useItemsCart.js         # Hook que centraliza toda la lógica del carrito (useReducer + useEffect)
│
├── reducer/                   # Lógica de estado global del carrito (patrón Reducer)
│   ├── itemsActions.js          # Constantes con los tipos de acciones del reducer
│   └── itemsReducer.js          # Función reducer: calcula el nuevo estado del carrito según la acción
│
├── routes/                    # Definición de rutas de la aplicación
│   └── CartRoutes.jsx           # Configuración de las rutas con react-router-dom
│
├── services/                  # Funciones de "negocio" / acceso a datos
│   └── productService.js        # Obtener productos, calcular el total del carrito, formatear precios
│
├── CartApp.jsx                # Componente raíz de la aplicación (arma Navbar + Routes)
└── main.jsx                   # Punto de entrada: monta CartApp dentro de BrowserRouter
```

### Explicación breve de cada carpeta

- **`assets/`**: contiene las imágenes y logos usados en la interfaz (por ejemplo la imagen `hero.png`, y los SVG por defecto que trae la plantilla de Vite/React).
- **`components/`**: agrupa los componentes reutilizables y de presentación de la interfaz. Aquí vive todo lo visual: la barra de navegación, la vista del catálogo, la tarjeta de producto y la vista del carrito.
- **`data/`**: contiene datos estáticos, en este caso el listado de productos disponibles, simulando lo que normalmente vendría de una API o base de datos.
- **`hooks/`**: contiene hooks personalizados. En este proyecto, `useItemsCart` encapsula toda la lógica del carrito (agregar, actualizar cantidad, eliminar y persistir en `sessionStorage`), de manera que los componentes visuales no necesitan conocer los detalles internos, solo consumir el hook.
- **`reducer/`**: implementa el patrón *reducer* de React (usado junto a `useReducer`). Separa las **acciones** (`itemsActions.js`, qué puede pasar) de la **lógica que calcula el nuevo estado** (`itemsReducer.js`, cómo cambia el carrito ante cada acción).
- **`routes/`**: define las rutas de la aplicación (`/catalog`, `/cart`, redirecciones) usando `react-router-dom`, separando la configuración de navegación del resto de la lógica.
- **`services/`**: contiene funciones puras relacionadas con los datos del negocio: obtener los productos (`getProducts`), calcular el total del carrito (`calculateTotal`) y formatear precios en formato colombiano (`formatPrice`).

---

## 🧩 Componentes utilizados

| Componente | Ubicación | Responsabilidad |
|---|---|---|
| `CartApp` | `src/CartApp.jsx` | Componente raíz. Consume el hook `useItemsCart` y arma la estructura general: `Navbar` + `CartRoutes`. |
| `Navbar` | `src/components/Navbar.jsx` | Barra de navegación superior con links a Home, Catálogo y Carrito, usando `NavLink` para resaltar la ruta activa e íconos de `react-icons`. |
| `CatalogView` | `src/components/CatalogView.jsx` | Obtiene los productos (vía `productService`) y renderiza una tarjeta (`ProductCardView`) por cada uno. |
| `ProductCardView` | `src/components/ProductCardView.jsx` | Representa un producto individual (nombre, descripción, precio) con un botón para agregarlo al carrito. Al agregarlo, redirige automáticamente a `/cart`. |
| `CartView` | `src/components/CartView.jsx` | Muestra el carrito en una tabla (producto, precio, cantidad, subtotal), calcula y muestra el total, y permite eliminar productos o volver al catálogo. |

---

## ⚛️ Conceptos de React utilizados

### `useState`

> **Definición:** `useState` es un Hook de React que permite agregar **estado local** a un componente funcional. Retorna un arreglo con dos elementos: el valor actual del estado y una función para actualizarlo. Cada vez que se actualiza el estado, React vuelve a renderizar el componente con el nuevo valor.

**Uso en el proyecto:**
- En `CatalogView.jsx`, el estado `products` guarda el listado de productos que se obtiene desde `productService` y se usa para renderizar las tarjetas del catálogo.
- En `CartView.jsx`, el estado `total` guarda el valor total calculado del carrito, para mostrarlo en el pie de la tabla.

### `useEffect`

> **Definición:** `useEffect` es un Hook de React que permite ejecutar **efectos secundarios** (side effects) dentro de un componente funcional, es decir, código que interactúa con algo fuera del ciclo de renderizado normal de React, como llamadas a servicios, suscripciones o manipulación del almacenamiento del navegador. Recibe una función y un arreglo de dependencias opcional que controla cuándo se vuelve a ejecutar ese efecto.

**Uso en el proyecto:**
- En `CatalogView.jsx`: al montar el componente (arreglo de dependencias vacío `[]`), se ejecuta `getProducts()` para cargar el listado de productos en el estado.
- En `CartView.jsx`: se recalcula el `total` del carrito cada vez que cambian los `items` recibidos por props.
- En `useItemsCart.js`: se sincroniza el estado del carrito con `sessionStorage` cada vez que `cartItems` cambia, para que el carrito se mantenga aunque se recargue la página.

### `useReducer`

> **Definición:** `useReducer` es un Hook de React alternativo a `useState`, recomendado cuando el estado es más complejo o sus transiciones dependen de distintas acciones. Recibe una función *reducer* (que calcula el nuevo estado a partir del estado actual y una acción) y un estado inicial, y retorna el estado actual junto con una función `dispatch` para enviar acciones que actualizan ese estado.

**Uso en el proyecto:**
- El hook personalizado `useItemsCart.js` usa `useReducer(itemsReducer, initialCartItems)` para manejar todo el estado del carrito de compras.
- Las acciones posibles están definidas en `itemsActions.js`: `AddProductCart`, `UpdateQuantityProductCart` y `DeleteProductCart`.
- La función `itemsReducer.js` recibe el estado actual (arreglo de items del carrito) y una acción, y retorna el nuevo estado:
  - Si el producto no existe en el carrito → lo agrega con cantidad `1`.
  - Si el producto ya existe → incrementa su cantidad.
  - Al eliminar → filtra el producto correspondiente fuera del arreglo.

Este patrón (Reducer) permite centralizar y ordenar toda la lógica de actualización del carrito en un solo lugar, en vez de tener múltiples `useState` dispersos y difíciles de mantener.

### Custom Hook: `useItemsCart`

Combina `useReducer` y `useEffect` para exponer una API sencilla al resto de la aplicación:

```js
const { cartItems, handlerAddProductCart, handlerDeleteProductCart } = useItemsCart();
```

De esta forma, `CartApp.jsx` no necesita conocer cómo funciona el reducer ni cómo se persiste en `sessionStorage`; simplemente usa el hook y pasa `cartItems` y los handlers a los componentes de rutas.

### React Router: navegación y rutas

- **`BrowserRouter`** (`main.jsx`): envuelve toda la aplicación y habilita el manejo de rutas basado en el historial del navegador.
- **`Routes` / `Route`** (`routes/CartRoutes.jsx`): definen las rutas disponibles:
  - `/catalog` → renderiza `CatalogView`.
  - `/cart` → renderiza `CartView`, o un mensaje de aviso si el carrito está vacío.
  - `/` → se redirige automáticamente al catálogo mediante `Navigate`.
- **`NavLink`** (`Navbar.jsx`): genera los enlaces de navegación y permite aplicar estilos distintos cuando la ruta está activa (`isActive`).
- **`useNavigate`** (`ProductCardView.jsx` y `CartView.jsx`): permite redirigir al usuario mediante código, por ejemplo, al agregar un producto se navega automáticamente a `/cart`, y desde el carrito se puede volver a `/catalog`.

---

## 📊 Diagrama de la estructura de la aplicación

```mermaid
flowchart TD
    main["main.jsx<br/>(BrowserRouter)"] --> app["CartApp.jsx"]

    app --> hook["useItemsCart (hook)"]
    app --> nav["Navbar.jsx"]
    app --> routes["CartRoutes.jsx"]

    hook --> reducer["itemsReducer.js<br/>+ itemsActions.js"]
    hook --> storage[("sessionStorage")]

    routes -->|"/catalog"| catalog["CatalogView.jsx"]
    routes -->|"/cart"| cart["CartView.jsx"]
    routes -->|"/"| redirect["Navigate → /catalog"]

    catalog --> service["productService.js"]
    service --> data["products.js"]
    catalog --> card["ProductCardView.jsx"]

    card -->|"handlerAddProductCart"| hook
    cart -->|"handlerDeleteProductCart"| hook
    card -->|"useNavigate → /cart"| routes
    cart -->|"useNavigate → /catalog"| routes
```

**Flujo general:**
1. `main.jsx` monta `CartApp` dentro de un `BrowserRouter`.
2. `CartApp` inicializa el carrito con el hook `useItemsCart` y renderiza el `Navbar` junto con las `CartRoutes`.
3. En `/catalog`, `CatalogView` obtiene los productos desde `productService` (que a su vez lee `products.js`) y los muestra mediante `ProductCardView`.
4. Al presionar "Agregar" en una tarjeta de producto, se dispara `handlerAddProductCart`, que despacha una acción al `itemsReducer` y navega automáticamente a `/cart`.
5. En `/cart`, `CartView` muestra los productos agregados, calcula el total con `calculateTotal` y permite eliminar productos (`handlerDeleteProductCart`) o volver al catálogo.
6. Cada cambio en el carrito se guarda en `sessionStorage`, por lo que el contenido persiste mientras dure la sesión del navegador.

---

## 🚀 Tecnologías y librerías

- [React](https://react.dev/) — Librería para construir interfaces de usuario.
- [Vite](https://vitejs.dev/) — Herramienta de build y servidor de desarrollo rápido.
- [react-router-dom](https://reactrouter.com/) — Enrutamiento y navegación en la SPA.
- [react-icons](https://react-icons.github.io/react-icons/) — Íconos usados en la barra de navegación.
- **Bootstrap** (clases como `container`, `row`, `card`, `table`, `btn`, `alert`) — utilizado para el diseño y estilos de la interfaz.