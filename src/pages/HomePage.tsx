import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { urlPublica } from '../api/endpoints';
import { mapNovedadesApiANoticias } from '../api/mappers/novedad.mapper';
import CarruselFotos, { type FotoCarrusel } from '../components/diseno/CarruselFotos';
import Icono from '../components/diseno/Icono';
import {
  Cargando,
  Chip,
  Enlace,
  ErrorCarga,
  type Estilo,
  Flecha,
  Nota,
  Ondas,
  Partido,
  Tarjeta,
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
import { ENLACES } from '../constants/enlaces';
import { useCarreras } from '../hooks/useCarreras';
import { useFaqs, useSliderInstitucional } from '../hooks/useContenidoPublico';
import { useNovedades } from '../hooks/useNovedades';
import type { FaqItem } from '../types/domain/sitio.types';

/** Novedades que entran en la Home (la sección se titula “del último mes”). */
const NOVEDADES_HOME = 3;

/** El diseño muestra 4 FAQ destacadas: dos de ingreso y dos de cursada/trámites. */
function faqsDestacadas(faqs: FaqItem[]): FaqItem[] {
  const ingreso = faqs.filter((faq) => faq.categoria === 'ingresantes').slice(0, 2);
  const cursada = faqs.filter((faq) => faq.categoria === 'estudiantes').slice(0, 2);
  const elegidas = [...ingreso, ...cursada];
  return elegidas.length >= 4 ? elegidas : faqs.slice(0, 4);
}

const ACCESOS: DatosAcceso[] = [
  ...(ENLACES.moodle
    ? [
        {
          titulo: 'Campus Virtual Moodle',
          detalle: 'Aula virtual del instituto',
          href: ENLACES.moodle,
          icono: 'laptop',
          color: '#2f61d6',
        },
      ]
    : []),
  ...(ENLACES.siu
    ? [
        {
          titulo: 'SIU · Autogestión',
          detalle: 'Sistema de autogestión académica',
          href: ENLACES.siu,
          icono: 'key',
          color: '#1d7aa3',
        },
      ]
    : []),
  {
    titulo: 'Preinscripción GCBA',
    detalle: ENLACES.inscripcion ? 'Portal oficial de la Ciudad' : 'Enlace oficial a confirmar',
    href: ENLACES.inscripcion || '/ingresantes',
    icono: 'clip',
    color: '#1e8a7e',
  },
  {
    titulo: 'Becas',
    detalle: 'Información a confirmar',
    href: '/estudiantes#b-otros',
    icono: 'award',
    color: '#4aa3d4',
  },
  {
    titulo: 'Constancias',
    detalle: 'Estudiantes › Preguntas frecuentes',
    href: '/estudiantes#b-faq',
    icono: 'doc',
    color: '#22a650',
  },
  {
    titulo: 'Mesas de examen',
    detalle: 'En el calendario académico',
    href: '/estudiantes#b-cal',
    icono: 'check',
    color: '#0b2c5e',
  },
  {
    titulo: 'Calendario académico',
    detalle: 'Estudiantes › Calendario',
    href: '/estudiantes#b-cal',
    icono: 'cal',
    color: '#1d7aa3',
  },
];

function HomePage() {
  const slider = useSliderInstitucional();
  const faqs = useFaqs();
  const carreras = useCarreras();
  const novedades = useNovedades();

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

  const turnos = useMemo(() => {
    const set = new Map<string, string>();
    for (const c of carreras.carreras) if (c.turno) set.set(c.turno, c.horario ?? '');
    return [...set.entries()];
  }, [carreras.carreras]);

  return (
    <main>
      <section className="hero">
        <div className="sphere a s1" aria-hidden="true" />
        <div className="dashring r1" aria-hidden="true" />
        <div className="sphere c s3" aria-hidden="true" />
        <div className="sphere b s2" aria-hidden="true" />
        <div className="wrap">
          <div>
            <span className="eyebrow" data-r="">
              Ministerio de Educación · GCBA
            </span>
            <h1 className="split">
              <span className="sr">Instituto de Formación Técnica Superior N.º 12</span>
              <Partido
                texto="Instituto de Formación Técnica Superior"
                base={0.15}
                paso={0.06}
                conTextoAccesible={false}
              />
              <span className="sw" aria-hidden="true">
                <span className="g" style={{ '--d': '.55s' } as Estilo}>
                  N.º&nbsp;12
                </span>
              </span>
            </h1>
            <p className="sub" data-r="" style={{ '--d': '.55s' } as Estilo}>
              Formación técnica superior, pública y de calidad, en el corazón de la Ciudad.
            </p>
            {carreras.total > 0 && (
              <div className="chips" data-r="" style={{ '--d': '.7s' } as Estilo}>
                <Chip color="#2f61d6">{carreras.total} tecnicaturas</Chip>
                {turnos.map(([turno, horario], i) => (
                  <Chip key={turno} color={i % 2 ? '#0b2c5e' : '#1d7aa3'}>
                    {turno}
                    {horario ? ` · ${horario}` : ''}
                  </Chip>
                ))}
              </div>
            )}
            <div className="cta" data-r="" style={{ '--d': '.85s' } as Estilo}>
              <Link to="/carreras" className="btn">
                Conocé las carreras <Flecha />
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
            <div className="upbadge">
              <img src="/img/diseno/upcn.webp" alt="UPCN" />
              <small>Entidad conveniante</small>
            </div>
          </div>
        </div>
        <Ondas />
      </section>

      {ENLACES.moodle && (
        <div className="wrap">
          <div className="campus" data-r="s">
            <span className="bi">
              <Icono nombre="laptop" tamano={24} />
            </span>
            <p>
              <b>Campus virtual</b>Accedé al campus para iniciar o continuar tu cursada.
            </p>
            <a className="btn sm" href={ENLACES.moodle} target="_blank" rel="noopener noreferrer">
              Ingresar al campus <Flecha externo />
            </a>
          </div>
        </div>
      )}

      <section className="sec" style={{ paddingBottom: 40 }} aria-labelledby="t-destacados">
        <div className="wrap">
          <TituloSeccion
            id="t-destacados"
            eyebrow="Accesos destacados"
            texto="Lo que más"
            enfasis="se busca"
          />
          <div className="cards">
            {ENLACES.moodle && (
              <Tarjeta
                datos={{
                  icono: 'laptop',
                  titulo: 'Campus virtual',
                  texto: 'Acceso al aula virtual y a la cursada.',
                  href: ENLACES.moodle,
                  color: '#2f61d6',
                  accion: 'Ingresar',
                }}
              />
            )}
            <Tarjeta
              indice={1}
              datos={{
                icono: 'clip',
                titulo: 'Preinscripción',
                texto: 'Inscripción a las tecnicaturas a través del GCBA.',
                href: '/ingresantes',
                color: '#1e8a7e',
                accion: 'Cómo inscribirme',
              }}
            />
            <Tarjeta
              indice={2}
              datos={{
                icono: 'cap',
                titulo: 'Carreras',
                texto: carreras.total
                  ? `Oferta académica del instituto: ${carreras.total} tecnicaturas.`
                  : 'Oferta académica del instituto.',
                href: '/carreras',
                color: '#1d7aa3',
                accion: 'Ver carreras',
              }}
            />
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 40 }} aria-labelledby="t-novedades">
        <div className="wrap">
          <TituloSeccion
            id="t-novedades"
            eyebrow="Novedades"
            texto="Novedades del"
            enfasis="último mes"
          >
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
            eyebrow={
              carreras.total ? `Oferta académica · ${carreras.total} carreras` : 'Oferta académica'
            }
            texto="Carreras"
          >
            <Link to="/carreras" className="btn ghost sm" data-r="">
              Ver todas las carreras <Flecha />
            </Link>
          </TituloSeccion>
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
          <TituloSeccion
            id="t-accesos"
            eyebrow="Accesos rápidos"
            texto="Todo a"
            enfasis="un clic"
          />
          <div className="quick in-flow">
            {ACCESOS.map((acceso, i) => (
              <AccesoRapido key={acceso.titulo} datos={acceso} indice={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 20 }} aria-labelledby="t-faq">
        <div className="wrap" style={{ maxWidth: 900 }}>
          <TituloSeccion
            id="t-faq"
            eyebrow="Preguntas frecuentes"
            texto="Respuestas sobre ingreso,"
            enfasis="cursada y trámites"
          />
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
