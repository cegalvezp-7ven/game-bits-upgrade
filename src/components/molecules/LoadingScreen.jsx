import { useState, useEffect } from 'react';
import '../../styles/molecules/LoadingScreen.css';

const ROCKSTAR_TIPS = [
  'Cargando Leonida... o esperando a que despierte el servidor.',
  'Tip: Llegó antes tu pedido que el nuevo parche.',
  'Sincronizando sesión con los servidores de GameBits...',
  'Tip: El chocolate oscuro sube tu barra de resistencia al 100%.',
  'Estableciendo conexión segura con el catálogo...',
];

const ADMIN_TIPS = [
  'Accediendo a la bóveda central de GameBits HQ...',
  'Tip de Admin: Un buen stock de Bloques de Redstone mantiene feliz al servidor.',
  'Cargando centro de comando... sin trucos ni códigos de invencibilidad.',
  'Verificando credenciales de nivel 5 en Leonida...',
  'Tip de Admin: Recuerda revisar los pedidos pendientes antes del cierre de misión.',
];

function LoadingScreen({ message = 'Cargando sesión...', fullScreen = false }) {
  const usuarioGuardado = localStorage.getItem('gamebites_user');
  const usuario = usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
  const esAdmin =
    usuario?.role?.toUpperCase() === 'ADMIN' ||
    usuario?.rol?.toUpperCase() === 'ADMIN';

  const tipsActivos = esAdmin ? ADMIN_TIPS : ROCKSTAR_TIPS;

  const [tipIndex, setTipIndex] = useState(() =>
    Math.floor(Math.random() * tipsActivos.length)
  );
  const [porcentaje, setPorcentaje] = useState(12);

  useEffect(() => {
    const intervaloTip = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tipsActivos.length);
    }, 2800);

    const intervaloPorcentaje = setInterval(() => {
      setPorcentaje((prev) => {
        if (prev >= 90) return 90;
        const salto = Math.floor(Math.random() * 14) + 6;
        return Math.min(90, prev + salto);
      });
    }, 450);

    return () => {
      clearInterval(intervaloTip);
      clearInterval(intervaloPorcentaje);
    };
  }, [tipsActivos.length]);

  return (
    <div className={`gta-loading-wrapper ${fullScreen ? 'gta-loading-fullscreen' : ''}`}>
      <p className="gta-loading-tip">"{tipsActivos[tipIndex]}"</p>

      <div className="gta-status-row">
        <div className="gta-spinner-ring" aria-hidden="true"></div>
        <span className="gta-loading-title">
          {message} ({porcentaje}%)
        </span>
      </div>
    </div>
  );
}

export default LoadingScreen;