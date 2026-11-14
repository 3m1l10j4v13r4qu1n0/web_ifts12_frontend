import { Link } from 'react-router-dom';
import Icono from '../components/diseno/Icono';
import {
  EncabezadoDiseno,
  type Estilo,
  Flecha,
  Pendiente,
  TituloSeccion,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import FormularioConsulta from '../components/ui/FormularioConsulta';
import { DATOS_CONTACTO } from '../constants/enlaces';
import { useFaqs } from '../hooks/useContenidoPublico';

/** Contacto: formulario general (se registra en la base), datos y derivación a Tutorías. */
function ContactoPage() {
  const faqs = useFaqs('contacto');
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Contacto' }]}
        eyebrow="Contacto"
        titulo="Contacto"
        color="#0b2c5e"
        bajada="Consultas generales y de ingreso. Las consultas de tutorías se envían por correo a la tutora del instituto."
      />
      <section className="bloque" style={{ border: 0 }} aria-labelledby="t-escribinos">
        <div className="wrap cd-layout">
          <div>
            <span className="eyebrow" data-r="">
              Escribinos
            </span>
            <h2
              className="h2"
              id="t-escribinos"
              style={{ fontSize: 'clamp(28px,3vw,40px)', margin: '10px 0 6px' }}
              data-r=""
            >
              Dejanos tu consulta
            </h2>
            <p className="muted" data-r="" style={{ marginBottom: 18 }}>
              Campos obligatorios marcados con *. La consulta queda registrada para el instituto.
            </p>
            <FormularioConsulta
              titulo="Formulario de contacto"
              conAsunto
              conPrivacidad
              etiquetaMensaje="Mensaje"
              sinTitulo
            />
          </div>
          <aside className="cd-aside" aria-label="Datos de contacto">
            <div className="abox" data-r="r">
              <h3 className="h4">Datos institucionales</h3>
              <p style={{ marginBottom: 8 }}>
                <b>{DATOS_CONTACTO.direccion}</b>
                <br />
                Zona Once · Plaza Miserere
              </p>
              <p style={{ marginBottom: 8 }}>{DATOS_CONTACTO.horario}</p>
              <p>
                Correo institucional:{' '}
                {DATOS_CONTACTO.correo ? (
                  <a href={`mailto:${DATOS_CONTACTO.correo}`}>{DATOS_CONTACTO.correo}</a>
                ) : (
                  <Pendiente>Próximamente</Pendiente>
                )}
              </p>
            </div>
            <div
              className="abox dark"
              data-r="r"
              style={{ '--d': '.06s', '--c': '#1e8a7e' } as Estilo}
            >
              <h3 className="h4">¿Consultas de tutorías?</h3>
              <p style={{ color: '#d6ebf7', fontSize: 15, marginBottom: 14 }}>
                Se reciben solo por correo, para centralizarlas.
              </p>
              <Link to="/tutorias" className="btn sm ghost">
                Escribí a la tutora <Flecha />
              </Link>
            </div>
            <div className="abox" data-r="r" style={{ '--d': '.12s' } as Estilo}>
              <h3 className="h4">Ubicación</h3>
              <div className="map" style={{ marginBottom: 12 }}>
                <img
                  src="/img/diseno/mapa-once.svg"
                  alt="Esquema de ubicación: Misiones 26, zona Once, cerca de Plaza Miserere"
                  loading="lazy"
                />
              </div>
              <a
                className="lnk"
                href="https://www.google.com/maps/search/?api=1&query=Misiones+26,+Ciudad+de+Buenos+Aires"
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar <Icono nombre="ext" tamano={16} grosor={2.2} />
              </a>
            </div>
          </aside>
        </div>
      </section>
      {faqs.faqs.length > 0 && (
        <section className="bloque" aria-labelledby="t-faq-contacto">
          <div className="wrap" style={{ maxWidth: 900 }}>
            <TituloSeccion
              id="t-faq-contacto"
              eyebrow="Preguntas frecuentes"
              texto="Preguntas de"
              enfasis="contacto"
            />
            <FaqAcordeon items={faqs.faqs} mostrarCategoria={false} />
          </div>
        </section>
      )}
    </main>
  );
}

export default ContactoPage;
