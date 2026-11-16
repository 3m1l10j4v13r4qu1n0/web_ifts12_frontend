/**
 * Esquema de ubicación del IFTS N.º 12 (Misiones 26, Once). Reemplaza al SVG suelto, que se
 * veía tosco: textos encimados y tipografías que no cargaban dentro de una imagen.
 *
 * Es un esquema orientativo, no un mapa a escala (norte arriba). Av. Rivadavia corre de este a
 * oeste; Av. Pueyrredón se llama Av. Jujuy al sur de Rivadavia. Al oeste de Pueyrredón están la
 * Estación Once (al norte de Bartolomé Mitre) y, debajo, Plaza Miserere (entre Mitre y
 * Rivadavia). El instituto está en Misiones, una cuadra al este de Jujuy, apenas al sur de
 * Rivadavia: a cuadra y media de la plaza (confirmado el 16/11). Subte A bajo Rivadavia
 * (Plaza Miserere y Alberti) y H bajo Pueyrredón (Once).
 */

const ANCHO = 420;
const ALTO = 300;

const MITRE = 74;
const RIVADAVIA = 164;
const YRIGOYEN = 250;
const PUEYRREDON = 104;
const MISIONES = 204;
const SAAVEDRA = 298;
const ALBERTI = 392;

const HORIZONTALES = [
  { y: MITRE, avenida: false },
  { y: RIVADAVIA, avenida: true },
  { y: YRIGOYEN, avenida: false },
];
const VERTICALES = [
  { x: PUEYRREDON, avenida: true },
  { x: MISIONES, avenida: false },
  { x: SAAVEDRA, avenida: false },
  { x: ALBERTI, avenida: false },
];

type Manzana = { x: number; y: number; w: number; h: number; clave: string };

/** Manzanas entre las calles, con calles más anchas en las avenidas. */
function manzanas(): Manzana[] {
  const xs = [-20, ...VERTICALES.map((v) => v.x), ANCHO + 20];
  const ys = [-20, ...HORIZONTALES.map((h) => h.y), ALTO + 20];
  const media = (avenida: boolean) => (avenida ? 9 : 6);
  const lista: Manzana[] = [];
  for (let i = 0; i < xs.length - 1; i++) {
    for (let j = 0; j < ys.length - 1; j++) {
      const x0 = i === 0 ? 0 : media(VERTICALES[i - 1].avenida);
      const x1 = i === xs.length - 2 ? 0 : media(VERTICALES[i].avenida);
      const y0 = j === 0 ? 0 : media(HORIZONTALES[j - 1].avenida);
      const y1 = j === ys.length - 2 ? 0 : media(HORIZONTALES[j].avenida);
      lista.push({
        x: xs[i] + x0,
        y: ys[j] + y0,
        w: xs[i + 1] - xs[i] - x0 - x1,
        h: ys[j + 1] - ys[j] - y0 - y1,
        clave: `${i}-${j}`,
      });
    }
  }
  return lista;
}

const MANZANAS = manzanas();
// Al oeste de Pueyrredón: la estación arriba de Mitre y la plaza entre Mitre y Rivadavia.
const ESTACION = MANZANAS.find((m) => m.clave === '0-0') as Manzana;
const PLAZA = MANZANAS.find((m) => m.clave === '0-1') as Manzana;
const COMUNES = MANZANAS.filter((m) => m !== ESTACION && m !== PLAZA);

