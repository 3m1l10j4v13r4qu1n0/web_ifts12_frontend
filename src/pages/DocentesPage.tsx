import { DocumentosDiseno } from '../components/diseno/Documentos';
import { Bloque, EncabezadoDiseno, Tarjeta } from '../components/diseno/Kit';
import { ENLACES } from '../constants/enlaces';
import { useDocumentos } from '../hooks/useContenidoPublico';

/** Docentes: accesos e instructivos. El cuerpo docente de cada carrera está en su ficha. */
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
                color: '#1e8a7e',
                pendiente: 'A confirmar',
              }}
            />
            <Tarjeta
              indice={3}
              datos={{
                icono: 'users',
                titulo: 'Oferta de cargos de IFTS',
                texto: 'Oferta de cargos docentes de los Institutos de Formación Técnica Superior.',
                color: '#22a650',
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
