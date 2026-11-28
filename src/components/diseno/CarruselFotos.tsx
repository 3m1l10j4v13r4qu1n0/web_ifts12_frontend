import { type KeyboardEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Icono from './Icono';
import { movimientoReducido } from './Kit';

export interface FotoCarrusel {
  id: string;
  etiqueta: string;
  titulo: string;
  /** Sin foto (nota destacada sin imagen): se muestra sobre un fondo del diseño. */
  src?: string;
  alt: string;
  /** Destino al hacer clic (p. ej. la nota completa de una novedad destacada). */
  href?: string;
  /** Texto del llamado a la acción cuando hay destino. */
  accion?: string;
}

const INTERVALO_MS = 6000;

/**
 * Carrusel de Inicio (.feat): las novedades marcadas «Destacada» en el panel (cada una lleva a
 * su nota) y las fotos institucionales de `GET /api/v1/slider`; todo administrable. Pausa con botón, al pasar el mouse o con foco; flechas del teclado;
 * deslizar en táctil. Con movimiento reducido arranca en pausa.
 */
function CarruselFotos({ fotos }: { fotos: FotoCarrusel[] }) {
  const [actual, setActual] = useState(0);
  const [pausaManual, setPausaManual] = useState(movimientoReducido);
  const [pausaTemporal, setPausaTemporal] = useState(false);
  const [vuelta, setVuelta] = useState(0); // reinicia la animación de la barra
  const contenedor = useRef<HTMLElement>(null);
  const toqueX = useRef<number | null>(null);
  const total = fotos.length;

  const mostrar = useCallback(
    (n: number) => {
      if (total === 0) return;
      setActual(((n % total) + total) % total);
      setVuelta((v) => v + 1);
    },
    [total],
  );

  const pausado = pausaManual || pausaTemporal || total < 2;

  // biome-ignore lint/correctness/useExhaustiveDependencies: `vuelta` reinicia el intervalo tras un cambio manual
  useEffect(() => {
    if (pausado) return;
    const t = window.setInterval(() => mostrar(actual + 1), INTERVALO_MS);
    return () => window.clearInterval(t);
  }, [pausado, actual, mostrar, vuelta]);

  if (total === 0) return null;

  const alTeclear = (evento: KeyboardEvent<HTMLElement>) => {
    if (evento.key === 'ArrowRight') mostrar(actual + 1);
    else if (evento.key === 'ArrowLeft') mostrar(actual - 1);
  };

  return (
    <section
      ref={contenedor}
      className={`feat ${pausado ? 'paused' : ''}`}
      aria-roledescription="carrusel"
      aria-label="Destacados del instituto"
      style={{ '--t': `${INTERVALO_MS}ms` } as React.CSSProperties}
      onMouseEnter={() => setPausaTemporal(true)}
      onMouseLeave={() => setPausaTemporal(false)}
      onFocus={() => setPausaTemporal(true)}
      onBlur={(evento) => {
        if (!contenedor.current?.contains(evento.relatedTarget as Node | null))
          setPausaTemporal(false);
      }}
      onKeyDown={alTeclear}
      onTouchStart={(evento) => {
        toqueX.current = evento.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(evento) => {
        if (toqueX.current === null) return;
        const delta = (evento.changedTouches[0]?.clientX ?? 0) - toqueX.current;
        if (Math.abs(delta) > 40) mostrar(actual + (delta < 0 ? 1 : -1));
        toqueX.current = null;
      }}
    >
      {total > 1 && (
        <div className="fbar">
          {fotos.map((foto, i) => (
            <button
              key={foto.id}
              type="button"
              className={i === actual ? 'on' : i < actual ? 'done' : ''}
              aria-label={`Foto ${i + 1} de ${total}`}
              aria-current={i === actual ? 'true' : undefined}
              onClick={() => mostrar(i)}
            >
              {/* Solo se remonta la barra interna: el botón conserva el foco. */}
              <i key={i === actual ? vuelta : 0} />
            </button>
          ))}
        </div>
      )}
      {fotos.map((foto, i) => (
        // biome-ignore lint/a11y/useSemanticElements: diapositiva del patrón de carrusel WAI-ARIA
        <div
          key={foto.id}
          className={`fs ${i === actual ? 'on' : ''} ${foto.src ? '' : 'sin-foto'} ${foto.href ? 'con-enlace' : ''}`}
          role="group"
          aria-roledescription="diapositiva"
          aria-label={`${i + 1} de ${total}: ${foto.titulo}`}
          aria-hidden={i !== actual}
        >
          <div className="bg">
            {foto.src && (
              <img
                src={foto.src}
                alt={foto.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
              />
            )}
          </div>
          {foto.href && (
            // Toda la diapositiva es clicable (sin duplicar el enlace para lectores de pantalla).
            <Link className="fs-cubre" to={foto.href} tabIndex={-1} aria-hidden="true" />
          )}
          <div className="ct">
            <span className="tag">{foto.etiqueta}</span>
            <h3>{foto.titulo}</h3>
            {foto.href && (
              // Solo la diapositiva visible es enfocable.
              <Link className="fs-ir" to={foto.href} tabIndex={i === actual ? 0 : -1}>
                {foto.accion ?? 'Ver más'} <Icono nombre="arrow" tamano={15} grosor={2.4} />
                <span className="sr">: {foto.titulo}</span>
              </Link>
            )}
          </div>
        </div>
      ))}
      <p className="sr" aria-live={pausado ? 'polite' : 'off'}>
        Foto {actual + 1} de {total}: {fotos[actual]?.titulo}
      </p>
      {total > 1 && (
        <div className="fnav">
          <button
            id="fpause"
            type="button"
            aria-label={pausaManual ? 'Reanudar rotación' : 'Pausar rotación'}
            aria-pressed={pausaManual}
            onClick={() => setPausaManual((p) => !p)}
          >
            <Icono nombre={pausaManual ? 'play' : 'pause'} tamano={16} grosor={2.4} />
          </button>
          <button type="button" aria-label="Foto anterior" onClick={() => mostrar(actual - 1)}>
            <Icono nombre="left" tamano={18} grosor={2.2} />
          </button>
          <button type="button" aria-label="Foto siguiente" onClick={() => mostrar(actual + 1)}>
            <Icono nombre="right" tamano={18} grosor={2.2} />
          </button>
        </div>
      )}
    </section>
  );
}

export default CarruselFotos;
