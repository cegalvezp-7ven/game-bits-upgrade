import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProductos } from '../services/api';
import Hero from '../components/organisms/Hero';
import SectionHeading from '../components/molecules/SectionHeading';
import ProductGrid from '../components/organisms/ProductGrid';
import LoadingScreen from '../components/molecules/LoadingScreen';
import '../styles/pages/Home.css';

function Home() {
  const [destacados, setDestacados] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarDestacados = async () => {
      try {
        const data = await getProductos();
        setDestacados(data.slice(0, 4));
      } catch (err) {
        console.error('Error al cargar destacados:', err);
      } finally {
        setCargando(false);
      }
    };

    cargarDestacados();
  }, []);

  return (
    <main className="home-page">
      <Hero />

      <section className="home-featured">
        <SectionHeading
          eyebrow="SELECCIÓN ESPECIAL"
          title="Productos destacados"
          subtitle="Descubre los favoritos de nuestro universo gamer."
          actionTo="/products"
          actionText="Ver todos →"
        />

        {cargando ? (
          <LoadingScreen message="Cargando favoritos" />
        ) : (
          <ProductGrid products={destacados} />
        )}
      </section>

      <section className="home-collections">
        <div>
          <span className="home-section-label">PARA COLECCIONAR</span>
          <h2>Más que chocolate. Una experiencia gamer.</h2>
          <p>
            Explora nuestras cajas coleccionables, ediciones especiales
            y creaciones inspiradas en tus juegos favoritos.
          </p>
        </div>

        <Link to="/products?tipo=box" className="home-cta">
          Descubrir colecciones →
        </Link>
      </section>
    </main>
  );
}

export default Home;