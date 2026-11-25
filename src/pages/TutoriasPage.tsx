import { Link } from 'react-router-dom';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import { Bloque, EncabezadoDiseno, Vacio } from '../components/diseno/Kit';
import { ENLACES } from '../constants/enlaces';
import { useDocumentos } from '../hooks/useContenidoPublico';

/**
 * Tutoría: solo la presentación del espacio y el material de apoyo (reunión del 25/11/2026).
 * Sin datos personales: el correo institucional de Tutoría se muestra en Alumnos.
 */
function TutoriasPage() {
  const material = useDocumentos({ seccion: 'tutorias' });

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Tutoría' }]}
        eyebrow="Sector de Tutorías"
        titulo="Tutoría"
        color="#1d7aa3"
        bajada="Un espacio de acompañamiento y referencia a lo largo de tu trayectoria académica."
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Sobre el Sector de Tutorías">
        <div className="wrap tut">
          <div className="prose" data-r="l">
            <p>
              El Sector de Tutorías del IFTS N°12 tiene como propósito acompañar a las y los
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
          </div>
        </div>
      </section>
      <section className="bloque" aria-labelledby="t-contacto-tutoria">
        <div className="wrap">
          <div className="abox" data-r="s">
            <h2 className="h4" id="t-contacto-tutoria">
              ¿Sos alumno o alumna del instituto?
            </h2>
            <p className="muted" style={{ fontSize: 15.5, marginBottom: 12 }}>
              El correo institucional de Tutoría está en la sección Alumnos.
            </p>
            <Link className="lnk" to="/alumnos#b-tutoria">
              Ir a Alumnos <Icono nombre="arrow" tamano={16} grosor={2.2} />
            </Link>
          </div>
        </div>
      </section>
      <Bloque
        id="b-material"
        lateral={{
          eyebrow: 'Material de apoyo',
          titulo: 'Recursos de orientación',
          texto: 'Recursos que comparte el sector, organizados por tema y descargables.',
          color: '#2f61d6',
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
