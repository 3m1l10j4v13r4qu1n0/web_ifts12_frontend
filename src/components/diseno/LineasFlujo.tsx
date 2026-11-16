import { useId } from 'react';

/**
 * Líneas de flujo: reemplazan a las ondas (pedido de Edith, 16/11/2026).
 *
 * Tres capas de líneas finas que se abren y se juntan como una cinta, con los colores
 * del diseño (celeste y azules; sin verde, pedido del 16/11). Cada capa se desplaza a distinta velocidad y
 * algunas líneas llevan un destello que las recorre. Las curvas se calculan una sola vez:
 * son periódicas (1440 unidades) para que el desplazamiento no tenga cortes.
 * Con «reducir movimiento» quedan quietas (diseno.css).
 */

const PERIODO = 1440;
const ALTO = 200;
const TAU = Math.PI * 2;

/** Curva suave (Catmull-Rom → Bézier) que pasa por los puntos de `y(x)` en dos períodos. */
function trazo(y: (x: number) => number, paso = 48): string {
  const puntos: [number, number][] = [];
  for (let x = -paso; x <= PERIODO * 2 + paso; x += paso) puntos.push([x, y(x)]);
  let d = `M${puntos[1][0]} ${puntos[1][1].toFixed(1)}`;
  for (let i = 1; i < puntos.length - 2; i++) {
    const [x0, y0] = puntos[i - 1];
    const [x1, y1] = puntos[i];
    const [x2, y2] = puntos[i + 1];
    const [x3, y3] = puntos[i + 2];
    const c1x = x1 + (x2 - x0) / 6;
    const c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6;
    const c2y = y2 - (y3 - y1) / 6;
    d += `C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2} ${y2.toFixed(1)}`;
  }
  return d;
}

interface Capa {
  lineas: number;
  base: number;
  separacion: number;
  amplitud: number;
  frecuencia: number;
  fase: number;
  giro: number;
}

/** Cinta de líneas: se abren y se cierran a lo largo del período, con una ondulación propia. */
function cinta({ lineas, base, separacion, amplitud, frecuencia, fase, giro }: Capa): string[] {
  return Array.from({ length: lineas }, (_, i) => {
    const centro = i - (lineas - 1) / 2;
    return trazo((x) => {
      const t = (TAU * x) / PERIODO;
      const apertura = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t + fase));
      return (
        base +
        centro * separacion * apertura +
        amplitud * Math.sin(frecuencia * t + fase + i * giro) +
        amplitud * 0.35 * Math.sin(2 * t - fase * 1.7)
      );
    });
  });
}

const BRISA = cinta({
  lineas: 6,
  base: 108,
  separacion: 16,
  amplitud: 44,
  frecuencia: 1,
  fase: 5.2,
  giro: 0.22,
});
const FONDO = cinta({
  lineas: 12,
  base: 122,
  separacion: 9,
  amplitud: 28,
  frecuencia: 2,
  fase: 0.6,
  giro: 0.1,
});
const MEDIO = cinta({
  lineas: 10,
  base: 126,
  separacion: 6.5,
  amplitud: 36,
  frecuencia: 1,
  fase: 2.4,
  giro: 0.14,
});
const FRENTE = cinta({
  lineas: 7,
  base: 132,
  separacion: 5,
  amplitud: 22,
  frecuencia: 3,
  fase: 4.1,
  giro: 0.08,
});

type Tono = 'claro' | 'oscuro';

const PALETA: Record<
  Tono,
  { brisa: string[]; fondo: string[]; medio: string[]; frente: string[]; luz: string }
> = {
  claro: {
    brisa: ['#cfe8f5', '#8fd0f0'],
    fondo: ['#8fd0f0', '#c6e7f6'],
    medio: ['#4aa3d4', '#2f61d6'],
    frente: ['#123d80', '#1d7aa3'],
    luz: '#2f9be0',
  },
  oscuro: {
    brisa: ['#1d7aa3', '#2f61d6'],
    fondo: ['#2f61d6', '#123d80'],
    medio: ['#4aa3d4', '#8fd0f0'],
    frente: ['#8fd0f0', '#cfe8f5'],
    luz: '#ffffff',
  },
};

