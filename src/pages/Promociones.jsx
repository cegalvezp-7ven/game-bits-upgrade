import { useState, useEffect, useMemo } from 'react';
import { getProductos } from '../services/api';
import ProductGrid from '../components/organisms/ProductGrid';
import LoadingScreen from '../components/molecules/LoadingScreen';
import '../styles/pages/Promociones.css';

function Promociones() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const cargarPromociones = async () => {
      try {
        setCargando(true);
        const data = await getProductos();
        setProductos(data);
        setError(null);
      } catch (err) {
        console.error('Error al cargar promociones:', err);
        setError('No se pudieron cargar las promociones desde el servidor.');
      } finally {
        setCargando(false);
      }
    };

    cargarPromociones();
  }, []);

  const productosPromocionales = useMemo(() => {
    return productos.filter((product) => product.type === 'box');
  }, [productos]);

  return (
    <main className="promociones-page">
      <section className="promociones-hero">
        <span className="promociones-eyebrow">PACKS & CAJAS COLECCIONABLES</span>
        <h1>Boxes & Promociones Gamer</h1>
        <p>
          Packs exclusivos, combos para jugar en pareja y cajas sorpresa
          coleccionables.
        </p>
      </section>

      <section className="promociones-catalog">
        {error ? (
          <p style={{ textAlign: 'center', padding: '2rem', color: '#ff6b6b' }}>
            {error}
          </p>
        ) : cargando ? (
          <LoadingScreen message="Cargando promociones" />
        ) : (
          <ProductGrid
            products={productosPromocionales}
            emptyMessage="No hay promociones disponibles en este momento."
          />
        )}
      </section>
    </main>
  );
}

export default Promociones;