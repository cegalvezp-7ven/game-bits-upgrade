import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/pages/NotFound.css';

function NotFound() {
  const usuarioGuardado = localStorage.getItem('gamebites_user');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  const userEmail = usuario?.email || 'guest';
  const nombreJugador = usuario?.name?.trim() || 'Steve';

  const seenKey = `gamebites_404_seen_${userEmail}`;
  const ogKey = `gamebites_404_og_${userEmail}`;

  const [yaVisto, setYaVisto] = useState(() => localStorage.getItem(seenKey) === 'true');
  const [tieneOg, setTieneOg] = useState(() => localStorage.getItem(ogKey) === 'true');

  // Sortea UNA vez al entrar a la ruta 404 (15% OG, 85% común)
  const [cinematica] = useState(() => {
    const esOg = Math.random() < 0.15;
    return {
      src: esOg ? '/videos/steve-death.mp4' : '/videos/steve-death2.mp4',
      esOg,
    };
  });

  // Se reproduce automáticamente si es su primera vez en el 404 O si le acaba de tocar el OG
  const [mostrandoVideo, setMostrandoVideo] = useState(() => {
    const vistoAntes = localStorage.getItem(seenKey) === 'true';
    return !vistoAntes || cinematica.esOg;
  });

  const finalizarCinematica = () => {
    localStorage.setItem(seenKey, 'true');
    setYaVisto(true);

    if (cinematica.esOg) {
      localStorage.setItem(ogKey, 'true');
      setTieneOg(true);
    }

    setMostrandoVideo(false);
  };

  const repetirCinematica = () => {
    setMostrandoVideo(true);
  };

  if (mostrandoVideo) {
    return (
      <div className="notfound-cinematic-overlay">
        <video
          className="notfound-cinematic-video"
          src={cinematica.src}
          autoPlay
          muted
          playsInline
          onEnded={finalizarCinematica}
          onError={finalizarCinematica}
        />
        <button
          type="button"
          className="notfound-skip-btn"
          onClick={finalizarCinematica}
        >
          Saltar ⏭
        </button>
      </div>
    );
  }

  return (
    <main className="notfound-container">
      <span className="notfound-code">ERROR 404</span>
      <h1 className="notfound-title">You Died!</h1>
      <p className="notfound-death-msg">
        {nombreJugador} was blown up by Creeper
      </p>

      <div className="notfound-actions">
        <Link to="/" className="mc-btn mc-btn-primary">
          Respawn
        </Link>
        <button
          type="button"
          className="mc-btn mc-btn-secondary"
          onClick={repetirCinematica}
        >
          Replay Cinematic
        </button>
      </div>

      {tieneOg ? (
        <span
          className="notfound-badge"
          style={{ color: '#facc15', textShadow: '1px 1px 0px #000000' }}
        >
          👑 Easter Egg OG {usuario?.name ? `por ${usuario.name}` : ''} (Reliquia 2012)
        </span>
      ) : (
        <span className="notfound-badge">
          🏆 Easter Egg {usuario?.name ? `por ${usuario.name}` : ''}
        </span>
      )}
    </main>
  );
}

export default NotFound;