function Degradado({ id, colores }: { id: string; colores: string[] }) {
  // Se repite en cada período para que el color también sea continuo al desplazarse.
  const [a, b] = colores;
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={PERIODO * 2} y2="0">
      {[a, b, a, b, a].map((color, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: paradas fijas del degradado
        <stop key={i} offset={i / 4} stopColor={color} />
      ))}
    </linearGradient>
  );
}

function Capa({
  trazos,
  degradado,
  grosor,
  opacidad,
  clase,
  luces,
  colorLuz,
}: {
  trazos: string[];
  degradado: string;
  grosor: number;
  opacidad: (i: number) => number;
  clase: string;
  luces?: number[];
  colorLuz?: string;
}) {
  return (
    <g className={`lf-capa ${clase}`}>
      {trazos.map((d, i) => (
        <path
          // biome-ignore lint/suspicious/noArrayIndexKey: trazos fijos calculados una vez
          key={i}
          d={d}
          fill="none"
          stroke={`url(#${degradado})`}
          strokeWidth={grosor}
          strokeLinecap="round"
          opacity={opacidad(i)}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      {luces?.map((i, n) => (
        <path
          key={`luz-${i}`}
          className="lf-luz"
          d={trazos[i]}
          fill="none"
          stroke={colorLuz}
          strokeWidth={grosor + 1.2}
          strokeLinecap="round"
          pathLength={1000}
          vectorEffect="non-scaling-stroke"
          style={{ animationDelay: `${-n * 3.1}s`, animationDuration: `${11 + n * 2.5}s` }}
        />
      ))}
    </g>
  );
}

/**
 * Banda decorativa de líneas. `posicion="abajo"` para el pie de los encabezados;
 * `tono="oscuro"` para el pie del sitio (fondo azul).
 */
export function LineasFlujo({
  tono = 'claro',
  className = '',
}: {
  tono?: Tono;
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const p = PALETA[tono];
  return (
    <div className={`lineas lineas-${tono} ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 ${PERIODO} ${ALTO}`}
        preserveAspectRatio="none"
        focusable="false"
        aria-hidden="true"
      >
        <defs>
          <Degradado id={`${id}-b`} colores={p.brisa} />
          <Degradado id={`${id}-f`} colores={p.fondo} />
          <Degradado id={`${id}-m`} colores={p.medio} />
          <Degradado id={`${id}-t`} colores={p.frente} />
        </defs>
        <Capa
          trazos={BRISA}
          degradado={`${id}-b`}
          grosor={1}
          clase="lf-brisa"
          opacidad={() => (tono === 'claro' ? 0.5 : 0.45)}
        />
        <Capa
          trazos={FONDO}
          degradado={`${id}-f`}
          grosor={1}
          clase="lf-fondo"
          opacidad={(i) => (tono === 'claro' ? 0.45 : 0.55) - Math.abs(i - 4) * 0.04}
        />
        <Capa
          trazos={MEDIO}
          degradado={`${id}-m`}
          grosor={1.25}
          clase="lf-medio"
          opacidad={(i) => (tono === 'claro' ? 0.55 : 0.7) - Math.abs(i - 3.5) * 0.05}
          luces={[1, 4, 8]}
          colorLuz={p.luz}
        />
        <Capa
          trazos={FRENTE}
          degradado={`${id}-t`}
          grosor={1.6}
          clase="lf-frente"
          opacidad={(i) => (tono === 'claro' ? 0.7 : 0.85) - Math.abs(i - 2.5) * 0.06}
          luces={[1, 5]}
          colorLuz={p.luz}
        />
      </svg>
    </div>
  );
}

export default LineasFlujo;
