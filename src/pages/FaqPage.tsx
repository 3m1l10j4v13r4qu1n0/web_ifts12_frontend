import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  Flecha,
  Nota,
  PENDIENTE_CARGA,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { PUBLICO_GENERAL, PUBLICOS, type Publico } from '../constants/publicos';
import { useTodasLasFaqs } from '../hooks/useContenidoPublico';

const normalizar = (t: string) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

/**
 * Página general de Preguntas frecuentes (28/11/2026): todas las preguntas publicadas, también
 * los trámites, filtrables por público (Ingresantes, Alumnos, Docentes, Graduados) y con
 * búsqueda. Es la misma fuente que Inicio y cada sección. Un público sin preguntas muestra que
 * la información está pendiente de carga: no se completa con preguntas de otro público.
 */
function FaqPage() {
  const { faqs, cargando, error, recargar } = useTodasLasFaqs();
  const [parametros, setParametros] = useSearchParams();
  const [consulta, setConsulta] = useState('');
  const publicos = useMemo<Publico[]>(
    () => [
      ...PUBLICOS,
      ...(faqs.some((f) => PUBLICO_GENERAL.categorias.includes(f.categoria))
        ? [PUBLICO_GENERAL]
        : []),
    ],
    [faqs],
  );
  const elegido = publicos.find((p) => p.id === parametros.get('publico'));
  const termino = normalizar(consulta.trim());
  const delPublico = elegido ? faqs.filter((f) => elegido.categorias.includes(f.categoria)) : faqs;
  const visibles = delPublico.filter(
    (f) => !termino || normalizar(`${f.pregunta} ${f.respuesta}`).includes(termino),
  );
  const elegir = (id: string) => {
    const siguiente = new URLSearchParams(parametros);
    if (id) siguiente.set('publico', id);
    else siguiente.delete('publico');
    setParametros(siguiente, { replace: true });
  };
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Preguntas frecuentes' }]}
        titulo="Preguntas frecuentes"
        color="#2f61d6"
        bajada="Todas las preguntas del instituto, por público: Ingresantes, Alumnos, Docentes y Graduados."
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Preguntas frecuentes">
        <div className="wrap">
          {cargando ? (
            <Cargando que="las preguntas frecuentes" />
          ) : error ? (
            <ErrorCarga que="las preguntas frecuentes" alReintentar={recargar} />
          ) : (
            <>
              <fieldset className="ftabs" data-r="">
                <legend className="sr">Filtrar por público</legend>
                {[{ id: '', etiqueta: 'Todas' }, ...publicos].map((p) => {
                  const activo = (elegido?.id ?? '') === p.id;
                  return (
                    <button
                      key={p.id || 'todas'}
                      type="button"
                      className={activo ? 'on' : ''}
                      aria-pressed={activo}
                      onClick={() => elegir(p.id)}
                    >
                      {p.etiqueta}
                    </button>
                  );
                })}
                <div className="fsearch">
                  <input
                    type="search"
                    aria-label="Buscar en las preguntas frecuentes"
                    placeholder="Escribí una palabra clave…"
                    value={consulta}
                    onChange={(e) => setConsulta(e.target.value)}
                  />
                </div>
              </fieldset>
              <p className="sr" role="status">
                {visibles.length} {visibles.length === 1 ? 'pregunta' : 'preguntas'}
              </p>
              {elegido && delPublico.length === 0 ? (
                <Nota>{PENDIENTE_CARGA}</Nota>
              ) : (
                <FaqAcordeon
                  items={visibles}
                  mostrarCategoria={!elegido || elegido.categorias.length > 1}
                  mensajeVacio="No encontramos preguntas que coincidan con tu búsqueda."
                />
              )}
            </>
          )}
          <div
            data-r=""
            style={{
              marginTop: 40,
              borderRadius: 26,
              padding: 30,
              background: 'var(--ice)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 20,
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h2 style={{ fontSize: 26, fontWeight: 800 }}>¿No encontraste lo que buscabas?</h2>
              <p className="muted">Escribinos desde el formulario de contacto.</p>
            </div>
            <Link to="/contacto" className="btn">
              Ir a Contacto <Flecha />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default FaqPage;
