import { useMemo, useState } from 'react';
import { mapNovedadesApiANoticias } from '../api/mappers/novedad.mapper';
import { Cargando, EncabezadoDiseno, ErrorCarga, Nota, Vacio } from '../components/diseno/Kit';
import { TarjetaNovedad } from '../components/diseno/Tarjetas';
import { useNovedades } from '../hooks/useNovedades';

const POR_PAGINA = 6;
const MESES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];
const normalizar = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/**
 * Listado de novedades publicadas (`GET /novedades`): búsqueda, filtro por categoría, año
 * y mes, y paginación. Los filtros solo ofrecen valores que existen en los datos.
 */
function NoticiasPage() {
  const [consulta, setConsulta] = useState('');
  const [categoria, setCategoria] = useState('');
  const [anio, setAnio] = useState('');
  const [mes, setMes] = useState('');
  const [pagina, setPagina] = useState(1);
  const { novedades, cargando, error, recargar, habilitado } = useNovedades();
  const noticias = useMemo(
    () =>
      mapNovedadesApiANoticias(novedades).sort((a, b) =>
        (b.fecha || '').localeCompare(a.fecha || ''),
      ),
    [novedades],
  );
  const categorias = [
    ...new Set(noticias.map((n) => n.categoria).filter(Boolean) as string[]),
  ].sort();
  const anios = [...new Set(noticias.map((n) => n.fecha.slice(0, 4)).filter(Boolean))]
    .sort()
    .reverse();
  const meses = [...new Set(noticias.map((n) => n.fecha.slice(5, 7)).filter(Boolean))].sort();
  const termino = normalizar(consulta.trim());
  const filtradas = noticias.filter(
    (n) =>
      (!termino || normalizar(`${n.titulo} ${n.resumen}`).includes(termino)) &&
      (!categoria || n.categoria === categoria) &&
      (!anio || n.fecha.startsWith(anio)) &&
      (!mes || n.fecha.slice(5, 7) === mes),
  );
  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / POR_PAGINA));
  const actual = Math.min(pagina, totalPaginas);
  const visibles = filtradas.slice((actual - 1) * POR_PAGINA, actual * POR_PAGINA);
  const filtrando = Boolean(termino || categoria || anio || mes);
  const cambiar = (fn: () => void) => {
    fn();
    setPagina(1);
  };

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Novedades' }]}
        eyebrow="Novedades"
        titulo="Novedades"
        color="#1d7aa3"
        bajada="Noticias, actividades y vida institucional del IFTS N.º 12, de la más reciente a la más antigua."
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Listado de novedades">
        <div className="wrap">
          {!habilitado ? (
            <Nota>Las novedades no están habilitadas en este entorno.</Nota>
          ) : cargando ? (
            <Cargando que="las novedades" />
          ) : error ? (
            <ErrorCarga que="las novedades" alReintentar={recargar} />
          ) : noticias.length === 0 ? (
            <Vacio icono="news" titulo="Aún no hay novedades publicadas.">
              Cuando el instituto publique una novedad, aparece acá.
            </Vacio>
          ) : (
            <>
              <fieldset className="ftabs" data-r="">
                <legend className="sr">Filtrar por categoría</legend>
                {['', ...categorias].map((c) => (
                  <button
                    key={c || 'todas'}
                    type="button"
                    className={categoria === c ? 'on' : ''}
                    aria-pressed={categoria === c}
                    onClick={() => cambiar(() => setCategoria(c))}
                  >
                    {c || 'Todas'}
                  </button>
                ))}
                <div className="fsearch">
                  <input
                    type="search"
                    aria-label="Buscar novedades"
                    placeholder="Buscar novedades…"
                    value={consulta}
                    onChange={(e) => cambiar(() => setConsulta(e.target.value))}
                  />
                </div>
              </fieldset>
              <div className="ftabs" style={{ marginTop: -10 }}>
                <label className="sr" htmlFor="filtro-anio">
                  Año
                </label>
                <select
                  id="filtro-anio"
                  className="fsel"
                  value={anio}
                  onChange={(e) => cambiar(() => setAnio(e.target.value))}
                >
                  <option value="">Todos los años</option>
                  {anios.map((a) => (
                    <option key={a}>{a}</option>
                  ))}
                </select>
                <label className="sr" htmlFor="filtro-mes">
                  Mes
                </label>
                <select
                  id="filtro-mes"
                  className="fsel"
                  value={mes}
                  onChange={(e) => cambiar(() => setMes(e.target.value))}
                >
                  <option value="">Todos los meses</option>
                  {meses.map((m) => (
                    <option key={m} value={m}>
                      {MESES[Number(m) - 1]}
                    </option>
                  ))}
                </select>
                {filtrando && (
                  <button
                    type="button"
                    onClick={() =>
                      cambiar(() => {
                        setConsulta('');
                        setCategoria('');
                        setAnio('');
                        setMes('');
                      })
                    }
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
              <p className="sr" role="status">
                {filtradas.length}{' '}
                {filtradas.length === 1 ? 'novedad encontrada' : 'novedades encontradas'}
              </p>
              {visibles.length ? (
                <div className="ncards">
                  {visibles.map((n, i) => (
                    <TarjetaNovedad key={n.id} noticia={n} indice={i} />
                  ))}
                </div>
              ) : (
                <p className="muted" style={{ padding: '20px 0' }}>
                  No encontramos novedades con esos filtros.
                </p>
              )}
              {totalPaginas > 1 && (
                <nav className="pager" aria-label="Paginación de novedades">
                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={n === actual ? 'on' : ''}
                      aria-current={n === actual ? 'page' : undefined}
                      aria-label={`Página ${n}`}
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

export default NoticiasPage;
