import { useEffect, useId, useRef, useState } from 'react';
import { movimientoReducido } from './Kit';

/**
 * Bienvenida del sitio (16/11): al abrir o recargar la web, un telón azul cubre la pantalla con
 * los logos del IFTS N.º 12 y de UPCN iluminados; espera a que las imágenes estén listas, los
 * deja ver unos segundos y después sube despacio, con un borde de líneas finas, y deja ver la web.
 *
 * Entre páginas no hay transición (pedido de Edith: el barrido le resultaba excesivo).
 * Con «reducir movimiento» no se muestra. Es decorativa: no se lee ni recibe clics.
 */

const ANCHO = 1440;
/** Tiempo con los logos ya encendidos, antes de que el telón se vaya. */
const PORTADA_MS = 3400;
/** Salida de la bienvenida: más lenta que el barrido entre páginas. */
const SALIDA_PORTADA_MS = 1000;
/** Si una imagen tarda, no se hace esperar más que esto para empezar. */
const ESPERA_IMAGENES_MS = 1500;
const IMAGENES_PORTADA = ['/img/diseno/caba.webp', '/img/diseno/upcn_blanco_hd.png'];

/** Curva suave (Catmull-Rom → Bézier) sobre puntos cada `paso` unidades. */
function curva(y: (x: number) => number, paso = 60): string {
  const puntos: [number, number][] = [];
  for (let x = -2 * paso; x <= ANCHO + 2 * paso; x += paso) puntos.push([x, y(x)]);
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

/** Borde inferior del telón: una curva tendida. */
const borde = (x: number) => {
  const t = (Math.PI * 2 * x) / ANCHO;
  return 104 + 30 * Math.sin(t * 0.85 + 2.3) + 8 * Math.sin(t * 2 + 0.7);
};
/**
 * Cinta de líneas que nace del borde: en un costado se pega a la curva y en el otro se abre
 * en abanico, y cada línea ondula apenas distinto, así se cruzan con suavidad.
 */
const LINEAS = Array.from({ length: 8 }, (_, i) => {
  const d = curva((x) => {
    const t = (Math.PI * 2 * x) / ANCHO;
    const abanico = 0.12 + 0.88 * (0.5 + 0.5 * Math.sin(t * 0.75 + 1.1));
    return borde(x) - 3 - (i + 1) * 11 * abanico + 5 * Math.sin(t * 1.6 + i * 0.6) * abanico;
  });
  return { d, ancho: 1.6 - i * 0.12, opacidad: 0.9 - i * 0.09 };
});
const FORMA = `${curva(borde)} L${ANCHO + 160} 140 L-160 140 Z`;

function portadaPendiente(): boolean {
  return typeof window !== 'undefined' && !movimientoReducido();
}

/** Resuelve cuando las imágenes de la bienvenida cargaron (o ante un error o demora). */
function imagenesListas(): Promise<void> {
  const cargas = IMAGENES_PORTADA.map(
    (src) =>
      new Promise<void>((listo) => {
        const img = new Image();
        img.onload = () => listo();
        img.onerror = () => listo();
        img.src = src;
        if (img.complete) listo();
      }),
  );
  const demora = new Promise<void>((listo) => window.setTimeout(listo, ESPERA_IMAGENES_MS));
  return Promise.race([Promise.all(cargas).then(() => undefined), demora]);
}

type Fase = 'quieto' | 'portada' | 'baja';

function Borde({ id, className }: { id: string; className: string }) {
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox={`0 0 ${ANCHO} 140`}
      preserveAspectRatio="none"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2={ANCHO} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8fd0f0" />
          <stop offset="0.5" stopColor="#4aa3d4" />
          <stop offset="1" stopColor="#2f61d6" />
        </linearGradient>
      </defs>
      {LINEAS.map((l) => (
        <path
          key={l.d}
          d={l.d}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={l.ancho}
          strokeOpacity={l.opacidad}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path d={FORMA} fill="currentColor" />
    </svg>
  );
}

export function BienvenidaLogos() {
  const [fase, setFase] = useState<Fase>(() => (portadaPendiente() ? 'portada' : 'quieto'));
  const [conLogos, setConLogos] = useState(fase === 'portada');
  const [encendido, setEncendido] = useState(false);
  const temporizadores = useRef<number[]>([]);
  const id = useId().replace(/:/g, '');

  const despues = (ms: number, accion: () => void) => {
    temporizadores.current.push(window.setTimeout(accion, ms));
  };

  // Bienvenida: cuando las imágenes están listas se encienden los logos; después el telón se va.
  // biome-ignore lint/correctness/useExhaustiveDependencies: corre una sola vez, al montar
  useEffect(() => {
    if (fase !== 'portada') return;
    let vigente = true;
    void imagenesListas().then(() => {
      if (!vigente) return;
      setEncendido(true);
      despues(PORTADA_MS, () => {
        setFase('baja');
        despues(SALIDA_PORTADA_MS + 60, () => {
          setFase('quieto');
          setConLogos(false);
        });
      });
    });
    return () => {
      vigente = false;
    };
  }, []);

  useEffect(() => {
    const lista = temporizadores.current;
    return () => {
      for (const t of lista) window.clearTimeout(t);
    };
  }, []);

  return (
    <div className={`telon telon-${fase}`} aria-hidden="true">
      <div className="telon-cuerpo">
        {conLogos && (
          <div className={`telon-logos${encendido ? ' telon-encendido' : ''}`}>
            <div className="telon-fila">
              <div className="telon-marca">
                <span className="telon-escudo">
                  <img src="/img/diseno/caba.webp" alt="" />
                </span>
                <span className="telon-nombre">
                  IFTS <b>12</b>
                </span>
              </div>
              <span className="telon-separador" />
              <img className="telon-upcn" src="/img/diseno/upcn_blanco_hd.png" alt="" />
            </div>
            <p className="telon-lema">Instituto de Formación Técnica Superior</p>
          </div>
        )}
        {conLogos && encendido && (
          <svg
            className="telon-trazos"
            aria-hidden="true"
            viewBox={`0 0 ${ANCHO} 140`}
            preserveAspectRatio="none"
            focusable="false"
          >
            {LINEAS.map((l, i) => (
              <path
                key={l.d}
                d={l.d}
                pathLength={1}
                fill="none"
                stroke={`url(#tb-${id})`}
                strokeWidth={l.ancho}
                strokeOpacity={l.opacidad}
                vectorEffect="non-scaling-stroke"
                style={{ animationDelay: `${0.25 + i * 0.07}s` }}
              />
            ))}
          </svg>
        )}
      </div>
      <Borde id={`tp-${id}`} className="telon-pie" />
    </div>
  );
}
