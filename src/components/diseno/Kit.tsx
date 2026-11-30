/**
 * Piezas del diseño aprobado (artefacto 1u1GBH5ZWPkSu9xuC9zLWX) portadas a React.
 * Reproducen el mismo marcado y las mismas clases de `src/styles/diseno.css`; los datos
 * llegan por props desde los servicios de la aplicación, nunca desde arrays fijos.
 */
import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icono from './Icono';
import { LineasFlujo } from './LineasFlujo';

type Estilo = CSSProperties & Record<`--${string}`, string | number>;

export const esExterno = (href: string) => /^https?:\/\//.test(href) || href.startsWith('mailto:');

export function movimientoReducido(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Desplaza hasta un id respetando prefers-reduced-motion. */
export function irA(id: string) {
  const destino = document.getElementById(id);
  if (destino === null) return;
  destino.scrollIntoView({ behavior: movimientoReducido() ? 'auto' : 'smooth', block: 'start' });
  if (!destino.hasAttribute('tabindex')) destino.setAttribute('tabindex', '-1');
  destino.focus({ preventScroll: true });
}

/** Enlace interno (React Router) o externo (pestaña nueva, con aviso para lectores). */
export function Enlace({
  href,
  className,
  style,
  children,
  etiqueta,
  ...resto
}: {
  href: string;
  className?: string;
  style?: Estilo;
  children: ReactNode;
  etiqueta?: string;
  'data-r'?: string;
} & Pick<
  React.HTMLAttributes<HTMLAnchorElement>,
  'onMouseEnter' | 'onMouseLeave' | 'onFocus' | 'onBlur'
>) {
  if (esExterno(href)) {
    return (
      <a
        href={href}
        className={className}
        style={style}
        aria-label={etiqueta}
        {...(href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        {...resto}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={href} className={className} style={style} aria-label={etiqueta} {...resto}>
      {children}
    </Link>
  );
}

export const Flecha = ({ externo = false }: { externo?: boolean }) => (
  <span className="ar">
    <Icono nombre={externo ? 'ext' : 'arrow'} tamano={14} grosor={2.5} />
  </span>
);

/**
 * Aviso breve al visitante para un contenido que todavía falta cargar (28/11/2026). No se usa
 * para lo que el administrador despublicó: eso simplemente no se muestra.
 */
export const PENDIENTE_CARGA = 'Información pendiente de carga.';

/** Estado pendiente honesto: dato que falta cargar. */
export const Pendiente = ({ children = 'Pendiente de carga' }: { children?: ReactNode }) => (
  <span className="tbd">{children}</span>
);

/** Título con palabras que suben al entrar (clase .split del diseño). */
export function Partido({
  texto,
  base = 0,
  paso = 0.06,
  conTextoAccesible = true,
}: {
  texto: string;
  base?: number;
  paso?: number;
  /** `false` cuando el título ya agrega su propio texto accesible completo. */
  conTextoAccesible?: boolean;
}) {
  const palabras = (
    <span aria-hidden="true">
      {texto.split(' ').map((palabra, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: palabras de un texto fijo
        <span key={i}>
          <span className="sw">
            <span style={{ '--d': `${(base + i * paso).toFixed(2)}s` } as Estilo}>{palabra}</span>
          </span>{' '}
        </span>
      ))}
    </span>
  );
  // Las palabras animadas van ocultas para lectores; el texto se lee entero, sin cortes.
  return conTextoAccesible ? (
    <>
      <span className="sr">{texto}</span>
      {palabras}
    </>
  ) : (
    palabras
  );
}

/** Banda decorativa inferior de los encabezados (antes ondas, ahora líneas de flujo). */
export function Ondas() {
  return <LineasFlujo />;
}

export type Miga = { etiqueta: string; href?: string };

/**
 * Ruta de navegación. La página actual no se muestra a la vista porque repetiría en chico el
 * título grande que está justo debajo (pedido del 25/11/2026); queda para lectores de
 * pantalla, con `aria-current`.
 */
export function Migas({ items }: { items: Miga[] }) {
  return (
    <nav className="crumbs" data-r="" aria-label="Ruta de navegación">
      <Link to="/">Inicio</Link>
      {items.map((miga) =>
        miga.href ? (
          <span key={miga.etiqueta} style={{ display: 'contents' }}>
            <Icono nombre="right" tamano={12} grosor={2} />
            <Link to={miga.href}>{miga.etiqueta}</Link>
          </span>
        ) : (
          <span key={miga.etiqueta} className="sr" aria-current="page">
            {miga.etiqueta}
          </span>
        ),
      )}
    </nav>
  );
}

/**
 * Antetítulo que no repite el encabezado (observación del 25/11/2026): si el eyebrow ya
 * está contenido en el título («Contacto» / «Contacto», «Bedelía» / «Equipo de Bedelía»),
 * no se muestra. Así cada sección conserva un solo título visible.
 */
export function antetituloUtil(eyebrow: string | undefined, titulo: string): string | undefined {
  if (!eyebrow) return undefined;
  const n = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/s\b/g, '')
      .trim();
  return n(titulo).includes(n(eyebrow)) ? undefined : eyebrow;
}

/** Encabezado de página interna (.phero) con esfera, anillo y ondas. */
export function EncabezadoDiseno({
  migas,
  eyebrow,
  titulo,
  bajada,
  color = '#1d7aa3',
  largo = false,
  children,
}: {
  migas: Miga[];
  eyebrow?: string;
  titulo: string;
  bajada?: ReactNode;
  color?: string;
  largo?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className={`phero ${largo ? 'long' : ''}`}>
      <div className="wrap">
        <Migas items={migas} />
        {antetituloUtil(eyebrow, titulo) && (
          <span className="eyebrow" style={{ '--c': color } as Estilo} data-r="">
            {eyebrow}
          </span>
        )}
        <h1 className="split">
          <Partido texto={titulo} base={0.1} paso={0.05} />
        </h1>
        {bajada && (
          <p className="lead" data-r="" style={{ '--d': '.35s' } as Estilo}>
            {bajada}
          </p>
        )}
        {children}
      </div>
      <Ondas />
    </section>
  );
}

/** Barra de anclas internas; marca la sección visible y respeta movimiento reducido. */
export function SubNav({ items }: { items: [string, string][] }) {
  const [activa, setActiva] = useState(items[0]?.[0]);
  useEffect(() => {
    if (typeof IntersectionObserver !== 'function') return;
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) setActiva(entrada.target.id);
        }),
      { rootMargin: '-35% 0px -55% 0px' },
    );
    for (const [id] of items) {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    }
    return () => observador.disconnect();
  }, [items]);
  return (
    <nav className="subnav" aria-label="Secciones de la página">
      <div className="wrap">
        {items.map(([id, etiqueta]) => (
          <button
            type="button"
            key={id}
            className={activa === id ? 'on' : ''}
            aria-current={activa === id ? 'true' : undefined}
            onClick={() => irA(id)}
          >
            {etiqueta}
          </button>
        ))}
      </div>
    </nav>
  );
}

