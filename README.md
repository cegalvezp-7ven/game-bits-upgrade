## ✨ Mejoras Recientes de UI/UX y Funcionalidades

### 🎨 Tema Dinámico de Administrador (Admin Theme)
* **Paleta Adaptativa Global:** Al iniciar sesión con una cuenta con rol de administrador, toda la tienda cambia automáticamente su paleta de colores de morado/neón a una estética azul/celeste (`admin-theme`) en encabezados, botones, tarjetas, barra de navegación y paneles de gestión.
* **Panel de Administración Completo:** Control de métricas de ventas, historial de pedidos, creación y eliminación de productos/boxes en tiempo real y bandeja de mensajes de contacto.

### ⏳ Pantallas de Carga Temáticas (Estilo GTA V / Rockstar)
* **Componente `LoadingScreen`:** Reemplazo de los textos planos de carga por una interfaz inspirada en pantallas de carga gamer, con barra de progreso dinámica hasta el 90%, spinner animado (morado para clientes, celeste para administradores) y tips rotativos.
* **Mensajes Exclusivos para Administradores:** Detección automática de sesión administrativa para mostrar consejos y mensajes temáticos exclusivos dentro de las pestañas de **Ventas**, **Catálogo** y **Mensajes**.
* **Sincronización con Servidor:** Integración de tiempos mínimos de carga mediante `Promise.all` para garantizar transiciones fluidas mientras despierta el servidor backend.

### 🖼️ Resiliencia y Manejo de Imágenes (Fallbacks)
* **Carga Segura de Recursos:** Implementación de manejadores `onError` en tarjetas de productos (`ProductCard`), vista de detalle (`ProductDetail`) y carrito de compras (`Carrito`) para redirigir automáticamente a `/images/placeholder.jpg` en caso de imágenes faltantes o enlaces rotos.

### 🕹️ Página 404 Temática de Minecraft
* **Experiencia Personalizada:** Página de error 404 ambientada en Minecraft con un *Easter Egg* interactivo al hacer clic en los elementos de la escena.

---

## 🚀 Ideas y Mejoras Proyectadas para el Examen

### 📦 Gestión de Inventario y Operaciones Admin
* **Edición de Productos (`PUT`/`PATCH`):** Permitir al administrador modificar precios, descripciones, categorías e imágenes de productos existentes sin necesidad de eliminarlos y volverlos a crear.
* **Control de Stock:** Descuento automático de unidades al confirmar una compra y etiquetas visuales de "Últimas unidades" o "Agotado" en el catálogo.
* **Estados de Pedido:** Seguimiento de órdenes para el administrador y el cliente (`Pendiente` → `En preparación` → `Enviado` → `Entregado`).

### 💳 Experiencia de Compra y Catálogo
* **Buscador y Ordenamiento:** Barra de búsqueda instantánea por nombre/descripción y filtros para ordenar por precio (menor a mayor / mayor a menor).
* **Historial de Compras del Cliente:** Vista de perfil donde cada usuario pueda revisar sus pedidos anteriores y repetir compras fácilmente.
* **Simulación de Pasarela de Pago:** Flujo de *checkout* con selección de método de pago y generación de comprobante/boleta resumen.

### 📊 Visualización de Datos
* **Gráficos en el Panel Admin:** Incorporación de gráficos simples en la pestaña de **Ventas** para visualizar ingresos y productos más vendidos.

---

## 🛠️ Mejoras Opcionales (Solo si se solicita en la pauta)
* **Seguridad Avanzada:** Implementación de autenticación con tokens JWT, expiración de sesión y encriptación de contraseñas (`BCrypt`) en el backend.
* **Pruebas Automatizadas:** Creación de tests unitarios para componentes clave (Vitest / React Testing Library) y pruebas de endpoints REST (JUnit).
