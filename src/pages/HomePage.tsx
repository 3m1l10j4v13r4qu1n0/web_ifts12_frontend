import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { urlPublica } from '../api/endpoints';
import { mapNovedadesApiANoticias, slugDesdeNovedad } from '../api/mappers/novedad.mapper';
import CarruselFotos, { type FotoCarrusel } from '../components/diseno/CarruselFotos';
import {
  Cargando,
  ErrorCarga,
  type Estilo,
  Flecha,
  Nota,
  Ondas,
  Partido,
  PENDIENTE_CARGA,
  TituloSeccion,
  Vacio,
} from '../components/diseno/Kit';
import { TarjetaCarrera, TarjetaNovedad } from '../components/diseno/Tarjetas';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import { useCarreras } from '../hooks/useCarreras';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useFaqs, useSliderInstitucional } from '../hooks/useContenidoPublico';
import { useNovedades } from '../hooks/useNovedades';
import type { NovedadApi } from '../types/api/novedad.types';

/** Novedades que entran en la Home (la sección se titula “del último mes”). */
const NOVEDADES_HOME = 3;

/** Cuántas notas destacadas entran, como máximo, al carrusel de Inicio. */
const DESTACADAS_CARRUSEL = 3;

/**
 * Notas destacadas para el carrusel (28/11/2026): las novedades publicadas que el panel marca
 * como «Destacada», de la más reciente a la más vieja. Cada diapositiva lleva a su nota; si la
 * nota no tiene foto se muestra sobre un fondo del diseño.
 */
export function notasDestacadas(novedades: NovedadApi[]): FotoCarrusel[] {
  return novedades
    .filter((n) => n.destacado)
    .sort((a, b) => (b.fecha_publicacion ?? '').localeCompare(a.fecha_publicacion ?? ''))
    .slice(0, DESTACADAS_CARRUSEL)
    .map((n) => ({
      id: `nota-${n.id}`,
      etiqueta: 'Novedad destacada',
      titulo: n.titulo,
      src: n.imagen_url ? urlPublica(n.imagen_url) : undefined,
      alt: n.imagen_alt || n.titulo,
      href: `/noticias/${slugDesdeNovedad(n)}`,
      accion: 'Leer la nota',
    }));
}

/**
 * Leyenda institucional estable del convenio (profesor, 28/11/2026): texto fijo, breve y
 * discreto, sin campo propio en el panel.
 */
const CONVENIO_UPCN =
  'Institución educativa en convenio con la Unión del Personal Civil de la Nación (UPCN)';

/**
 * Inicio (28/11/2026): portada, Carreras, Novedades y preguntas de Ingresantes. Sin bloque de
 * Campus ni accesos rápidos: Campus y SIU están solo dentro de Alumnos y Docentes, y los accesos
 * rápidos pasaron a Alumnos. Las preguntas de Inicio son SOLO de Ingresantes: si faltan, no se
 * completan con preguntas de cursada.
 */
function HomePage() {
  const slider = useSliderInstitucional();
  const faqs = useFaqs('ingresantes');
  const carreras = useCarreras();
  const novedades = useNovedades();
  const { dato } = useConfiguracion();

  const fotosInstitucionales: FotoCarrusel[] = (slider.data ?? [])
    .slice()
    .sort((a, b) => (a.orden ?? 0) - (b.orden ?? 0))
    .map((item) => ({
      id: `slider-${item.id}`,
      etiqueta: item.subtitulo || 'Actividad institucional',
      titulo: item.titulo ?? '',
      src: urlPublica(item.imagen_url),
      alt: item.imagen_alt ?? item.titulo ?? 'Actividad del instituto',
    }));
  // Primero las notas destacadas (clicables) y después las fotos institucionales.
  const fotos = [...notasDestacadas(novedades.novedades), ...fotosInstitucionales];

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
            {dato('inicio_antetitulo') && (
              <span className="eyebrow" data-r="">
                {dato('inicio_antetitulo')}
              </span>
            )}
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
            <p className="convenio" data-r="" style={{ '--d': '.5s' } as Estilo}>
              {CONVENIO_UPCN}
            </p>
            {dato('inicio_bajada') && (
              <p className="sub" data-r="" style={{ '--d': '.55s' } as Estilo}>
                {dato('inicio_bajada')}
              </p>
            )}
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

      {/* Primero la oferta de carreras y después Novedades (profesor, 28/11/2026). */}
      <section className="sec band sec-carreras" aria-labelledby="t-carreras">
        <div className="wrap">
          <TituloSeccion id="t-carreras" eyebrow="Oferta académica" texto="Carreras" />
          {dato('carreras_bajada') && (
            <p className="lead sec-bajada" data-r="">
              {dato('carreras_bajada')}
            </p>
          )}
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

      <section className="sec" aria-labelledby="t-novedades">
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

      <section className="sec" style={{ paddingTop: 20 }} aria-labelledby="t-faq">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <TituloSeccion id="t-faq" eyebrow="Ingresantes" texto="Preguntas" enfasis="frecuentes" />
          {faqs.cargando ? (
            <Cargando que="las preguntas frecuentes" />
          ) : faqs.error ? (
            <ErrorCarga que="las preguntas frecuentes" alReintentar={faqs.recargar} />
          ) : faqs.faqs.length > 0 ? (
            <FaqAcordeon items={faqs.faqs} mostrarCategoria={false} />
          ) : (
            <Nota>{PENDIENTE_CARGA}</Nota>
          )}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