/** Columna de título de cada bloque (.side). */
export function Lateral({
  eyebrow,
  titulo,
  texto,
  color,
  idTitulo,
}: {
  eyebrow?: string;
  titulo: string;
  texto?: ReactNode;
  color?: string;
  idTitulo?: string;
}) {
  return (
    <div className="side" data-r="l">
      {antetituloUtil(eyebrow, titulo) && (
        <span className="eyebrow" style={{ '--c': color ?? 'var(--teal)' } as Estilo}>
          {eyebrow}
        </span>
      )}
      <h2 id={idTitulo}>{titulo}</h2>
      {texto && <p>{texto}</p>}
    </div>
  );
}

/** Bloque de página: sección con columna lateral y contenido. */
export function Bloque({
  id,
  lateral,
  children,
  sinBorde = false,
}: {
  id?: string;
  lateral: Parameters<typeof Lateral>[0];
  children: ReactNode;
  sinBorde?: boolean;
}) {
  const idTitulo = id ? `${id}-titulo` : undefined;
  return (
    <section
      className="bloque"
      id={id}
      aria-labelledby={idTitulo}
      style={sinBorde ? { border: 0 } : undefined}
    >
      <div className="wrap bh">
        <Lateral {...lateral} idTitulo={idTitulo} />
        <div style={{ minWidth: 0 }}>{children}</div>
      </div>
    </section>
  );
}

export interface DatosTarjeta {
  icono: string;
  titulo: string;
  texto?: ReactNode;
  color?: string;
  href?: string;
  accion?: string;
  pendiente?: string;
}

