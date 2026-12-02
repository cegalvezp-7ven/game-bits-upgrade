import { Link } from 'react-router-dom';
import Logo from '../atoms/Logo';
import '../../styles/organisms/Footer.css';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Logo />
          <p>
            Chocolates temáticos gamer elaborados artesanalmente para llevar tu experiencia al siguiente nivel.
          </p>
        </div>

        <div className="footer-links">
          <h4>Navegación</h4>
          <ul>
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/products">Productos</Link></li>
            <li><Link to="/promociones">Promociones</Link></li>
            <li><Link to="/nosotros">Nosotros</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contacto</h4>
          <p>📧 contacto@gamebites.cl</p>
          <p>📍 Santiago, Chile</p>
          <p>🎮 Envíos a todo el país</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} GameBites. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;