import { Link } from 'react-router-dom';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  SubNav,
  Tarjeta,
  TituloSeccion,
  Vacio,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { ENLACES } from '../constants/enlaces';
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

/** Alumnos (antes «Estudiantes», 16/11): calendario oficial (API), preguntas frecuentes, otros trámites y plataformas. */
function EstudiantesPage() {
  const calendario = useCalendario();
  const docsCalendario = useDocumentos({ seccion: 'estudiantes' });
  const faqs = useFaqs('estudiantes');
  const eventos = (calendario.data ?? [])
    .slice()
    .sort((a, b) => a.fecha_desde.localeCompare(b.fecha_desde));
  const ciclo = eventos[0]?.ciclo;

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Alumnos' }]}
        eyebrow="Alumnos"
        titulo="Alumnos"
        color="#1e8a7e"
        bajada="Calendario académico y todo lo que necesitás saber sobre cursada, inscripciones, trámites y contacto."
      />
      <SubNav
        items={[
          ['b-cal', 'Calendario académico'],
          ['b-faq', 'Preguntas frecuentes'],
          ['b-otros', 'Otros trámites'],
          ['b-plat', 'Plataformas'],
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
          color: '#1e8a7e',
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
      <section className="bloque" id="b-faq" aria-labelledby="b-faq-t">
        <div className="wrap">
          <TituloSeccion
            id="b-faq-t"
            eyebrow="Preguntas frecuentes"
            color="#1e8a7e"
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
        id="b-otros"
        lateral={{
          eyebrow: 'Otros trámites',
          titulo: 'Becas, boleto y títulos',
          texto: 'Información a confirmar por el instituto.',
          color: '#4aa3d4',
        }}
      >
        <div className="cards">
          <Tarjeta
            datos={{
              icono: 'award',
              titulo: 'Becas',
              texto: 'Tipos, requisitos y procedimiento.',
              color: '#2f61d6',
              pendiente: 'A confirmar',
            }}
          />
          <Tarjeta
            indice={1}
            datos={{
              icono: 'swap',
              titulo: 'Boleto estudiantil',
              texto: 'Cómo tramitarlo para colectivos y subte.',
              color: '#1d7aa3',
              pendiente: 'A confirmar',
            }}
          />
          <Tarjeta
            indice={2}
            datos={{
              icono: 'cap',
              titulo: 'Trámite de títulos',
              texto: 'Procedimiento de solicitud del título.',
              color: '#1e8a7e',
              pendiente: 'A confirmar',
            }}
          />
        </div>
        <p className="muted" style={{ marginTop: 14, fontSize: 15 }}>
          ¿Otra consulta? Escribinos desde{' '}
          <Link className="lnk" to="/contacto">
            Contacto
          </Link>
          .
        </p>
      </Bloque>
      <Bloque
        id="b-plat"
        lateral={{
          eyebrow: 'Plataformas',
          titulo: 'Campus y SIU',
          texto: 'Servicios externos del instituto y de la Ciudad.',
          color: '#0b2c5e',
        }}
      >
        <div className="cards">
          <Tarjeta
            datos={{
              icono: 'laptop',
              titulo: 'Campus Virtual Moodle',
              texto: 'Aulas virtuales y materiales de cada materia.',
              color: '#2f61d6',
              href: ENLACES.moodle || undefined,
              accion: 'Ingresar',
              pendiente: ENLACES.moodle ? undefined : 'Enlace a confirmar',
            }}
          />
          <Tarjeta
            indice={1}
            datos={{
              icono: 'key',
              titulo: 'SIU · Autogestión',
              texto: 'Inscripciones, constancias e historia académica.',
              color: '#1d7aa3',
              href: ENLACES.siu || undefined,
              accion: 'Ingresar',
              pendiente: ENLACES.siu ? undefined : 'Enlace a confirmar',
            }}
          />
        </div>
      </Bloque>
    </main>
  );
}

export default EstudiantesPage;
