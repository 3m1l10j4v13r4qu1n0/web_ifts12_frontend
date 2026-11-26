import { DocumentosDiseno } from '../components/diseno/Documentos';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  Tarjeta,
  Vacio,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useDocumentos, useFaqs } from '../hooks/useContenidoPublico';

/**
 * Docentes: accesos a Campus y SIU, trámites (Apto Médico, DDJJ, licencias…) e instructivos.
 * Los trámites son la categoría «Trámites docentes» de las preguntas del panel y los
 * instructivos, documentos de la sección Docentes: todo se edita desde el administrador.
 * El cuerpo docente de cada carrera está en su ficha.
 */
function DocentesPage() {
  const documentos = useDocumentos({ seccion: 'docentes' });
  const tramites = useFaqs('tramites_docentes');
  // Instructivos oficiales de los trámites (p. ej. el PDF del GCBA de Apto Médico): documentos
  // de la sección «tramites_docentes», cargados y editables desde el panel.
  const instructivos = useDocumentos({ seccion: 'tramites_docentes' });
  const { dato, aConfirmar } = useConfiguracion();
  const campus = dato('url_campus');
  const siu = dato('url_siu');
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Docentes' }]}
        eyebrow="Comunidad del instituto"
        titulo="Docentes"
        color="#0b2c5e"
        bajada={dato('docentes_bajada')}
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Accesos para docentes">
        <div className="wrap">
          <div className="cards">
            {(campus || aConfirmar('url_campus')) && (
              <Tarjeta
                datos={{
                  icono: 'laptop',
                  titulo: 'Campus Virtual Moodle',
                  texto: 'Aulas virtuales del instituto.',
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
                  titulo: 'SIU Guaraní',
                  texto: 'Gestión académica.',
                  color: '#0b2c5e',
                  href: siu || undefined,
                  accion: 'Ingresar',
                  pendiente: siu ? undefined : 'Enlace a confirmar',
                }}
              />
            )}
          </div>
        </div>
      </section>
      <Bloque
        id="b-tramites"
        lateral={{
          eyebrow: 'Trámites',
          titulo: 'Apto Médico y otros trámites',
          texto:
            'Cómo hacer cada trámite y sus instructivos oficiales. Lo que todavía falta confirmar figura como pendiente.',
          color: '#1d7aa3',
        }}
      >
        <span id="b-apto" />
        {tramites.cargando ? (
          <Cargando que="los trámites" />
        ) : tramites.error ? (
          <ErrorCarga que="los trámites" alReintentar={tramites.recargar} />
        ) : tramites.faqs.length > 0 ? (
          <FaqAcordeon items={tramites.faqs} mostrarCategoria={false} />
        ) : (
          <Vacio
            icono="doc"
            titulo="Los trámites docentes se publican cuando el instituto los confirme."
          />
        )}
        {(instructivos.data ?? []).length > 0 && (
          <section style={{ marginTop: 22 }} aria-labelledby="t-instructivos-docentes">
            <h3 className="h4" id="t-instructivos-docentes" style={{ marginBottom: 12 }}>
              Instructivos oficiales para descargar
            </h3>
            <DocumentosDiseno consulta={instructivos} vacio="" />
          </section>
        )}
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
