import { Link } from 'react-router-dom';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  Pendiente,
  SubNav,
  Tarjeta,
  TituloSeccion,
  Vacio,
} from '../components/diseno/Kit';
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
 * Alumnos, en el orden acordado el 25/11/2026: Calendario académico, Trámites y Preguntas
 * frecuentes; después el contacto de Tutoría (solo el correo institucional) y las plataformas.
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
      <SubNav
        items={[
          ['b-cal', 'Calendario académico'],
          ['b-tramites', 'Trámites'],
          ['b-faq', 'Preguntas frecuentes'],
          ['b-tutoria', 'Tutoría'],
          ['b-plat', 'Campus y SIU Guaraní'],
        ]}
      />
      <Bloque
        id="b-cal"
        lateral={{
          eyebrow: 'Calendario académico',
          titulo: ciclo ? `Ciclo lectivo ${ciclo}` : 'Ciclo lectivo',
          texto: eventos.length
            ? 'Fechas del calendario académico cargadas por el instituto. Las mesas de examen están resaltadas.'
            : 'Fechas del ciclo lectivo pendientes de confirmación por el instituto.',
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
          <Vacio icono="cal" titulo="Calendario pendiente de confirmación.">
            El instituto todavía no confirmó las fechas oficiales del ciclo. Se publican acá en
            cuanto estén confirmadas.
          </Vacio>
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
          titulo: 'Constancias, pases y equivalencias',
          texto: 'Cómo pedir cada trámite. Lo que todavía falta confirmar figura como pendiente.',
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
          <Vacio icono="doc" titulo="Los trámites se publican cuando el instituto los confirme." />
        )}
        {(docsTramites.data ?? []).length > 0 && (
          <div style={{ marginTop: 18 }}>
            <DocumentosDiseno consulta={docsTramites} vacio="" />
          </div>
        )}
        <p className="muted" style={{ marginTop: 14, fontSize: 15 }}>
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
          ) : (
            <FaqAcordeon items={faqs.faqs} mostrarCategoria={false} />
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
                <Pendiente>A confirmar por el instituto</Pendiente>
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
      <Bloque
        id="b-plat"
        lateral={{
          eyebrow: 'Plataformas',
          titulo: 'Campus Virtual y SIU Guaraní',
          texto: 'Servicios externos del instituto y de la Ciudad.',
          color: '#0b2c5e',
        }}
      >
        <div className="cards">
          {(campus || aConfirmar('url_campus')) && (
            <Tarjeta
              datos={{
                icono: 'laptop',
                titulo: 'Campus Virtual Moodle',
                texto: 'Aulas virtuales y materiales de cada materia.',
                color: '#2f61d6',
                href: campus || undefined,
                accion: 'Ingresar',
                pendiente: campus ? undefined : 'Enlace a confirmar',
              }}
            />
          )}
          {(siu || aConfirmar('url_siu')) && (
            <Tarjeta
              indice={1}
              datos={{
                icono: 'key',
                titulo: 'SIU Guaraní · Autogestión',
                texto: 'Inscripciones, constancias e historia académica.',
                color: '#1d7aa3',
                href: siu || undefined,
                accion: 'Ingresar',
                pendiente: siu ? undefined : 'Enlace a confirmar',
              }}
            />
          )}
        </div>
      </Bloque>
    </main>
  );
}

export default EstudiantesPage;
