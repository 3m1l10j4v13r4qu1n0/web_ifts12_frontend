import { useEffect } from 'react';

/**
 * Efectos globales del diseño:
 * - Aparición al entrar en pantalla de `[data-r]` y `.split` (clase `in`). Sin
 *   IntersectionObserver o con movimiento reducido, el contenido se muestra directo:
 *   nunca queda oculto esperando una animación.
 * - Observa los cambios del DOM (rutas, datos que llegan de la API) para incluir los
 *   elementos nuevos.
 */
export function useEfectosDiseno() {
  useEffect(() => {
    const raiz = document.getElementById('root') ?? document.body;
    const reducido =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sinObservador = typeof IntersectionObserver !== 'function';
    const selector = '[data-r]:not(.in), .split:not(.in)';

    if (reducido || sinObservador) {
      const mostrar = () =>
        raiz.querySelectorAll(selector).forEach((el) => {
          el.classList.add('in');
        });
      mostrar();
      if (typeof MutationObserver !== 'function') return;
      const mutaciones = new MutationObserver(mostrar);
      mutaciones.observe(raiz, { childList: true, subtree: true });
      return () => mutaciones.disconnect();
    }

    const visibles = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('in');
            visibles.unobserve(entrada.target);
          }
        }),
      { threshold: 0.1, rootMargin: '0px 0px -5% 0px' },
    );
    const observarNuevos = () =>
      raiz.querySelectorAll(selector).forEach((el) => {
        visibles.observe(el);
      });
    observarNuevos();
    const mutaciones = new MutationObserver(observarNuevos);
    mutaciones.observe(raiz, { childList: true, subtree: true });
    // Seguridad: lo que quede sin revelar a los 2,5 s se muestra igual.
    const respaldo = window.setTimeout(() => {
      for (const el of raiz.querySelectorAll(selector)) el.classList.add('in');
    }, 2500);
    return () => {
      visibles.disconnect();
      mutaciones.disconnect();
      window.clearTimeout(respaldo);
    };
  }, []);
}
