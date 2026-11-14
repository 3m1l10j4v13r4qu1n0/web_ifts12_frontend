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
import { ENLACES } from '../constants/enlaces';
import { useDocumentos, useFaqs } from '../hooks/useContenidoPublico';

/** Ingresantes: requisitos, preinscripción GCBA y preguntas de ingreso (API). */
function IngresantesPage() {
  const faqs = useFaqs('ingresantes');
  const documentos = useDocumentos({ seccion: 'ingresantes' });
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Ingresantes' }]}
        eyebrow="Ingresantes"
        titulo="Ingresantes"
        color="#2f61d6"
        bajada="Requisitos y pasos para preinscribirte en una tecnicatura del IFTS N.º 12."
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
              texto:
                'Título o certificado de título en trámite vigente. Si terminaste el secundario en el extranjero, también la convalidación de tu título.',
              color: '#2f61d6',
            }}
          />
          <Tarjeta
            indice={1}
            datos={{
              icono: 'user',
              titulo: 'Documento de identidad',
              texto:
                'DNI argentino. Estudiantes extranjeros: pasaporte o documentación equivalente, según corresponda.',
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
            <div
              className="sphere b"
              aria-hidden="true"
              style={{ width: 200, height: 200, right: -60, top: -80, opacity: 0.5 }}
            />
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
              <p style={{ color: '#d6ebf7' }}>
                Sistema de preinscripción de la Agencia de Aprendizaje a lo Largo de la Vida ·
                Educación Técnica Superior.
              </p>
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
              {ENLACES.inscripcion ? (
                <a
                  className="btn"
                  style={{ '--bg': '#fff', '--fg': 'var(--navy)' } as Estilo}
                  href={ENLACES.inscripcion}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Link de preinscripción{' '}
                  <span className="ar" style={{ background: 'var(--navy)', color: '#fff' }}>
                    <Icono nombre="ext" tamano={14} grosor={2.5} />
                  </span>
                </a>
              ) : (
                <Pendiente>Enlace oficial a confirmar por el instituto</Pendiente>
              )}
              {ENLACES.instructivoInscripcion && (
                <a
                  className="lnk"
                  style={{ '--c': '#8fd0f0' } as Estilo}
                  href={ENLACES.instructivoInscripcion}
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
            color: '#1e8a7e',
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
