import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { urlPublica } from '../api/endpoints';
import { mapNovedadesApiANoticias } from '../api/mappers/novedad.mapper';
import CarruselFotos, { type FotoCarrusel } from '../components/diseno/CarruselFotos';
import Icono from '../components/diseno/Icono';
import {
  Cargando,
  Enlace,
  ErrorCarga,
  type Estilo,
  Flecha,
  Nota,
  Ondas,
  Partido,
  TituloSeccion,
  Vacio,
} from '../components/diseno/Kit';
import {
  AccesoRapido,
  type DatosAcceso,
  TarjetaCarrera,
  TarjetaNovedad,
} from '../components/diseno/Tarjetas';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useCarreras } from '../hooks/useCarreras';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useFaqs, useSliderInstitucional } from '../hooks/useContenidoPublico';
import { useNovedades } from '../hooks/useNovedades';
import type { FaqItem } from '../types/domain/sitio.types';
import { cantidadEnLetras } from '../utils/textos';

/** Novedades que entran en la Home (la sección se titula “del último mes”). */
const NOVEDADES_HOME = 3;

/** El diseño muestra 4 FAQ destacadas: dos de ingreso y dos de cursada/trámites. */
function faqsDestacadas(faqs: FaqItem[]): FaqItem[] {
  const ingreso = faqs.filter((faq) => faq.categoria === 'ingresantes').slice(0, 2);
  const cursada = faqs.filter((faq) => faq.categoria === 'estudiantes').slice(0, 2);
  const elegidas = [...ingreso, ...cursada];
  return elegidas.length >= 4 ? elegidas : faqs.slice(0, 4);
}

/**
 * Accesos rápidos de Inicio. Campus y SIU se conservan (decisión del profesor, 25/11/2026);
 * se quitaron los duplicados: «Mesas de examen» y «Calendario» llevaban al mismo lugar, y
 * Preinscripción ya está en el botón «Quiero inscribirme» de la portada.
 */
function accesosRapidos(campus: string, siu: string): DatosAcceso[] {
  return [
    ...(campus
      ? [
          {
            titulo: 'Campus Virtual Moodle',
            detalle: 'Aulas y materiales de cada materia',
            href: campus,
            icono: 'laptop',
            color: '#2f61d6',
          },
        ]
      : []),
    ...(siu
      ? [
          {
            titulo: 'SIU Guaraní · Autogestión',
            detalle: 'Inscripciones e historia académica',
            href: siu,
            icono: 'key',
            color: '#1d7aa3',
          },
        ]
      : []),
    {
      titulo: 'Calendario y mesas de examen',
      detalle: 'Fechas del ciclo lectivo',
      href: '/alumnos#b-cal',
      icono: 'cal',
      color: '#0b2c5e',
    },
    {
      titulo: 'Trámites',
      detalle: 'Constancias, pases y equivalencias',
      href: '/alumnos#b-tramites',
      icono: 'doc',
      color: '#123d80',
    },
    {
      titulo: 'Tutoría',
      detalle: 'Acompañamiento en la cursada',
      href: '/tutorias',
      icono: 'users',
      color: '#4aa3d4',
    },
  ];
}

