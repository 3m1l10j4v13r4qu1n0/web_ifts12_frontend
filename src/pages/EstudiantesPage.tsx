import { Link } from 'react-router-dom';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  Nota,
  PENDIENTE_CARGA,
  Pendiente,
  TituloSeccion,
  Vacio,
} from '../components/diseno/Kit';
import { AccesoRapido, type DatosAcceso } from '../components/diseno/Tarjetas';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useCalendario, useDocumentos, useFaqs } from '../hooks/useContenidoPublico';
import type { EventoCalendarioApi } from '../types/api/contenido.schema';

const formato = new Intl.DateTimeFormat('es-AR', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});
const fecha = (iso: string) => formato.format(new Date(`${iso}T00:00:00Z`));
const rango = (e: EventoCalendarioApi) =>
  e.fecha_hasta && e.fecha_hasta !== e.fecha_desde
    ? `${fecha(e.fecha_desde)} – ${fecha(e.fecha_hasta)}`
    : fecha(e.fecha_desde);

/**
 * Accesos rápidos de Alumnos (vinieron de Inicio el 28/11/2026). Reemplazan a la barra de
 * secciones y al bloque de plataformas para no duplicar funciones: Campus Virtual y SIU Guaraní
 * se abren desde acá (y desde Docentes), y el resto lleva a cada bloque de esta página.
 */
function accesosAlumnos(campus: string, siu: string): DatosAcceso[] {
  return [
    ...(campus
      ? [
          {
            titulo: 'Campus Virtual',
            detalle: 'Aulas virtuales y materiales de cada materia',
            href: campus,
            icono: 'laptop',
            color: '#2f61d6',
          },
        ]
      : []),
    ...(siu
      ? [
          {
            titulo: 'SIU Guaraní · Autogestión',
            detalle: 'Inscripciones, certificados e historia académica',
            href: siu,
            icono: 'key',
            color: '#1d7aa3',
          },
        ]
      : []),
    {
      titulo: 'Calendario y mesas de examen',
      detalle: 'Fechas del ciclo lectivo',
      href: '/alumnos#b-cal',
      icono: 'cal',
      color: '#0b2c5e',
    },
    {
      titulo: 'Trámites',
      detalle: 'Certificados, pases y equivalencias',
      href: '/alumnos#b-tramites',
      icono: 'doc',
      color: '#123d80',
    },
    {
      titulo: 'Preguntas frecuentes',
      detalle: 'Cursada, exámenes y Campus',
      href: '/alumnos#b-faq',
      icono: 'q',
      color: '#4aa3d4',
    },
    {
      titulo: 'Tutoría',
      detalle: 'Acompañamiento en la cursada',
      href: '/alumnos#b-tutoria',
      icono: 'users',
      color: '#2f61d6',
    },
  ];
}

/**
 * Alumnos (28/11/2026): accesos rápidos (con Campus y SIU), Calendario académico, Trámites,
 * Preguntas frecuentes de Alumnos y Tutoría. Las preguntas y los trámites son la misma fuente
 * que la página general de Preguntas frecuentes (no hay copias por página).
 */
