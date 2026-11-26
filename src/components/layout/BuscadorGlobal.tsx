import { type KeyboardEvent, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarreras } from '../../hooks/useCarreras';
import { useContenidoBuscable } from '../../hooks/useContenidoPublico';
import { useNovedades } from '../../hooks/useNovedades';
import { buscarContenidoLocal } from '../../utils/busqueda';
import Icono from '../diseno/Icono';

const SUGERENCIAS_MAX = 10;
const ICONO_SECCION: Record<string, string> = {
  Carreras: 'cap',
  Novedades: 'news',
  'Preguntas frecuentes': 'q',
};

interface BuscadorGlobalProps {
  abierto: boolean;
  onCerrar: () => void;
}

/**
 * Buscador global del diseño (diálogo .so/.sbox). Busca en carreras, novedades y FAQ que
 * llegan de la API, más las secciones del menú. Flechas para moverse, Enter para abrir,
 * Escape para cerrar; el foco vuelve al botón que lo abrió (lo maneja el Header).
 */
function BuscadorGlobal({ abierto, onCerrar }: BuscadorGlobalProps) {
  const [consulta, setConsulta] = useState('');
  const [seleccion, setSeleccion] = useState(0);
  const entrada = useRef<HTMLInputElement>(null);
  const listaId = useId();
  const navigate = useNavigate();
  const { carreras } = useCarreras();
  const { novedades } = useNovedades();
  const { faqs } = useContenidoBuscable();

  const resultados = useMemo(
    () =>
      consulta.trim() === ''
        ? []
        : buscarContenidoLocal(consulta, { carreras, novedades, faqs }).slice(0, SUGERENCIAS_MAX),
    [consulta, carreras, novedades, faqs],
  );

  useEffect(() => {
    if (!abierto) return;
    setConsulta('');
    setSeleccion(0);
    const t = window.setTimeout(() => entrada.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [abierto]);

  const ir = (href: string) => {
    onCerrar();
    navigate(href);
  };

  const alTeclear = (evento: KeyboardEvent<HTMLDivElement>) => {
    if (evento.key === 'Escape') {
      evento.preventDefault();
      onCerrar();
    } else if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
      if (resultados.length === 0) return;
      evento.preventDefault();
      const paso = evento.key === 'ArrowDown' ? 1 : -1;
      setSeleccion((actual) => (actual + paso + resultados.length) % resultados.length);
    } else if (evento.key === 'Enter') {
      evento.preventDefault();
      if (resultados[seleccion]) ir(resultados[seleccion].href);
      else if (consulta.trim()) ir(`/buscar?q=${encodeURIComponent(consulta.trim())}`);
    } else if (evento.key === 'Tab') {
      // Mantener el foco dentro del diálogo.
      const focos = evento.currentTarget.querySelectorAll<HTMLElement>('input, button');
      const ultimo = focos[focos.length - 1];
      if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        focos[0]?.focus();
      }
    }
  };

  if (!abierto) return null;

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: el fondo se cierra con clic; Escape está en el diálogo
    // biome-ignore lint/a11y/noStaticElementInteractions: fondo del diálogo (clic fuera cierra)
    <div
      className="so on"
      id="buscador-global"
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) onCerrar();
      }}
    >
      <div
        className="sbox"
        role="dialog"
        aria-modal="true"
        aria-label="Buscar en el sitio"
        onKeyDown={alTeclear}
      >
        <div className="sin">
          <Icono nombre="search" tamano={20} grosor={2} />
          <input
            ref={entrada}
            type="search"
            role="combobox"
            aria-label="Buscar en el sitio"
            aria-expanded={resultados.length > 0}
            aria-controls={listaId}
            aria-activedescendant={resultados[seleccion] ? `${listaId}-${seleccion}` : undefined}
            aria-autocomplete="list"
            placeholder="Buscar carreras, materias, trámites, preguntas…"
            autoComplete="off"
            value={consulta}
            onChange={(evento) => {
              setConsulta(evento.target.value);
              setSeleccion(0);
            }}
          />
          <button
            type="button"
            className="kbd-cerrar"
            onClick={onCerrar}
            aria-label="Cerrar buscador"
          >
            <kbd>ESC</kbd>
          </button>
        </div>
        <div className="sres" id={listaId} role="listbox" aria-label="Resultados">
          {consulta.trim() === '' ? (
            <div className="none">
              Escribí para buscar carreras, novedades y preguntas frecuentes.
            </div>
          ) : resultados.length === 0 ? (
            <div className="none" role="status">
              Sin resultados para “{consulta}”.
            </div>
          ) : (
            resultados.map((resultado, i) => (
              <button
                type="button"
                key={resultado.id}
                id={`${listaId}-${i}`}
                role="option"
                aria-selected={i === seleccion}
                className={i === seleccion ? 'sel' : ''}
                onMouseEnter={() => setSeleccion(i)}
                onClick={() => ir(resultado.href)}
              >
                <i>
                  <Icono nombre={ICONO_SECCION[resultado.seccion] ?? 'right'} tamano={18} />
                </i>
                <span>
                  <b>{resultado.titulo}</b>
                  <small>{resultado.contexto.join(' › ') || resultado.seccion}</small>
                </span>
              </button>
            ))
          )}
          {consulta.trim() !== '' && (
            <button
              type="button"
              className="ver-todos"
              onClick={() => ir(`/buscar?q=${encodeURIComponent(consulta.trim())}`)}
            >
              Ver todos los resultados
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default BuscadorGlobal;
