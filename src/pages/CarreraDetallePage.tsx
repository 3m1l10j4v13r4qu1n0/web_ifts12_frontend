import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { buscarCarreraPorSlug } from '../api/mappers/carrera.mapper';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import {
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
import PaginaNoEncontrada from './PaginaNoEncontrada';

const SECCIONES: [string, string][] = [
  ['s-pres', 'Presentación'],
  ['s-datos', 'Modalidad y horarios'],
  ['s-plan', 'Plan de estudios'],
  ['s-mat', 'Materias y correlatividades'],
  ['s-res', 'Resoluciones'],
  ['s-doc', 'Cuerpo docente'],
];

function Seccion({
  id,
  numero,
  titulo,
  children,
}: {
  id: string;
  numero: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section className="cd-sec" id={id} aria-labelledby={`${id}-t`}>
      <h2 data-r="" id={`${id}-t`}>
        <i aria-hidden="true">{numero}</i>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

/** Ficha de carrera del diseño aprobado, con datos de carreras, planes, documentos y nómina. */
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
  const indice = carreras.indexOf(carrera);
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
        <div
          className="sphere a"
          aria-hidden="true"
          style={{
            width: 170,
            height: 170,
            right: '7%',
            top: 50,
            animation: 'float 8s ease-in-out infinite',
          }}
        />
        <div
          className="dashring"
          aria-hidden="true"
          style={{ width: 250, height: 250, right: 'calc(7% - 40px)', top: 10 }}
        />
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
            <span className="eyebrow" style={{ '--c': identidad.color } as Estilo}>
              Carrera 0{indice + 1}
            </span>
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
              <Chip color="#22a650">Modalidad {carrera.modalidad.toLowerCase()}</Chip>
            )}
            {duracion && <Chip color="#4aa3d4">{duracion}</Chip>}
          </div>
        </div>
        <Ondas />
      </section>
      <section style={{ '--c': identidad.color } as Estilo}>
        <div className="wrap cd-layout">
          <div>
            <Seccion id="s-pres" numero="01" titulo="Presentación">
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
            <Seccion id="s-datos" numero="02" titulo="Modalidad y horarios">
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
                  <b>{carrera.turno ?? <Pendiente>A confirmar por el instituto</Pendiente>}</b>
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
                  <small>Resolución</small>
                  <b>
                    {carrera.resolucion ?? (
                      <button type="button" className="lnk" onClick={() => irA('s-res')}>
                        Ver Resoluciones
                      </button>
                    )}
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
            <Seccion id="s-plan" numero="03" titulo="Plan de estudios">
              <DocumentosDiseno
                documentos={planes}
                consulta={documentos}
                vacio="El archivo oficial del plan se publica cuando esté disponible."
              />
            </Seccion>
            <Seccion id="s-mat" numero="04" titulo="Materias y correlatividades">
              <MateriasDelPlan slug={carrera.id} />
            </Seccion>
            <Seccion id="s-res" numero="05" titulo="Resoluciones">
              <DocumentosDiseno
                documentos={resoluciones}
                consulta={documentos}
                vacio="El archivo de la resolución de aprobación se publica cuando esté disponible."
              />
            </Seccion>
            <Seccion id="s-doc" numero="06" titulo="Cuerpo docente">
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