function EstudiantesPage() {
  const calendario = useCalendario();
  const docsCalendario = useDocumentos({ seccion: 'estudiantes' });
  const faqs = useFaqs('estudiantes');
  const tramites = useFaqs('tramites');
  const docsTramites = useDocumentos({ seccion: 'tramites' });
  const { dato, aConfirmar } = useConfiguracion();
  const correoTutoria = dato('tutoria_correo');
  const campus = dato('url_campus');
  const siu = dato('url_siu');
  const accesos = accesosAlumnos(campus, siu);
  const eventos = (calendario.data ?? [])
    .slice()
    .sort((a, b) => a.fecha_desde.localeCompare(b.fecha_desde));
  const ciclo = eventos[0]?.ciclo;

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Alumnos' }]}
        eyebrow="Comunidad del instituto"
        titulo="Alumnos"
        color="#2f61d6"
        bajada={dato('alumnos_bajada')}
      />
      <section className="bloque accesos-alumnos" id="b-accesos" aria-labelledby="t-accesos">
        <div className="wrap">
          <h2 className="sr" id="t-accesos">
            Accesos rápidos
          </h2>
          <div className="quick in-flow">
            {accesos.map((acceso, i) => (
              <AccesoRapido key={acceso.titulo} datos={acceso} indice={i} />
            ))}
          </div>
          {!campus && aConfirmar('url_campus') && (
            <p className="muted" style={{ marginTop: 12, fontSize: 14.5 }}>
              Campus Virtual: <Pendiente>Enlace pendiente de carga</Pendiente>
            </p>
          )}
          {!siu && aConfirmar('url_siu') && (
            <p className="muted" style={{ marginTop: 8, fontSize: 14.5 }}>
              SIU Guaraní: <Pendiente>Enlace pendiente de carga</Pendiente>
            </p>
          )}
        </div>
      </section>
      <Bloque
        id="b-cal"
        lateral={{
          eyebrow: 'Calendario académico',
          titulo: ciclo ? `Ciclo lectivo ${ciclo}` : 'Ciclo lectivo',
          texto: eventos.length
            ? 'Fechas del calendario académico cargadas por el instituto. Las mesas de examen están resaltadas.'
            : 'Fechas del ciclo lectivo.',
          color: '#2f61d6',
        }}
      >
        {calendario.isPending ? (
          <Cargando que="el calendario" />
        ) : calendario.isError ? (
          <ErrorCarga que="el calendario" alReintentar={() => void calendario.refetch()} />
        ) : eventos.length ? (
          <ul className="cal" data-r="" style={{ listStyle: 'none' }}>
            {eventos.map((e) => (
              <li
                key={e.id}
                className={`row ${e.destacado || e.tipo === 'mesa_examen' ? 'key' : ''}`}
              >
                <span className="when">{rango(e)}</span>
                <b>{e.titulo}</b>
                <span className="muted" style={{ fontSize: 14 }}>
                  {e.descripcion ?? ''}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <Vacio icono="cal" titulo={PENDIENTE_CARGA} />
        )}
        {(docsCalendario.isError ||
          (docsCalendario.data ?? []).some((d) => d.tipo === 'calendario')) && (
          <div style={{ marginTop: 14 }}>
            <DocumentosDiseno
              consulta={docsCalendario}
              documentos={(docsCalendario.data ?? []).filter((d) => d.tipo === 'calendario')}
              vacio=""
            />
          </div>
        )}
      </Bloque>
      <Bloque
        id="b-tramites"
        lateral={{
          eyebrow: 'Trámites',
          titulo: 'Certificados, pases y equivalencias',
          texto: 'Cómo pedir cada trámite en el instituto.',
          color: '#1d7aa3',
        }}
      >
        {tramites.cargando ? (
          <Cargando que="los trámites" />
        ) : tramites.error ? (
          <ErrorCarga que="los trámites" alReintentar={tramites.recargar} />
        ) : tramites.faqs.length > 0 ? (
          <FaqAcordeon items={tramites.faqs} mostrarCategoria={false} />
        ) : (
          <Vacio icono="doc" titulo={PENDIENTE_CARGA} />
        )}
        {(docsTramites.data ?? []).length > 0 && (
          <div style={{ marginTop: 18 }}>
            <DocumentosDiseno consulta={docsTramites} vacio="" />
          </div>
        )}
        <p className="muted" style={{ marginTop: 14, fontSize: 15 }}>
          ¿Ya terminaste la carrera? La constancia de título en trámite se explica en{' '}
          <Link className="lnk" to="/graduados">
            Graduados
          </Link>
          .
        </p>
        <p className="muted" style={{ marginTop: 6, fontSize: 15 }}>
          ¿Otra consulta? Escribinos desde{' '}
          <Link className="lnk" to="/contacto">
            Contacto
          </Link>
          .
        </p>
      </Bloque>
      <section className="bloque" id="b-faq" aria-labelledby="b-faq-t">
        <div className="wrap">
          <TituloSeccion
            id="b-faq-t"
            eyebrow="Preguntas frecuentes"
            color="#2f61d6"
            texto="Todo sobre tu"
            enfasis="cursada"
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
        </div>
      </section>
      <Bloque
        id="b-tutoria"
        lateral={{
          eyebrow: 'Acompañamiento',
          titulo: 'Contacto de Tutoría',
          texto: 'Acompañamiento a lo largo de la cursada.',
          color: '#4aa3d4',
        }}
      >
        {(correoTutoria || aConfirmar('tutoria_correo')) && (
          <div className="tut-correo" data-r="">
            <span className="ci">
              <Icono nombre="mail" />
            </span>
            <span>
              <b>Correo institucional de Tutoría</b>
              {correoTutoria ? (
                <a className="lnk" href={`mailto:${correoTutoria}`}>
                  {correoTutoria}
                </a>
              ) : (
                <Pendiente>Pendiente de carga</Pendiente>
              )}
            </span>
          </div>
        )}
        <p className="muted" style={{ marginTop: 14, fontSize: 15 }}>
          Qué es el espacio de Tutoría y cómo acompaña:{' '}
          <Link className="lnk" to="/tutorias">
            Tutoría
          </Link>
          .
        </p>
      </Bloque>
    </main>
  );
}

export default EstudiantesPage;
