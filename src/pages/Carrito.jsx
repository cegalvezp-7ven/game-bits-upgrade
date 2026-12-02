import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Price from '../components/atoms/Price';
import LoadingScreen from '../components/molecules/LoadingScreen';
import { getProductos, crearPedido } from '../services/api';
import '../styles/pages/Carrito.css';

function Carrito() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [catalogo, setCatalogo] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [procesando, setProcesando] = useState(false);

  const placeholderImg = '/images/placeholder.jpg';

  useEffect(() => {
    const cartGuardado = localStorage.getItem('gamebites_cart');
    if (cartGuardado) {
      setCartItems(JSON.parse(cartGuardado));
    }

    const cargarProductos = async () => {
      try {
        const tiempoMinimo = new Promise((resolve) => setTimeout(resolve, 2500));
        const [data] = await Promise.all([getProductos(), tiempoMinimo]);
        setCatalogo(data);
      } catch (err) {
        console.error('Error al cargar productos del carrito:', err);
      } finally {
        setCargando(false);
      }
    };

    cargarProductos();
  }, []);

  const actualizarStorage = (nuevoCarrito) => {
    setCartItems(nuevoCarrito);
    localStorage.setItem('gamebites_cart', JSON.stringify(nuevoCarrito));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const itemsConDetalle = cartItems
    .map((item) => {
      const producto = catalogo.find((p) => p.id === item.id);
      return producto ? { ...producto, quantity: item.quantity } : null;
    })
    .filter(Boolean);

  const total = itemsConDetalle.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const modificarCantidad = (id, delta) => {
    const nuevoCarrito = cartItems
      .map((item) => {
        if (item.id === id) {
          const nuevaCantidad = item.quantity + delta;
          return nuevaCantidad > 0 ? { ...item, quantity: nuevaCantidad } : null;
        }
        return item;
      })
      .filter(Boolean);

    actualizarStorage(nuevoCarrito);
  };

  const eliminarProducto = (id) => {
    const nuevoCarrito = cartItems.filter((item) => item.id !== id);
    actualizarStorage(nuevoCarrito);
  };

  const procesarCompra = async () => {
    const usuarioGuardado = localStorage.getItem('gamebites_user');

    if (!usuarioGuardado) {
      alert('Debes iniciar sesión para realizar la compra.');
      navigate('/login');
      return;
    }

    if (itemsConDetalle.length === 0) {
      alert('Tu carrito está vacío.');
      return;
    }

    const usuario = JSON.parse(usuarioGuardado);
    setProcesando(true);

    try {
      const detalleTexto = itemsConDetalle
        .map((i) => `${i.name} (${i.quantity}x)`)
        .join(', ');

      const payloadPedido = {
        clienteEmail: usuario.email,
        detalleProductos: detalleTexto,
        total: Number(total),
      };

      const pedidoCreado = await crearPedido(payloadPedido);
      const numeroOrden = pedidoCreado.id || '';

      alert(`¡Gracias por tu compra, ${usuario.name || 'Gamer'}! Tu pedido #${numeroOrden} quedó registrado.`);
      actualizarStorage([]);
    } catch (err) {
      console.error(err);
      alert(`No se pudo completar el pedido: ${err.message}`);
    } finally {
      setProcesando(false);
    }
  };

  return (
    <main className="cart-page">
      <section className="cart-hero">
        <span className="cart-eyebrow">MI PEDIDO</span>
        <h1>Tu carrito</h1>
        <p>Revisa tus productos antes de finalizar la compra.</p>
      </section>

      <section className="cart-content">
        {cargando ? (
          <LoadingScreen message="Cargando sesión de compra" />
        ) : itemsConDetalle.length === 0 ? (
          <div className="cart-empty-card">
            <p>Tu carrito de compras está vacío en este momento.</p>
            <Link to="/products" className="cart-btn-secondary">
              Explorar productos →
            </Link>
          </div>
        ) : (
          <div className="cart-list">
            {itemsConDetalle.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <img
                    src={item.image || placeholderImg}
                    alt={item.name}
                    className="cart-item-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = placeholderImg;
                    }}
                  />
                  <div>
                    <h3>{item.name}</h3>
                    <Price amount={item.price} />
                  </div>
                </div>

                <div className="cart-item-controls">
                  <div className="quantity-selector">
                    <button type="button" onClick={() => modificarCantidad(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => modificarCantidad(item.id, 1)}>+</button>
                  </div>

                  <Price amount={item.price * item.quantity} className="cart-item-subtotal" />

                  <button
                    type="button"
                    className="cart-remove-btn"
                    onClick={() => eliminarProducto(item.id)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="cart-summary">
          <div className="cart-total-container">
            <span className="cart-total-label">Total a pagar:</span>
            <Price amount={total} className="cart-total-amount" />
          </div>

          <div className="cart-actions">
            <Link to="/products" className="cart-btn-outline">
              Continuar compra
            </Link>
            <button
              type="button"
              className="cart-btn-primary"
              onClick={procesarCompra}
              disabled={itemsConDetalle.length === 0 || procesando}
            >
              {procesando ? 'Procesando...' : 'Finalizar Compra'}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Carrito;