import { Link } from 'react-router-dom';
import {
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  Nota,
  PENDIENTE_CARGA,
  TituloSeccion,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useFaqs } from '../hooks/useContenidoPublico';

/**
 * Graduados (28/11/2026). Muestra las preguntas del público «Graduados» (categoría interna
 * `egresados`), que salen de la misma fuente que la página general de Preguntas frecuentes:
 * por ahora, cómo pedir la constancia de título en trámite. No se inventa contenido: si no hay
 * preguntas cargadas, se indica que la información está pendiente de carga.
 */
function GraduadosPage() {
  const faqs = useFaqs('egresados');
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Graduados' }]}
        eyebrow="Comunidad del instituto"
        titulo="Graduados"
        color="#123d80"
        bajada="Constancia de título en trámite y consultas para quienes terminaron la carrera."
      />
      <section className="bloque" style={{ border: 0 }} aria-labelledby="t-graduados-faq">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <TituloSeccion
            id="t-graduados-faq"
            eyebrow="Graduados"
            texto="Preguntas"
            enfasis="frecuentes"
            color="#123d80"
          />
          {faqs.cargando ? (
            <Cargando que="las preguntas" />
          ) : faqs.error ? (
            <ErrorCarga que="las preguntas" alReintentar={faqs.recargar} />
          ) : faqs.faqs.length > 0 ? (
            <FaqAcordeon items={faqs.faqs} mostrarCategoria={false} />
          ) : (
            <Nota>{PENDIENTE_CARGA}</Nota>
          )}
          <p className="muted" style={{ marginTop: 24, fontSize: 15 }}>
            ¿Otra consulta? Escribinos desde{' '}
            <Link className="lnk" to="/contacto">
              Contacto
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}

export default GraduadosPage;
