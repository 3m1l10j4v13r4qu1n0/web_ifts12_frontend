import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { buscarCarreraPorSlug } from '../api/mappers/carrera.mapper';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import {
  antetituloUtil,
  Cargando,
  Chip,
  EncabezadoDiseno,
  ErrorCarga,
  type Estilo,
  Flecha,
  irA,
  Migas,
  Nota,
  Ondas,
  Partido,
  Pendiente,
} from '../components/diseno/Kit';
import { CuerpoDocente, MateriasDelPlan } from '../components/ui/ContenidoAcademico';
import { identidadCarrera } from '../constants/identidadCarreras';
import { useCarreras } from '../hooks/useCarreras';
import { useDocumentos } from '../hooks/useContenidoPublico';
import { conTurno } from '../utils/textos';
import PaginaNoEncontrada from './PaginaNoEncontrada';

/** El plan de estudios va primero y reúne el plan y su resolución (reunión del 25/11/2026). */
const SECCIONES: [string, string][] = [
  ['s-plan', 'Plan de estudios'],
  ['s-pres', 'Presentación'],
  ['s-datos', 'Modalidad y horarios'],
  ['s-mat', 'Materias y correlatividades'],
  ['s-doc', 'Cuerpo docente'],
];

function Seccion({
  id,
  titulo,
  destacada = false,
  children,
}: {
  id: string;
  titulo: string;
  destacada?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={`cd-sec ${destacada ? 'cd-destacada' : ''}`}
      id={id}
      aria-labelledby={`${id}-t`}
    >
      <h2 data-r="" id={`${id}-t`}>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

/** Ficha de carrera: plan de estudios primero (con su resolución), datos, materias y nómina. */
function CarreraDetallePage() {
  const { id } = useParams<{ id: string }>();
  const { carreras, cargando, error, recargar } = useCarreras();
  const carrera = id === undefined ? undefined : buscarCarreraPorSlug(carreras, id);
  const documentos = useDocumentos({ seccion: 'carreras', carrera_id: carrera?.apiId });

  if (cargando || error) {
    return (
      <main>
        <EncabezadoDiseno
          migas={[{ etiqueta: 'Carreras', href: '/carreras' }, { etiqueta: 'Carrera' }]}
          eyebrow="Carrera"
          titulo="Carrera"
        />
        <section className="sec">
          <div className="wrap">
            {cargando ? (
              <Cargando que="la carrera" />
            ) : (
              <ErrorCarga que="la carrera" alReintentar={recargar} />
            )}
          </div>
        </section>
      </main>
    );
  }
  if (carrera === undefined) return <PaginaNoEncontrada />;

  const identidad = identidadCarrera(carrera.id, carrera.nombre);
  const otras = carreras.filter((item) => item.id !== carrera.id);
  const docs = documentos.data ?? [];
  const planes = docs.filter((d) => d.tipo === 'plan');
  const resoluciones = docs.filter((d) => d.tipo === 'resolucion');
  const hibrida = carrera.modalidad?.toLowerCase().startsWith('híbrida');
  const duracion =
    carrera.duracion ??
    (carrera.duracionAnios !== undefined
      ? `${carrera.duracionAnios} ${carrera.duracionAnios === 1 ? 'año' : 'años'}`
      : undefined);

  return (
    <main>
      <section className="cd-hero" style={{ '--c': identidad.color } as Estilo}>
        <div className="wrap">
          <Migas
            items={[{ etiqueta: 'Carreras', href: '/carreras' }, { etiqueta: identidad.corto }]}
          />
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }} data-r="">
            <span
              style={{
                width: 56,
                height: 56,
                borderRadius: 17,
                background: identidad.color,
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icono nombre={identidad.icono} tamano={28} grosor={1.8} />
            </span>
            {antetituloUtil('Tecnicatura superior', carrera.nombre) && (
              <span className="eyebrow" style={{ '--c': identidad.color } as Estilo}>
                Tecnicatura superior
              </span>
            )}
          </div>
          <h1 className="split">
            <Partido texto={carrera.nombre} base={0.1} paso={0.05} />
          </h1>
          <div
            className="chips"
            data-r=""
            style={{ display: 'flex', gap: 10, flexWrap: 'wrap', '--d': '.4s' } as Estilo}
          >
            {carrera.turno && (
              <Chip color={identidad.color}>
                Turno {carrera.turno.toLowerCase()}
                {carrera.horario ? ` · ${carrera.horario}` : ''}
              </Chip>
            )}
            {carrera.modalidad && (
              <Chip color="#1d7aa3">Modalidad {carrera.modalidad.toLowerCase()}</Chip>
            )}
            {duracion && <Chip color="#4aa3d4">{duracion}</Chip>}
          </div>
        </div>
        <Ondas />
      </section>
      <section style={{ '--c': identidad.color } as Estilo}>
        <div className="wrap cd-layout">
          <div>
            <Seccion id="s-plan" titulo="Plan de estudios" destacada>
              <p className="muted" data-r="" style={{ marginTop: 0, fontSize: 15.5 }}>
                El plan de estudios y la resolución que lo aprueba
                {carrera.resolucion ? ` (Res. ${carrera.resolucion})` : ''}.
              </p>
              <DocumentosDiseno
                documentos={[...planes, ...resoluciones]}
                consulta={documentos}
                vacio="El plan de estudios y su resolución se publican cuando el instituto los valide."
              />
            </Seccion>
            <Seccion id="s-pres" titulo="Presentación">
              {carrera.descripcionBreve ? (
                <p className="lead" data-r="" style={{ maxWidth: 'none' }}>
                  {carrera.descripcionBreve}
                </p>
              ) : (
                <Nota>
                  El texto de presentación se publica cuando el instituto valide la ficha de la
                  carrera.
                </Nota>
              )}
            </Seccion>
            <Seccion id="s-datos" titulo="Modalidad y horarios">
              <div className="facts" data-r="">
                <div>
                  <small>Título que otorga</small>
                  <b>
                    {carrera.tituloOtorgado ?? <Pendiente>A confirmar por el instituto</Pendiente>}
                  </b>
                </div>
                <div>
                  <small>Duración</small>
                  <b>{duracion ?? <Pendiente>A confirmar por el instituto</Pendiente>}</b>
                </div>
                <div>
                  <small>Turno</small>
                  <b>
                    {carrera.turno ? (
                      conTurno(carrera.turno)
                    ) : (
                      <Pendiente>A confirmar por el instituto</Pendiente>
                    )}
                  </b>
                </div>
                <div>
                  <small>Horario</small>
                  <b>{carrera.horario ?? <Pendiente>A confirmar por el instituto</Pendiente>}</b>
                </div>
                <div>
                  <small>Modalidad</small>
                  <b>
                    {carrera.modalidad ? (
                      hibrida ? (
                        `${carrera.modalidad}: presencial y virtual`
                      ) : (
                        carrera.modalidad
                      )
                    ) : (
                      <Pendiente>A confirmar por el instituto</Pendiente>
                    )}
                  </b>
                </div>
                <div>
                  <small>Plan de estudios</small>
                  <b>
                    <button type="button" className="lnk" onClick={() => irA('s-plan')}>
                      {carrera.resolucion ? `Res. ${carrera.resolucion}` : 'Ver plan de estudios'}
                    </button>
                  </b>
                </div>
              </div>
              {hibrida && (
                <p className="muted" data-r="" style={{ marginTop: 14, fontSize: 15 }}>
                  La modalidad híbrida combina clases presenciales y virtuales. Las actividades
                  virtuales pueden ser sincrónicas (en tiempo real) o asincrónicas, con materiales
                  en el campus institucional.
                </p>
              )}
            </Seccion>
            <Seccion id="s-mat" titulo="Materias y correlatividades">
              <MateriasDelPlan slug={carrera.id} />
            </Seccion>
            <Seccion id="s-doc" titulo="Cuerpo docente">
              <CuerpoDocente carreraId={carrera.apiId} />
            </Seccion>
          </div>
          <aside className="cd-aside" aria-label="Accesos de la carrera">
            <div className="abox dark" data-r="r" style={{ '--c': identidad.color } as Estilo}>
              <h3 className="h4">¿Querés inscribirte?</h3>
              <p style={{ color: '#d6ebf7', fontSize: 15, marginBottom: 14 }}>
                La preinscripción es online, en el portal del Gobierno de la Ciudad.
              </p>
              <Link to="/ingresantes" className="btn sm ghost">
                Cómo inscribirme <Flecha />
              </Link>
            </div>
            <div className="abox" data-r="r" style={{ '--d': '.03s' } as Estilo}>
              <h3 className="h4">Consultar por esta carrera</h3>
              <Link className="lnk" style={{ '--c': identidad.color } as Estilo} to="/contacto">
                Ir al formulario de consulta <Icono nombre="arrow" tamano={16} grosor={2.2} />
              </Link>
            </div>
            <nav
              className="abox toc"
              data-r="r"
              style={{ '--d': '.06s' } as Estilo}
              aria-label="En esta carrera"
            >
              <h3 className="h4">En esta carrera</h3>
              {SECCIONES.map(([ancla, etiqueta]) => (
                <button key={ancla} type="button" onClick={() => irA(ancla)}>
                  {etiqueta}
                </button>
              ))}
            </nav>
            {otras.length > 0 && (
              <div className="abox" data-r="r" style={{ '--d': '.12s' } as Estilo}>
                <h3 className="h4">Otras carreras</h3>
                <div className="others">
                  {otras.map((otra) => {
                    const o = identidadCarrera(otra.id, otra.nombre);
                    return (
                      <Link
                        key={otra.id}
                        to={`/carreras/${otra.id}`}
                        style={{ '--c': o.color } as Estilo}
                      >
                        <i />
                        {o.corto}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}

export default CarreraDetallePage;
