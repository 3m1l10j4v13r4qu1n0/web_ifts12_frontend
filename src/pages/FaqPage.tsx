import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cargando, EncabezadoDiseno, ErrorCarga, Flecha } from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useFaqs } from '../hooks/useContenidoPublico';
import type { FaqCategoria } from '../types/domain/sitio.types';

const ETIQUETAS: Record<string, string> = {
  ingresantes: 'Ingresantes',
  estudiantes: 'Alumnos',
  docentes: 'Docentes',
  egresados: 'Egresados',
  institucional: 'Institucional',
  contacto: 'Contacto',
};
const normalizar = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Todas las preguntas frecuentes (misma fuente que Inicio y las secciones): pestañas y búsqueda. */
function FaqPage() {
  const { faqs, cargando, error, recargar } = useFaqs();
  const [categoria, setCategoria] = useState<FaqCategoria | ''>('');
  const [consulta, setConsulta] = useState('');
  const categorias = useMemo(() => [...new Set(faqs.map((f) => f.categoria))], [faqs]);
  const termino = normalizar(consulta.trim());
  const visibles = faqs.filter(
    (f) =>
      (!categoria || f.categoria === categoria) &&
      (!termino || normalizar(`${f.pregunta} ${f.respuesta}`).includes(termino)),
  );
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Preguntas frecuentes' }]}
        titulo="Preguntas frecuentes"
        color="#2f61d6"
        bajada="Todas las respuestas sobre inscripción, cursada, trámites y contacto en un solo lugar."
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
                <legend className="sr">Filtrar por categoría</legend>
                {(['', ...categorias] as (FaqCategoria | '')[]).map((c) => (
                  <button
                    key={c || 'todas'}
                    type="button"
                    className={categoria === c ? 'on' : ''}
                    aria-pressed={categoria === c}
                    onClick={() => setCategoria(c)}
                  >
                    {c ? (ETIQUETAS[c] ?? c) : 'Todas'}
                  </button>
                ))}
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
              <FaqAcordeon
                items={visibles}
                mostrarCategoria={categoria === ''}
                mensajeVacio="No encontramos preguntas que coincidan con tu búsqueda."
              />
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