export function MapaOnce() {
  const plazaCentroX = (Math.max(PLAZA.x, 0) + PLAZA.x + PLAZA.w) / 2;
  return (
    <svg
      className="mapa-once"
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      role="img"
      aria-label="Esquema de ubicación: el IFTS N.º 12 está en Misiones 26, a metros de Av. Rivadavia y a una cuadra y media de Plaza Miserere y la Estación Once. Subte A: estaciones Plaza Miserere y Alberti. Subte H: estación Once."
    >
      <rect width={ANCHO} height={ALTO} className="mo-fondo" />

      {COMUNES.map((m) => (
        <rect
          key={m.clave}
          x={m.x}
          y={m.y}
          width={m.w}
          height={m.h}
          rx={7}
          className="mo-manzana"
        />
      ))}

      {/* Estación Once (ferrocarril Sarmiento) */}
      <rect
        x={ESTACION.x}
        y={ESTACION.y}
        width={ESTACION.w}
        height={ESTACION.h}
        rx={7}
        className="mo-estacion"
      />
      {[12, 24, 36, 48, 60, 72, 84].map((x) => (
        <line key={x} x1={x} y1={4} x2={x} y2={30} className="mo-via" />
      ))}
      <text x={plazaCentroX} y={54} className="mo-rotulo-lugar">
        ESTACIÓN ONCE
      </text>

      {/* Plaza Miserere */}
      <rect x={PLAZA.x} y={PLAZA.y} width={PLAZA.w} height={PLAZA.h} rx={9} className="mo-plaza" />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <circle
          key={k}
          cx={14 + (k % 3) * 34}
          cy={PLAZA.y + 14 + Math.floor(k / 3) * (PLAZA.h - 28)}
          r={4.5}
          className="mo-arbol"
        />
      ))}
      <text
        x={plazaCentroX}
        y={PLAZA.y + PLAZA.h / 2 - 2}
        className="mo-rotulo-lugar mo-rotulo-plaza"
      >
        PLAZA
      </text>
      <text
        x={plazaCentroX}
        y={PLAZA.y + PLAZA.h / 2 + 9}
        className="mo-rotulo-lugar mo-rotulo-plaza"
      >
        MISERERE
      </text>

      {/* Ejes de las avenidas y líneas de subte */}
      <line x1={0} y1={RIVADAVIA} x2={ANCHO} y2={RIVADAVIA} className="mo-eje" />
      <line x1={PUEYRREDON} y1={0} x2={PUEYRREDON} y2={ALTO} className="mo-eje" />
      <line x1={0} y1={RIVADAVIA} x2={ANCHO} y2={RIVADAVIA} className="mo-subte-a" />
      <line x1={PUEYRREDON} y1={0} x2={PUEYRREDON} y2={ALTO} className="mo-subte-h" />

      {/* Nombres de calles */}
      <text x={300} y={RIVADAVIA - 11} className="mo-calle mo-avenida">
        AV. RIVADAVIA
      </text>
      <text x={300} y={MITRE - 9} className="mo-calle">
        BARTOLOMÉ MITRE
      </text>
      <text x={162} y={YRIGOYEN - 9} className="mo-calle">
        HIPÓLITO YRIGOYEN
      </text>
      <text
        transform={`translate(${PUEYRREDON + 15} 60) rotate(-90)`}
        className="mo-calle mo-avenida"
      >
        AV. PUEYRREDÓN
      </text>
      <text
        transform={`translate(${PUEYRREDON + 15} 203) rotate(-90)`}
        className="mo-calle mo-avenida"
      >
        AV. JUJUY
      </text>
      <text
        transform={`translate(${MISIONES - 5} 292) rotate(-90)`}
        className="mo-calle mo-inicio mo-misiones"
      >
        MISIONES
      </text>
      <text transform={`translate(${SAAVEDRA - 5} 292) rotate(-90)`} className="mo-calle mo-inicio">
        SAAVEDRA
      </text>
      <text transform={`translate(${ALBERTI - 5} 292) rotate(-90)`} className="mo-calle mo-inicio">
        ALBERTI
      </text>

      {/* Estaciones de subte */}
      <circle cx={48} cy={RIVADAVIA} r={8.5} className="mo-insignia-a" />
      <text x={48} y={RIVADAVIA + 3.5} className="mo-letra">
        A
      </text>
      <circle cx={ALBERTI} cy={RIVADAVIA} r={8.5} className="mo-insignia-a" />
      <text x={ALBERTI} y={RIVADAVIA + 3.5} className="mo-letra">
        A
      </text>
      <circle cx={PUEYRREDON} cy={118} r={8.5} className="mo-insignia-h" />
      <text x={PUEYRREDON} y={121.5} className="mo-letra mo-letra-h">
        H
      </text>
      <text x={48} y={RIVADAVIA + 21} className="mo-estacion-subte">
        Plaza Miserere
      </text>
      <text x={414} y={RIVADAVIA + 21} className="mo-estacion-subte mo-fin">
        Alberti
      </text>
      <text x={PUEYRREDON + 13} y={121.5} className="mo-estacion-subte mo-inicio">
        Once
      </text>

      {/* IFTS N.º 12: Misiones 26, apenas al sur de Rivadavia */}
      <circle cx={MISIONES} cy={RIVADAVIA + 26} r={10} className="mo-pulso pulse" />
      <g className="mo-pin pin">
        <path
          d={`M${MISIONES} ${RIVADAVIA + 28}c0 0-13-12-13-22a13 13 0 0 1 26 0c0 10-13 22-13 22Z`}
          className="mo-pin-cuerpo"
        />
        <circle cx={MISIONES} cy={RIVADAVIA + 6} r={4.6} className="mo-pin-centro" />
      </g>
      <g className="mo-tarjeta">
        <rect x={222} y={RIVADAVIA + 28} width={132} height={42} rx={11} />
        <text x={288} y={RIVADAVIA + 46} className="mo-tarjeta-titulo">
          IFTS N.º 12
        </text>
        <text x={288} y={RIVADAVIA + 61} className="mo-tarjeta-dato">
          Misiones 26
        </text>
      </g>

      <text x={ANCHO - 8} y={14} className="mo-nota">
        Esquema orientativo
      </text>
    </svg>
  );
}