/** Tarjeta (.card): enlace si tiene destino; si no, bloque con estado pendiente. */
export function Tarjeta({ datos, indice = 0 }: { datos: DatosTarjeta; indice?: number }) {
  const color = datos.color ?? '#2f61d6';
  const estilo = { '--d': `${(indice * 0.06).toFixed(2)}s`, '--c': color } as Estilo;
  const contenido = (
    <>
      <div className="bi">
        <Icono nombre={datos.icono} tamano={22} />
      </div>
      <h3 className="h4">{datos.titulo}</h3>
      {datos.texto && <p>{datos.texto}</p>}
      {datos.pendiente && (
        <div>
          <Pendiente>{datos.pendiente}</Pendiente>
        </div>
      )}
      {datos.accion && datos.href && (
        <span className="lnk" style={{ '--c': color } as Estilo}>
          {datos.accion}{' '}
          <Icono
            nombre={datos.href && esExterno(datos.href) ? 'ext' : 'arrow'}
            tamano={16}
            grosor={2.2}
          />
        </span>
      )}
    </>
  );
  return datos.href ? (
    <Enlace href={datos.href} className="card" style={estilo} data-r="">
      {contenido}
    </Enlace>
  ) : (
    <div className="card" style={estilo} data-r="">
      {contenido}
    </div>
  );
}

/** Fila de documento descargable (.dl). Sin destino muestra “Próximamente”. */
export function FilaDocumento({
  titulo,
  detalle,
  href,
  etiquetaTipo = 'PDF',
}: {
  titulo: string;
  detalle: string;
  href?: string;
  etiquetaTipo?: string;
}) {
  const cuerpo = (
    <>
      <div className="l">
        <span className="fi">{etiquetaTipo}</span>
        <div>
          <b>{titulo}</b>
          <small>{detalle}</small>
        </div>
      </div>
      {href ? (
        <span className="go">
          <Icono nombre="ext" tamano={18} grosor={2.2} />
        </span>
      ) : (
        <Pendiente>Próximamente</Pendiente>
      )}
    </>
  );
  return href ? (
    <Enlace href={href} className="dl" data-r="" etiqueta={`${titulo} (abre en otra pestaña)`}>
      {cuerpo}
    </Enlace>
  ) : (
    <div className="dl" data-r="">
      {cuerpo}
    </div>
  );
}

export const Nota = ({ children }: { children: ReactNode }) => (
  <div className="note" data-r="">
    <Icono nombre="info" tamano={20} />
    <span>{children}</span>
  </div>
);

/** Estado vacío legítimo (la API respondió sin registros). */
export function Vacio({
  icono = 'news',
  titulo,
  children,
}: {
  icono?: string;
  titulo: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty" data-r="">
      <span className="bi">
        <Icono nombre={icono} tamano={26} />
      </span>
      <div>
        <b>{titulo}</b>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

/** Error de conexión o del servidor: nunca se disfraza de vacío. */
export function ErrorCarga({ que, alReintentar }: { que: string; alReintentar?: () => void }) {
  return (
    <div className="alerta" role="alert">
      <Icono nombre="info" tamano={22} />
      <div>
        <b>No pudimos cargar {que}.</b>
        <p>Revisá tu conexión o intentá de nuevo en unos minutos.</p>
        {alReintentar && (
          <button
            type="button"
            className="btn sm ghost"
            style={{ marginTop: 12 }}
            onClick={alReintentar}
          >
            Reintentar <Flecha />
          </button>
        )}
      </div>
    </div>
  );
}

export const Cargando = ({ que }: { que: string }) => (
  <p role="status" className="muted" style={{ padding: '18px 0' }}>
    Cargando {que}…
  </p>
);

export function Chip({ color, children }: { color: string; children: ReactNode }) {
  return (
    <span className="chip" style={{ '--c': color } as Estilo}>
      <i />
      {children}
    </span>
  );
}

export type { Estilo };

/** Encabezado de sección (.shead): eyebrow + título partido con remate en cursiva. */
export function TituloSeccion({
  eyebrow,
  texto,
  enfasis,
  color,
  id,
  children,
}: {
  eyebrow?: string;
  texto: string;
  enfasis?: string;
  color?: string;
  id?: string;
  children?: ReactNode;
}) {
  const palabras = texto.split(' ').length;
  const antetitulo = antetituloUtil(eyebrow, enfasis ? `${texto} ${enfasis}` : texto);
  return (
    <div className="shead">
      <div className="l">
        {antetitulo && (
          <span
            className="eyebrow"
            data-r=""
            style={color ? ({ '--c': color } as Estilo) : undefined}
          >
            {antetitulo}
          </span>
        )}
        <h2 className="h2 split" id={id}>
          <span className="sr">{enfasis ? `${texto} ${enfasis}` : texto}</span>
          <Partido texto={texto} paso={0.08} conTextoAccesible={false} />
          {enfasis && (
            <span className="sw" aria-hidden="true">
              <span style={{ '--d': `${(palabras * 0.08).toFixed(2)}s` } as Estilo}>
                <em>{enfasis}</em>
              </span>
            </span>
          )}
        </h2>
      </div>
      {children}
    </div>
  );
}
