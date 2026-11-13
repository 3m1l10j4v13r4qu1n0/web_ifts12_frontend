import { type ElementType, type ReactNode, useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/cn';

interface RevelarProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Retraso en ms para escalonar elementos de una misma fila. */
  retraso?: number;
}

function sinAnimacion(): boolean {
  return (
    typeof window === 'undefined' ||
    typeof window.IntersectionObserver !== 'function' ||
    (typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  );
}

/**
 * Aparición suave al entrar en pantalla (opacity/transform). Sin IntersectionObserver o con
 * movimiento reducido, el contenido se muestra directamente: nunca queda oculto.
 */
function Revelar({ children, className, as: Etiqueta = 'div', retraso = 0 }: RevelarProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(sinAnimacion);

  useEffect(() => {
    if (visible || ref.current === null) return;
    const observador = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((entrada) => entrada.isIntersecting)) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, [visible]);

  return (
    <Etiqueta
      ref={ref}
      className={cn('revelar', visible && 'revelar-visible', className)}
      style={retraso ? { transitionDelay: `${retraso}ms` } : undefined}
    >
      {children}
    </Etiqueta>
  );
}

export default Revelar;
