import { Link, useSearchParams } from 'react-router-dom';
import {
  EncabezadoDiseno,
  type Estilo,
  Flecha,
  irA,
  TituloSeccion,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import FormularioConsulta from '../components/ui/FormularioConsulta';
import { useCarreras } from '../hooks/useCarreras';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useFaqs } from '../hooks/useContenidoPublico';

/**
 * Contacto: formulario general (se registra en la base y se gestiona desde el panel) y
 * derivación a Alumnos. Dirección, horario, correo y mapa no se repiten acá: están en el pie
 * de todas las páginas (observación del 25/11/2026 sobre información duplicada).
 */
function ContactoPage() {
  const faqs = useFaqs('contacto');
  const { dato } = useConfiguracion();
  // «Consultar por esta carrera» llega con ?carrera=<slug>: la carrera viaja en el asunto.
  const [parametros] = useSearchParams();
  const { carreras } = useCarreras();
  const carrera = carreras.find((c) => c.id === parametros.get('carrera'));
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Contacto' }]}
        titulo="Contacto"
        color="#0b2c5e"
        bajada={dato('contacto_bajada')}
      />
      <section className="bloque" style={{ border: 0 }} aria-labelledby="t-escribinos">
        <div className="wrap cd-layout">
          <div>
            <h2
              className="h2"
              id="t-escribinos"
              style={{ fontSize: 'clamp(28px,3vw,40px)', margin: '10px 0 6px' }}
              data-r=""
            >
              Dejanos tu consulta
            </h2>
            <p className="muted" data-r="" style={{ marginBottom: 18 }}>
              Campos obligatorios marcados con *. La consulta queda registrada para el instituto; el
              sitio no envía correos automáticos.
            </p>
            <FormularioConsulta
              titulo="Formulario de contacto"
              conAsunto
              avisoDatos={dato('contacto_aviso_datos')}
              contexto={carrera ? `Carrera: ${carrera.nombre}` : undefined}
              etiquetaMensaje="Mensaje"
              sinTitulo
            />
          </div>
          <aside className="cd-aside" aria-label="Datos de contacto">
            <div className="abox" data-r="r">
              <h3 className="h4">Atención presencial</h3>
              <p style={{ marginBottom: 10 }}>
                Dirección, horario, correo y cómo llegar están al pie de esta página.
              </p>
              <button type="button" className="lnk" onClick={() => irA('pie')}>
                Ver datos de atención <Flecha />
              </button>
            </div>
            <div
              className="abox dark"
              data-r="r"
              style={{ '--d': '.06s', '--c': '#1d7aa3' } as Estilo}
            >
              <h3 className="h4">¿Sos alumno o alumna?</h3>
              <p style={{ color: '#d6ebf7', fontSize: 15, marginBottom: 14 }}>
                Trámites, calendario y el contacto de Tutoría están en Alumnos.
              </p>
              <Link to="/alumnos" className="btn sm ghost">
                Ir a Alumnos <Flecha />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      {faqs.faqs.length > 0 && (
        <section className="bloque" aria-labelledby="t-faq-contacto">
          <div className="wrap" style={{ maxWidth: 900 }}>
            <TituloSeccion id="t-faq-contacto" texto="Preguntas" enfasis="frecuentes" />
            <FaqAcordeon items={faqs.faqs} mostrarCategoria={false} />
          </div>
        </section>
      )}
    </main>
  );
}

export default ContactoPage;
