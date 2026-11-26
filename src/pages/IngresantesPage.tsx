import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import {
  Bloque,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  type Estilo,
  Pendiente,
  Tarjeta,
} from '../components/diseno/Kit';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useDocumentos, useFaqs } from '../hooks/useContenidoPublico';

/**
 * Inscripción a las carreras (ruta /ingresantes): requisitos, preinscripción y preguntas de
 * ingreso. Se titula «Inscripción» y no «Cómo Ingresar» para no confundirla con un inicio
 * de sesión (profesor, 25/11/2026); se llega con «Quiero inscribirme» de Inicio y desde el pie.
 */
function IngresantesPage() {
  const { dato, aConfirmar } = useConfiguracion();
  const inscripcion = dato('url_preinscripcion');
  const instructivo = dato('url_instructivo_preinscripcion');
  const faqs = useFaqs('ingresantes');
  const documentos = useDocumentos({ seccion: 'ingresantes' });
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Inscripción' }]}
        eyebrow="Futuros alumnos"
        titulo="Inscripción a las carreras"
        color="#2f61d6"
        bajada={dato('inscripcion_bajada')}
      />
      <Bloque
        id="b-requisitos"
        sinBorde
        lateral={{
          eyebrow: 'Requisitos',
          titulo: '¿Qué necesito?',
          texto: 'Documentación para la preinscripción.',
          color: '#2f61d6',
        }}
      >
        <div className="cards">
          <Tarjeta
            datos={{
              icono: 'award',
              titulo: 'Título secundario',
              texto: dato('requisito_titulo'),
              color: '#2f61d6',
            }}
          />
          <Tarjeta
            indice={1}
            datos={{
              icono: 'user',
              titulo: 'Documento de identidad',
              texto: dato('requisito_documento'),
              color: '#1d7aa3',
            }}
          />
        </div>
      </Bloque>
      <section className="bloque" aria-labelledby="t-preinscripcion">
        <div className="wrap">
          <div
            className="cardlink"
            data-r="s"
            style={{
              borderRadius: 30,
              padding: 'clamp(28px,4vw,48px)',
              background: 'linear-gradient(130deg,var(--blue),var(--navy))',
              color: '#fff',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 24,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ position: 'relative', maxWidth: 640 }}>
              <span className="eyebrow" style={{ '--c': '#8fd0f0' } as Estilo}>
                Preinscripción online
              </span>
              <h2
                id="t-preinscripcion"
                style={{
                  color: '#fff',
                  fontSize: 'clamp(30px,3.6vw,48px)',
                  fontWeight: 800,
                  margin: '12px 0',
                }}
              >
                Inscribite desde el portal del Gobierno de la Ciudad
              </h2>
              <p style={{ color: '#d6ebf7' }}>{dato('preinscripcion_texto')}</p>
            </div>
            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                alignItems: 'flex-start',
              }}
            >
              {inscripcion ? (
                <a
                  className="btn"
                  style={{ '--bg': '#fff', '--fg': 'var(--navy)' } as Estilo}
                  href={inscripcion}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Link de preinscripción{' '}
                  <span className="ar" style={{ background: 'var(--navy)', color: '#fff' }}>
                    <Icono nombre="ext" tamano={14} grosor={2.5} />
                  </span>
                </a>
              ) : aConfirmar('url_preinscripcion') ? (
                <Pendiente>Enlace oficial a confirmar por el instituto</Pendiente>
              ) : null}
              {instructivo && (
                <a
                  className="lnk"
                  style={{ '--c': '#8fd0f0' } as Estilo}
                  href={instructivo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instructivo paso a paso <Icono nombre="ext" tamano={16} grosor={2.2} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      {(documentos.isError || (documentos.data?.length ?? 0) > 0) && (
        <Bloque
          id="b-documentos"
          lateral={{
            eyebrow: 'Documentos',
            titulo: 'Instructivos y formularios',
            color: '#1d7aa3',
          }}
        >
          <DocumentosDiseno consulta={documentos} vacio="" />
        </Bloque>
      )}
      <Bloque
        id="b-preguntas"
        lateral={{
          eyebrow: 'Preguntas',
          titulo: 'Inscripción a las tecnicaturas',
          color: '#2f61d6',
        }}
      >
        {faqs.cargando ? (
          <Cargando que="las preguntas" />
        ) : faqs.error ? (
          <ErrorCarga que="las preguntas" alReintentar={faqs.recargar} />
        ) : (
          <FaqAcordeon items={faqs.faqs} mostrarCategoria={false} />
        )}
      </Bloque>
    </main>
  );
}

export default IngresantesPage;