function HomePage() {
  const slider = useSliderInstitucional();
  const faqs = useFaqs();
  const carreras = useCarreras();
  const novedades = useNovedades();
  const { dato } = useConfiguracion();
  const campus = dato('url_campus');
  const accesos = accesosRapidos(campus, dato('url_siu'));

  const fotos: FotoCarrusel[] = (slider.data ?? [])
    .slice()
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
    .map((item) => ({
      id: `slider-${item.id}`,
      etiqueta: item.subtitulo || 'Actividad institucional',
      titulo: item.titulo ?? '',
      src: urlPublica(item.imagen_url),
      alt: item.imagen_alt ?? item.titulo ?? 'Actividad del instituto',
    }));

  const noticias = useMemo(
    () =>
      mapNovedadesApiANoticias(novedades.novedades)
        .sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''))
        .slice(0, NOVEDADES_HOME),
    [novedades.novedades],
  );

  return (
    <main>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="eyebrow" data-r="">
              Ministerio de Educación · GCBA
            </span>
            <h1 className="split">
              <span className="sr">Instituto de Formación Técnica Superior N°12</span>
              <Partido
                texto="Instituto de Formación Técnica Superior"
                base={0.15}
                paso={0.06}
                conTextoAccesible={false}
              />
              <span className="sw" aria-hidden="true">
                <span className="g" style={{ '--d': '.55s' } as Estilo}>
                  N°12
                </span>
              </span>
            </h1>
            <p className="sub" data-r="" style={{ '--d': '.55s' } as Estilo}>
              {dato('inicio_bajada')}
            </p>
            <div className="cta" data-r="" style={{ '--d': '.85s' } as Estilo}>
              <Link to="/carreras" className="btn">
                Ver carreras <Flecha />
              </Link>
              <Link to="/ingresantes" className="btn ghost">
                Quiero inscribirme <Flecha />
              </Link>
            </div>
          </div>
          <div style={{ position: 'relative', '--d': '.4s' } as Estilo} data-r="r">
            {slider.isPending ? (
              <div className="feat" aria-busy="true">
                <Cargando que="las fotos institucionales" />
              </div>
            ) : slider.isError ? (
              <ErrorCarga
                que="las fotos institucionales"
                alReintentar={() => void slider.refetch()}
              />
            ) : fotos.length > 0 ? (
              <CarruselFotos fotos={fotos} />
            ) : (
              <Vacio icono="star" titulo="Todavía no hay fotos publicadas.">
                Las fotos de actividades del instituto se publican acá.
              </Vacio>
            )}
          </div>
        </div>
        <Ondas />
      </section>

      {campus && (
        <div className="wrap">
          <div className="campus" data-r="s">
            <span className="bi">
              <Icono nombre="laptop" tamano={24} />
            </span>
            <p>
              <b>Campus virtual</b>
              {dato('inicio_campus_texto')}
            </p>
            <a className="btn sm" href={campus} target="_blank" rel="noopener noreferrer">
              Ingresar al campus <Flecha externo />
            </a>
          </div>
        </div>
      )}

      {/* Novedades va inmediatamente después del bloque de Campus (profesor, 25/11/2026). */}
      <section className="sec" style={{ paddingTop: 48 }} aria-labelledby="t-novedades">
        <div className="wrap">
          <TituloSeccion id="t-novedades" texto="Novedades del" enfasis="último mes">
            <Link to="/noticias" className="btn ghost sm" data-r="">
              Ver todas las novedades <Flecha />
            </Link>
          </TituloSeccion>
          {!novedades.habilitado ? (
            <Nota>Las novedades no están habilitadas en este entorno.</Nota>
          ) : novedades.cargando ? (
            <Cargando que="las novedades" />
          ) : novedades.error ? (
            <ErrorCarga que="las novedades" alReintentar={novedades.recargar} />
          ) : noticias.length > 0 ? (
            <div className="ncards">
              {noticias.map((noticia, i) => (
                <TarjetaNovedad key={noticia.id} noticia={noticia} indice={i} />
              ))}
            </div>
          ) : (
            <Vacio icono="news" titulo="Aún no hay novedades publicadas.">
              Cuando el instituto publique una novedad, aparece acá.
            </Vacio>
          )}
        </div>
      </section>

      <section className="sec band" aria-labelledby="t-carreras">
        <div className="wrap">
          <TituloSeccion
            id="t-carreras"
            eyebrow="Oferta académica"
            texto={`Contamos con ${carreras.total ? cantidadEnLetras(carreras.total) : 'cinco'}`}
            enfasis="tecnicaturas superiores"
          >
            <Link to="/carreras" className="btn ghost sm" data-r="">
              Ver todas las carreras <Flecha />
            </Link>
          </TituloSeccion>
          <p className="lead sec-bajada" data-r="">
            {dato('carreras_bajada')}
          </p>
          {carreras.cargando ? (
            <Cargando que="las carreras" />
          ) : carreras.error ? (
            <ErrorCarga que="las carreras" alReintentar={carreras.recargar} />
          ) : carreras.carreras.length > 0 ? (
            <div className="cgrid">
              {carreras.carreras.map((carrera, i) => (
                <TarjetaCarrera key={carrera.id} carrera={carrera} indice={i} />
              ))}
            </div>
          ) : (
            <Vacio icono="cap" titulo="Aún no hay carreras publicadas." />
          )}
        </div>
      </section>

      <section className="sec" aria-labelledby="t-accesos">
        <div className="wrap">
          <TituloSeccion id="t-accesos" texto="Accesos" enfasis="rápidos" />
          <div className="quick in-flow">
            {accesos.map((acceso, i) => (
              <AccesoRapido key={acceso.titulo} datos={acceso} indice={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 20 }} aria-labelledby="t-faq">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <TituloSeccion id="t-faq" texto="Preguntas" enfasis="frecuentes" />
          {faqs.cargando ? (
            <Cargando que="las preguntas frecuentes" />
          ) : faqs.error ? (
            <ErrorCarga que="las preguntas frecuentes" alReintentar={faqs.recargar} />
          ) : (
            <FaqAcordeon items={faqsDestacadas(faqs.faqs)} />
          )}
          <div data-r="" style={{ marginTop: 26 }}>
            <Enlace href="/faq" className="btn ghost">
              Ver todas las preguntas <Flecha />
            </Enlace>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
