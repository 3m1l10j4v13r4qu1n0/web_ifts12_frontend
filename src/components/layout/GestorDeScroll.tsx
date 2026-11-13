import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function comportamiento(): ScrollBehavior {
  return typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

/**
 * Al navegar, vuelve al inicio de la página; si la URL trae un ancla (`#calendario-academico`),
 * la busca cuando el contenido termina de cargar (reintenta unos instantes).
 */
function GestorDeScroll() {
  const { pathname, hash } = useLocation();

  // biome-ignore lint/correctness/useExhaustiveDependencies: el cambio de ruta dispara el scroll
  useEffect(() => {
    if (typeof window.scrollTo !== 'function') return;
    if (hash === '') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }
    let intentos = 0;
    const id = decodeURIComponent(hash.slice(1));
    const buscar = window.setInterval(() => {
      const destino = document.getElementById(id);
      intentos += 1;
      if (destino !== null) {
        destino.scrollIntoView({ behavior: comportamiento(), block: 'start' });
        window.clearInterval(buscar);
      } else if (intentos > 20) {
        window.clearInterval(buscar);
      }
    }, 100);
    return () => window.clearInterval(buscar);
  }, [pathname, hash]);

  return null;
}

export default GestorDeScroll;
