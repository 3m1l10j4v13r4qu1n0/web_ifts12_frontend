import { cn } from '../../utils/cn';

interface OndasProps {
  /** Clase de color de relleno de la capa principal (ej. `text-white`, `text-fondo`). */
  className?: string;
  /** Anima las capas con un desplazamiento lento (se apaga con movimiento reducido). */
  animada?: boolean;
  /** Dibuja la ola hacia arriba (para el borde superior de un bloque). */
  invertida?: boolean;
}

const OLA = 'M 0 40 C 180 10 360 70 540 40 S 900 10 1080 40 S 1260 70 1440 40 V 80 H 0 Z';

/**
 * Divisor decorativo con ondas (referencia visual del artefacto). Es puramente decorativo
 * (`aria-hidden`) y usa `currentColor`, así hereda el color del bloque siguiente.
 */
function Ondas({ className, animada = false, invertida = false }: OndasProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none relative h-10 w-full overflow-hidden sm:h-14',
        invertida && 'rotate-180',
        className,
      )}
    >
      <svg
        className={cn(
          'absolute bottom-0 left-0 h-full w-[200%] opacity-40',
          animada && 'ola-capa ola-capa-lenta',
        )}
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
        focusable="false"
        aria-hidden="true"
      >
        <path d={OLA} fill="currentColor" />
        <path d={OLA} fill="currentColor" transform="translate(1440 0)" />
      </svg>
      <svg
        className={cn('absolute bottom-0 left-0 h-[80%] w-[200%]', animada && 'ola-capa')}
        viewBox="0 0 2880 80"
        preserveAspectRatio="none"
        focusable="false"
        aria-hidden="true"
      >
        <path d={OLA} fill="currentColor" transform="translate(-240 6)" />
        <path d={OLA} fill="currentColor" transform="translate(1200 6)" />
      </svg>
    </div>
  );
}

export default Ondas;
