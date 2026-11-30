import { Fragment, type ReactNode, useId, useState } from 'react';
import type { FaqItem } from '../../types/domain/sitio.types';

const etiquetasCategoria: Record<FaqItem['categoria'], string> = {
  ingresantes: 'Ingresantes',
  estudiantes: 'Alumnos',
  docentes: 'Docentes',
  egresados: 'Graduados',
  tramites: 'Alumnos · Trámites',
  tramites_docentes: 'Docentes · Trámites',
  institucional: 'Institucional',
  contacto: 'Contacto',
};

const colorCategoria: Record<FaqItem['categoria'], string> = {
  ingresantes: '#2f61d6',
  estudiantes: '#3d8fc4',
  docentes: '#0b2c5e',
  egresados: '#123d80',
  tramites: '#2f61d6',
  tramites_docentes: '#0b2c5e',
  institucional: '#1d7aa3',
  contacto: '#4aa3d4',
};

/** Convierte las URL del texto plano de la API en enlaces (sin interpretar HTML). */
function conEnlaces(texto: string): ReactNode {
  // La URL no se lleva el punto o la coma final de la oración.
  const partes = texto.split(/(https?:\/\/[^\s)]*[^\s).,;:])/g);
  return partes.map((parte, i) =>
    /^https?:\/\//.test(parte) ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: fragmentos estáticos del texto
      <a key={i} className="lnk" href={parte} target="_blank" rel="noopener noreferrer">
        {parte}
      </a>
    ) : (
      // biome-ignore lint/suspicious/noArrayIndexKey: fragmentos estáticos del texto
      <Fragment key={i}>{parte}</Fragment>
    ),
  );
}

interface FaqAcordeonProps {
  items: FaqItem[];
  /** Muestra la categoría sobre cada pregunta (en Inicio y en “Todas”). */
  mostrarCategoria?: boolean;
  /** Texto cuando no hay preguntas para el filtro actual. */
  mensajeVacio?: string;
}

/**
 * Acordeón de preguntas frecuentes con el diseño aprobado (.faq/.fq). Una sola fuente:
 * las preguntas llegan de `GET /api/v1/faqs` y se reutilizan en Inicio, Ingresantes,
 * Estudiantes y `/faq`.
 */
function FaqAcordeon({
  items,
  mostrarCategoria = true,
  mensajeVacio = 'No hay preguntas para este segmento por ahora.',
}: FaqAcordeonProps) {
  const [abiertoId, setAbiertoId] = useState<string | null>(null);
  const baseId = useId();

  if (items.length === 0) {
    return (
      <p className="muted" role="status" style={{ padding: '20px 0' }}>
        {mensajeVacio}
      </p>
    );
  }

  return (
    <div className="faq">
      {items.map((item, i) => {
        const abierto = abiertoId === item.id;
        const panelId = `${baseId}-panel-${item.id}`;
        const botonId = `${baseId}-boton-${item.id}`;
        return (
          <div
            key={item.id}
            className={`fq ${abierto ? 'open' : ''}`}
            data-r
            style={
              {
                '--d': `${(Math.min(i, 10) * 0.04).toFixed(2)}s`,
                '--c': colorCategoria[item.categoria],
              } as React.CSSProperties
            }
          >
            <h3 style={{ margin: 0, font: 'inherit' }}>
              <button
                type="button"
                id={botonId}
                aria-expanded={abierto}
                aria-controls={panelId}
                onClick={() => setAbiertoId(abierto ? null : item.id)}
              >
                <span>
                  {mostrarCategoria && (
                    <span className="cat">{etiquetasCategoria[item.categoria]}</span>
                  )}
                  {item.pregunta}
                </span>
                <span className="pm" aria-hidden="true" />
              </button>
            </h3>
            <section
              className="ans"
              id={panelId}
              aria-labelledby={botonId}
              hidden={!abierto}
              style={abierto ? undefined : { display: 'none' }}
            >
              <div>
                <div className="in">
                  {item.respuesta
                    .split('\n')
                    .filter((parrafo) => parrafo.trim() !== '')
                    .map((parrafo, posicion) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: párrafos estáticos del texto
                      <p key={posicion}>{conEnlaces(parrafo)}</p>
                    ))}
                </div>
              </div>
            </section>
          </div>
        );
      })}
    </div>
  );
}

export default FaqAcordeon;
