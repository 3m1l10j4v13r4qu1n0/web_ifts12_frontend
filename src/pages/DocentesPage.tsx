import { DocumentosDiseno } from '../components/diseno/Documentos';
import { Bloque, EncabezadoDiseno, Nota, Tarjeta } from '../components/diseno/Kit';
import { ENLACES } from '../constants/enlaces';
import { useDocumentos } from '../hooks/useContenidoPublico';

/** Docentes: accesos, Apto Médico e instructivos. El cuerpo docente de cada carrera está en su ficha. */
function DocentesPage() {
  const documentos = useDocumentos({ seccion: 'docentes' });
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Docentes' }]}
        eyebrow="Docentes"
        titulo="Docentes"
        color="#0b2c5e"
        bajada="Trámites, accesos e instructivos para el plantel docente. El cuerpo docente de cada carrera está en su ficha."
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Accesos para docentes">
        <div className="wrap">
          <div className="cards">
            <Tarjeta
              datos={{
                icono: 'cal',
                titulo: 'Cronograma presencialidad / virtualidad',
                texto: 'Distribución de clases presenciales y virtuales.',
                color: '#2f61d6',
                pendiente: 'A confirmar',
              }}
            />
            <Tarjeta
              indice={1}
              datos={{
                icono: 'doc',
                titulo: 'Declaración jurada (DDJJ)',
                texto: 'Instructivo o enlace para completar la DDJJ.',
                color: '#1d7aa3',
                pendiente: 'A confirmar',
              }}
            />
            <Tarjeta
              indice={2}
              datos={{
                icono: 'shield',
                titulo: 'Licencias médicas',
                texto: 'Instructivo y enlace para cargar licencias médicas.',
                color: '#123d80',
                pendiente: 'A confirmar',
              }}
            />
            <Tarjeta
              indice={3}
              datos={{
                icono: 'users',
                titulo: 'Oferta de cargos de IFTS',
                texto: 'Oferta de cargos docentes de los Institutos de Formación Técnica Superior.',
                color: '#2f61d6',
                pendiente: 'A confirmar',
              }}
            />
            {ENLACES.moodle && (
              <Tarjeta
                indice={4}
                datos={{
                  icono: 'laptop',
                  titulo: 'Campus virtual',
                  texto: 'Aulas virtuales del instituto.',
                  color: '#4aa3d4',
                  href: ENLACES.moodle,
                  accion: 'Ingresar',
                }}
              />
            )}
            {ENLACES.siu && (
              <Tarjeta
                indice={5}
                datos={{
                  icono: 'key',
                  titulo: 'SIU Guaraní',
                  texto: 'Gestión académica.',
                  color: '#0b2c5e',
                  href: ENLACES.siu,
                  accion: 'Ingresar',
                }}
              />
            )}
          </div>
        </div>
      </section>
      <Bloque
        id="b-apto"
        lateral={{
          eyebrow: 'Trámite',
          titulo: 'Solicitud de Apto Médico',
          texto: 'Resumen del instructivo del GCBA que compartió el instituto.',
          color: '#1d7aa3',
        }}
      >
        <div className="apto" data-r="">
          <ol>
            <li>
              <b>Pedí el turno por MiBA</b> con tu cuenta @bue.
            </li>
            <li>
              <b>Con 96 horas de anticipación</b> como mínimo.
            </li>
            <li>
              <b>El día del examen</b> llevá los requisitos que indica el instructivo.
            </li>
            <li>
              <b>Plazo: 60 días</b> desde la toma de posesión.
            </li>
          </ol>
          <p>
            Consultas:{' '}
            <a className="lnk" href="mailto:turno.aptodoc@bue.edu.ar">
              turno.aptodoc@bue.edu.ar
            </a>
          </p>
          <Nota>
            El instructivo completo (PDF del GCBA) y el enlace oficial de MiBA se publican cuando el
            instituto los confirme.
          </Nota>
        </div>
      </Bloque>
      <Bloque
        id="b-repositorio"
        lateral={{
          eyebrow: 'Repositorio',
          titulo: 'Normativas y documentación',
          texto: 'Normativa, instructivos y documentación académica para docentes.',
          color: '#0b2c5e',
        }}
      >
        <DocumentosDiseno
          consulta={documentos}
          vacio="Todavía no hay documentos para docentes publicados."
        />
      </Bloque>
    </main>
  );
}

export default DocentesPage;
