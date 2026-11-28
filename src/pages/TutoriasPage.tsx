import { Link } from 'react-router-dom';
import Icono from '../components/diseno/Icono';
import { EncabezadoDiseno, Pendiente } from '../components/diseno/Kit';
import { parrafos, useConfiguracion } from '../hooks/useConfiguracion';

/**
 * Tutoría: explicación pública del espacio y derivación al Campus (revisión del 26/11/2026).
 * El sitio no ofrece un repositorio público de materiales: los materiales de trabajo están
 * en el Campus Virtual. Sin datos personales; el correo institucional se muestra solo si está
 * cargado en Panel › Datos del sitio. Textos, foto y correo son editables desde el panel.
 */
function TutoriasPage() {
  const { dato, aConfirmar } = useConfiguracion();
  const campus = dato('url_campus');
  const correo = dato('tutoria_correo');
  const foto = dato('tutoria_imagen');

  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Alumnos', href: '/alumnos' }, { etiqueta: 'Tutoría' }]}
        eyebrow="Acompañamiento"
        titulo="Tutoría"
        color="#1d7aa3"
        bajada={dato('tutoria_bajada')}
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Sobre el Sector de Tutorías">
        <div className="wrap tut">
          <div className="prose" data-r="l">
            {parrafos(dato('tutoria_presentacion')).map((parrafo) => (
              <p key={parrafo.slice(0, 40)}>{parrafo}</p>
            ))}
          </div>
          {foto && (
            <div style={{ position: 'relative' }} data-r="r">
              <div className="pic">
                <img src={foto} alt={dato('tutoria_imagen_alt')} loading="lazy" />
              </div>
            </div>
          )}
        </div>
      </section>
      <section className="bloque" aria-labelledby="t-contacto-tutoria">
        <div className="wrap">
          <div className="abox" data-r="s">
            <h2 className="h4" id="t-contacto-tutoria">
              ¿Sos alumno o alumna del instituto?
            </h2>
            {correo ? (
              <p className="muted" style={{ fontSize: 15.5, marginBottom: 12 }}>
                Podés escribir al correo institucional de Tutoría:{' '}
                <a className="lnk" href={`mailto:${correo}`}>
                  {correo}
                </a>
                .
              </p>
            ) : aConfirmar('tutoria_correo') ? (
              <p className="muted" style={{ fontSize: 15.5, marginBottom: 12 }}>
                Correo institucional de Tutoría: <Pendiente>pendiente de carga</Pendiente>. Mientras
                tanto, podés consultar en el instituto durante el horario de atención.
              </p>
            ) : null}
            {campus && (
              <p className="muted" style={{ fontSize: 15.5, marginBottom: 12 }}>
                Los materiales de trabajo de Tutoría están en el{' '}
                <a className="lnk" href={campus} target="_blank" rel="noopener noreferrer">
                  Campus Virtual
                </a>
                .
              </p>
            )}
            <Link className="lnk" to="/alumnos#b-tutoria">
              Ver Alumnos <Icono nombre="arrow" tamano={16} grosor={2.2} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TutoriasPage;
