import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icono from '../components/diseno/Icono';
import { EncabezadoDiseno, Flecha, Vacio } from '../components/diseno/Kit';
import { useCarreras } from '../hooks/useCarreras';
import { useContenidoBuscable } from '../hooks/useContenidoPublico';
import { useNovedades } from '../hooks/useNovedades';
import { buscarContenidoLocal } from '../utils/busqueda';

const POR_PAGINA = 10;
const ICONO: Record<string, string> = {
  Carreras: 'cap',
  Novedades: 'news',
  'Preguntas frecuentes': 'q',
};

/** Resultados de búsqueda sobre carreras, novedades y preguntas frecuentes (API). */
function BusquedaPage() {
  const [params, setParams] = useSearchParams();
  const consulta = params.get('q') ?? '';
  const [borrador, setBorrador] = useState(consulta);
  const [seccion, setSeccion] = useState('');
  const [pagina, setPagina] = useState(1);
  const { carreras } = useCarreras();
  const { novedades } = useNovedades();
  const { faqs } = useContenidoBuscable();

  useEffect(() => {
    setBorrador(consulta);
    setSeccion('');
    setPagina(1);
  }, [consulta]);

  const resultados = useMemo(
    () => buscarContenidoLocal(consulta, { carreras, novedades, faqs }),
    [consulta, carreras, novedades, faqs],
  );
  const secciones = [...new Set(resultados.map((r) => r.seccion))];
  const filtrados = seccion ? resultados.filter((r) => r.seccion === seccion) : resultados;
  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const actual = Math.min(pagina, totalPaginas);
  const visibles = filtrados.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Resultados de búsqueda' }]}
        eyebrow="Búsqueda"
        titulo="Resultados de búsqueda"
        color="#1d7aa3"
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Resultados">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <form
            className="ftabs"
            onSubmit={(e) => {
              e.preventDefault();
              const t = borrador.trim();
              setParams(t ? { q: t } : {});
            }}
          >
            <div className="fsearch" style={{ marginLeft: 0, maxWidth: 'none' }}>
              <label className="sr" htmlFor="buscar-sitio">
                Buscar en el sitio
              </label>
              <input
                id="buscar-sitio"
                type="search"
                placeholder="Buscar en el sitio"
                value={borrador}
                onChange={(e) => setBorrador(e.target.value)}
              />
            </div>
            <button type="submit" className="btn sm">
              Buscar <Flecha />
            </button>
          </form>
          {consulta.trim() === '' ? (
            <p className="muted">
              Escribí un término para buscar carreras, novedades y preguntas frecuentes.
            </p>
          ) : resultados.length === 0 ? (
            <Vacio icono="search" titulo={`Sin resultados para «${consulta}».`}>
              Probá con otra palabra o revisá las{' '}
              <Link className="lnk" to="/faq">
                preguntas frecuentes
              </Link>
              .
            </Vacio>
          ) : (
            <>
              <p role="status" className="muted" style={{ marginBottom: 14 }}>
                {filtrados.length} {filtrados.length === 1 ? 'resultado' : 'resultados'} para «
                {consulta}»
              </p>
              {secciones.length > 1 && (
                <fieldset className="ftabs">
                  <legend className="sr">Filtrar por sección</legend>
                  {['', ...secciones].map((s) => (
                    <button
                      key={s || 'todo'}
                      type="button"
                      className={seccion === s ? 'on' : ''}
                      aria-pressed={seccion === s}
                      onClick={() => {
                        setSeccion(s);
                        setPagina(1);
                      }}
                    >
                      {s || 'Todo'}
                    </button>
                  ))}
                </fieldset>
              )}
              <ul className="sres" style={{ listStyle: 'none', maxHeight: 'none', padding: 0 }}>
                {visibles.map((r) => (
                  <li key={r.id}>
                    <Link to={r.href}>
                      <i>
                        <Icono nombre={ICONO[r.seccion] ?? 'right'} tamano={18} />
                      </i>
                      <span>
                        <b>{r.titulo}</b>
                        <small>{r.contexto.join(' › ') || r.seccion}</small>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {totalPaginas > 1 && (
                <nav className="pager" aria-label="Paginación de resultados">
                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={n === actual ? 'on' : ''}
                      aria-current={n === actual ? 'page' : undefined}
                      onClick={() => setPagina(n)}
                    >
                      {n}
                    </button>
                  ))}
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default BusquedaPage;
