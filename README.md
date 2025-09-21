# 🎸 GuitarLA

Aplicación de catálogo de guitarras con carrito de compras.  
Proyecto construido con **React + Vite**, usando hooks y estilos personalizados con **Bootstrap** y CSS.

---

## Funcionalidades

-  **Catálogo de guitarras**: listado con nombre, descripción, imagen y precio.
-  **Carrito interactivo**:
  - Agregar productos desde el catálogo.
  - Incrementar/decrementar cantidad de cada ítem.
  - Eliminar productos individualmente.
  - Vaciar carrito completo.
-  **Totales en tiempo real**:
  - Subtotales por producto.
  - Total general calculado automáticamente.
-  **Animaciones y UX mejorada**:
  - Feedback visual en botón al agregar (`✓ Añadido` con highlight verde).
  - Animación *bump* en el ícono del carrito al añadir desde el catálogo.
  - Badge rojo en el ícono mostrando **número de tipos de productos**.

---

  
---

##  Estructura del proyecto

```plaintext
src/
 ├─ components/
 │   ├─ Guitar.jsx       # Tarjeta individual de producto
 │   └─ Header.jsx       # Encabezado con carrito desplegable
 ├─ data/
 │   └─ db.js            # Base de datos local de guitarras
 ├─ App.jsx              # Lógica principal
 ├─ index.css            # Estilos globales + animaciones
 └─ main.jsx             # Punto de entrada con ReactDOM