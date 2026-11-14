import { useState } from 'react';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import { Bloque, EncabezadoDiseno, type Estilo, Vacio } from '../components/diseno/Kit';
import { ENLACES, TUTORIAS } from '../constants/enlaces';
import { useDocumentos } from '../hooks/useContenidoPublico';

const MAILTO = `mailto:${TUTORIAS.correo}?subject=${encodeURIComponent(TUTORIAS.asunto)}`;

/**
 * Tutorías: texto validado por el instituto, correo de la tutora (mailto con asunto
 * prellenado y botón Copiar) y material de apoyo administrable. Las consultas de tutorías
 * no pasan por el formulario general.
 */
function TutoriasPage() {
  const material = useDocumentos({ seccion: 'tutorias' });
  const [aviso, setAviso] = useState('');

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(TUTORIAS.correo);
      setAviso('Correo copiado al portapapeles.');
    } catch {
      setAviso(`No se pudo copiar automáticamente. El correo es ${TUTORIAS.correo}.`);
    }
    window.setTimeout(() => setAviso(''), 4000);
  };

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Tutorías' }]}
        eyebrow="Sector de Tutorías"
        titulo="Tutorías"
        color="#1e8a7e"
        bajada="Un espacio de acompañamiento y referencia a lo largo de tu trayectoria académica."
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Sobre el Sector de Tutorías">
        <div className="wrap tut">
          <div className="prose" data-r="l">
            <p>
              El Sector de Tutorías del IFTS N.º 12 tiene como propósito acompañar a las y los
              estudiantes a lo largo de su trayectoria académica, brindando orientación, seguimiento
              y apoyo durante las distintas etapas de su formación.
            </p>
            <p>
              A través del trabajo articulado con los equipos docentes y las distintas áreas de la
              institución, el sector busca identificar necesidades, atender inquietudes y acompañar
              las situaciones que puedan incidir en la continuidad de los estudios. Para ello,
              promueve espacios de escucha, orientación y seguimiento, contribuyendo a fortalecer
              las trayectorias educativas y a favorecer la permanencia y el egreso.
            </p>
            <p>
              El Sector de Tutorías constituye así un espacio de acompañamiento y referencia para
              las y los estudiantes, que busca contribuir a una experiencia educativa integral y a
              la construcción de una comunidad institucional más cercana e inclusiva.
            </p>
          </div>
          <div style={{ position: 'relative' }} data-r="r">
            <div className="pic">
              <img src="/img/tutorias-edith.webp" alt="Acompañamiento tutorial" loading="lazy" />
            </div>
            <div
              className="sphere c"
              aria-hidden="true"
              style={{
                width: 90,
                height: 90,
                left: -30,
                bottom: -30,
                animation: 'float 6s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </section>
      <section className="bloque" aria-labelledby="t-correo">
        <div className="wrap">
          <div className="mailbox" data-r="s">
            <span className="orbx" aria-hidden="true" />
            <span className="eyebrow" style={{ '--c': '#8fd0f0' } as Estilo}>
              Correo de tutorías
            </span>
            <h2 className="h3" id="t-correo" style={{ marginTop: 10 }}>
              Escribile a {TUTORIAS.nombre}, la tutora del instituto
            </h2>
            <p>
              Podés enviar tu consulta a {TUTORIAS.nombre}, la tutora del instituto, enviando un
              correo a:
            </p>
            <div className="addr">
              <a href={MAILTO} style={{ color: '#fff' }}>
                <b>{TUTORIAS.correo}</b>
              </a>
              <button type="button" className="copy" onClick={copiar}>
                <Icono nombre="copy" tamano={16} grosor={2} /> Copiar correo
              </button>
              <span role="status" aria-live="polite" style={{ color: '#d6ebf7', fontSize: 14 }}>
                {aviso}
              </span>
            </div>
            <p>indicando en el asunto:</p>
            <span className="subj">{TUTORIAS.asunto}</span>
            <p>No olvides indicar el año y la carrera a la cual pertenecés.</p>
            <a
              className="btn sm"
              style={{ '--bg': '#fff', '--fg': 'var(--navy)' } as Estilo}
              href={MAILTO}
            >
              Escribir a la tutora <Icono nombre="mail" tamano={16} grosor={2} />
            </a>
          </div>
        </div>
      </section>
      <Bloque
        id="b-material"
        lateral={{
          eyebrow: 'Material de apoyo',
          titulo: 'Recursos de orientación',
          texto: 'Recursos que comparte el sector, organizados por tema y descargables.',
          color: '#22a650',
        }}
      >
        {material.isSuccess && material.data.length === 0 ? (
          <Vacio icono="folder" titulo="Todavía no hay material publicado en el sitio.">
            {ENLACES.moodle ? (
              <>
                Mientras tanto, los recursos están en la comunidad de Tutorías del{' '}
                <a className="lnk" href={ENLACES.moodle} target="_blank" rel="noopener noreferrer">
                  campus virtual
                </a>
                .
              </>
            ) : null}
          </Vacio>
        ) : (
          <DocumentosDiseno consulta={material} vacio="" />
        )}
      </Bloque>
    </main>
  );
}

export default TutoriasPage;
