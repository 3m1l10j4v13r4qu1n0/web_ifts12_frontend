import { type CSSProperties, useEffect, useId, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { movimientoReducido } from './Kit';

/**
 * Cambio de página suave (16/11, «que sea una caricia»): unas pocas líneas muy finas, casi
 * transparentes, cruzan la pantalla despacio —unas de izquierda a derecha y otras al revés—
 * mientras la página nueva aparece con un fundido leve. No tapa nada, no frena la navegación
 * y no recibe clics. No se muestra al entrar al sitio ni con «reducir movimiento».
 */

const ANCHO = 1440;
const ALTO = 900;
const DURACION_MS = 2600;

/** Curva suave (Catmull-Rom → Bézier). */
function curva(y: (x: number) => number, invertida: boolean): string {
  const paso = 120;
  let puntos: [number, number][] = [];
  for (let x = -2 * paso; x <= ANCHO + 2 * paso; x += paso) puntos.push([x, y(x)]);
  if (invertida) puntos = puntos.reverse();
  let d = `M${puntos[1][0]} ${puntos[1][1].toFixed(1)}`;
  for (let i = 1; i < puntos.length - 2; i++) {
    const [x0, y0] = puntos[i - 1];
    const [x1, y1] = puntos[i];
    const [x2, y2] = puntos[i + 1];
    const [x3, y3] = puntos[i + 2];
    d += `C${(x1 + (x2 - x0) / 6).toFixed(1)} ${(y1 + (y2 - y0) / 6).toFixed(1)} ${(x2 - (x3 - x1) / 6).toFixed(1)} ${(y2 - (y3 - y1) / 6).toFixed(1)} ${x2} ${y2.toFixed(1)}`;
  }
  return d;
}

/** Seis líneas en pares: cada par cruza en sentidos opuestos, a distinta altura y ritmo. */
const TRAZOS = [
  { base: 0.3, amp: 46, fase: 0.4, invertida: false, retraso: 0, dura: 2.2, ancho: 1.3 },
  { base: 0.36, amp: 38, fase: 2.1, invertida: true, retraso: 0.12, dura: 2.4, ancho: 1 },
  { base: 0.52, amp: 54, fase: 1.2, invertida: false, retraso: 0.08, dura: 2.3, ancho: 1.6 },
  { base: 0.58, amp: 42, fase: 3.3, invertida: true, retraso: 0.2, dura: 2.2, ancho: 1.1 },
  { base: 0.74, amp: 40, fase: 0.9, invertida: false, retraso: 0.16, dura: 2.4, ancho: 1 },
  { base: 0.8, amp: 34, fase: 2.7, invertida: true, retraso: 0.04, dura: 2.3, ancho: 1.3 },
].map((t) => ({
  ...t,
  d: curva((x) => {
    const u = (Math.PI * 2 * x) / ANCHO;
    return (
      ALTO * t.base + t.amp * Math.sin(u * 0.8 + t.fase) + t.amp * 0.3 * Math.sin(u * 1.9 - t.fase)
    );
  }, t.invertida),
}));

export function CariciaLineas() {
  const { pathname } = useLocation();
  const anterior = useRef(pathname);
  const [vuelta, setVuelta] = useState(0);
  const id = useId().replace(/:/g, '');

  useEffect(() => {
    if (anterior.current === pathname) return;
    anterior.current = pathname;
    if (movimientoReducido()) return;
    setVuelta((v) => v + 1);
    // La página nueva entra con un fundido leve, sin desaparecer nunca del todo.
    const contenido = document.getElementById('contenido');
    if (contenido && typeof contenido.animate === 'function') {
      contenido.animate(
        [
          { opacity: 0.25, transform: 'translateY(10px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 700, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)' },
      );
    }
    const fin = window.setTimeout(() => setVuelta(0), DURACION_MS + 400);
    return () => window.clearTimeout(fin);
  }, [pathname]);

  if (!vuelta) return null;

  return (
    <div key={vuelta} className="caricia" aria-hidden="true">
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${ANCHO} ${ALTO}`}
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={`cl-${id}`}
            x1="0"
            y1="0"
            x2={ANCHO}
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#8fd0f0" />
            <stop offset="0.5" stopColor="#4aa3d4" />
            <stop offset="1" stopColor="#2f61d6" />
          </linearGradient>
        </defs>
        {TRAZOS.map((t) => (
          <path
            key={t.d}
            className="caricia-trazo"
            d={t.d}
            pathLength={1}
            fill="none"
            stroke={`url(#cl-${id})`}
            strokeWidth={t.ancho}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={
              { animationDelay: `${t.retraso}s`, animationDuration: `${t.dura}s` } as CSSProperties
            }
          />
        ))}
      </svg>
    </div>
  );
}
