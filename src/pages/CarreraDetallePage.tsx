import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { buscarCarreraPorSlug } from '../api/mappers/carrera.mapper';
import { DocumentosDiseno } from '../components/diseno/Documentos';
import Icono from '../components/diseno/Icono';
import {
  antetituloUtil,
  Cargando,
  EncabezadoDiseno,
  ErrorCarga,
  type Estilo,
  Flecha,
  irA,
  Migas,
  Nota,
  Ondas,
  Partido,
  PENDIENTE_CARGA,
  Pendiente,
} from '../components/diseno/Kit';
import { CuerpoDocente, MateriasDelPlan } from '../components/ui/ContenidoAcademico';
import { identidadCarrera } from '../constants/identidadCarreras';
import { useCarreras } from '../hooks/useCarreras';
import { useConfiguracion } from '../hooks/useConfiguracion';
import { useDocumentos } from '../hooks/useContenidoPublico';
import type { DocumentoApi } from '../types/api/contenido.schema';
import PaginaNoEncontrada from './PaginaNoEncontrada';

/**
 * En Gestión Parlamentaria y Políticas Culturales la resolución está dentro del mismo PDF del
 * plan: dos tarjetas descargaban el mismo archivo. Se muestra una sola, con un título que lo
 * dice (revisión del 26/11/2026). Los registros siguen separados en el panel.
 */
export function unirMismoArchivo(documentos: DocumentoApi[]): DocumentoApi[] {
  const vistos = new Map<string, DocumentoApi>();
  const resultado: DocumentoApi[] = [];
  for (const documento of documentos) {
    const clave = documento.archivo
      ? `archivo-${documento.archivo.id}`
      : (documento.url ?? `id-${documento.id}`);
    const previo = vistos.get(clave);
    if (previo) {
      if (previo.tipo !== documento.tipo) {
        const unido = { ...previo, titulo: 'Plan de estudios y resolución de aprobación' };
        resultado[resultado.indexOf(previo)] = unido;
        vistos.set(clave, unido);
      }
      continue;
    }
    vistos.set(clave, documento);
    resultado.push(documento);
  }
  return resultado;
}

/**
 * Apartados de la ficha, en orden. El índice «En esta carrera» se arma SOLO con los que se
 * muestran (sin anclas rotas): el cuerpo docente entra únicamente si la carrera lo publica.
 */
export function seccionesVisibles(mostrarCuerpoDocente: boolean): [string, string][] {
  return [
    ['s-plan', 'Plan de estudios'],
    ['s-pres', 'Presentación'],
    ['s-datos', 'Modalidad y horarios'],
    ['s-mat', 'Materias y correlatividades'],
    ...(mostrarCuerpoDocente ? ([['s-doc', 'Cuerpo docente']] as [string, string][]) : []),
  ];
}

/** «Matutino · 9:00 a 13:00 h»: turno y horario juntos, una sola vez (Edith, 26/11/2026). */
export function turnoYHorario(turno?: string, horario?: string): string | undefined {
  if (!turno && !horario) return undefined;
  const t = turno ? turno.replace(/^turno\s+/i, '') : '';
  const nombre = t ? t.charAt(0).toUpperCase() + t.slice(1) : '';
  return [nombre, horario].filter(Boolean).join(' · ');
}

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

/**
 * Ficha de carrera: plan de estudios primero (con su resolución), presentación, datos de
 * cursada, materias y —si la carrera lo publica— la nómina docente. Desde el 28/11/2026 el
 * índice y el cuerpo docente se muestran u ocultan por carrera desde el panel (ocultar no borra
 * datos) y no hay bloque «Otras carreras»: la oferta completa está en el menú.
 */
function CarreraDetallePage() {
  const { id } = useParams<{ id: string }>();
  const { carreras, cargando, error, recargar } = useCarreras();
  const { dato } = useConfiguracion();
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
  const mostrarDocentes = carrera.mostrarCuerpoDocente === true;
  const secciones = seccionesVisibles(mostrarDocentes);
  const cursada = turnoYHorario(carrera.turno, carrera.horario);
  const docs = documentos.data ?? [];
  const planes = docs.filter((d) => d.tipo === 'plan');
  const resoluciones = docs.filter((d) => d.tipo === 'resolucion');
  const documentosPlan = unirMismoArchivo([...planes, ...resoluciones]);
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
          {/* Turno, horario, modalidad y duración se muestran una sola vez, en «Modalidad y
              horarios» (revisión del 26/11/2026: no repetirlos en la cabecera). */}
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
                documentos={documentosPlan}
                consulta={documentos}
                vacio={PENDIENTE_CARGA}
              />
            </Seccion>
            <Seccion id="s-pres" titulo="Presentación">
              {carrera.descripcionBreve ? (
                <p className="lead" data-r="" style={{ maxWidth: 'none' }}>
                  {carrera.descripcionBreve}
                </p>
              ) : (
                <Nota>{PENDIENTE_CARGA}</Nota>
              )}
            </Seccion>
            <Seccion id="s-datos" titulo="Modalidad y horarios">
              <div className="facts facts-compactos" data-r="">
                <div>
                  <small>Título que otorga</small>
                  <b>{carrera.tituloOtorgado ?? <Pendiente />}</b>
                </div>
                <div>
                  <small>Duración</small>
                  <b>{duracion ?? <Pendiente />}</b>
                </div>
                <div>
                  <small>Turno</small>
                  <b>{cursada ?? <Pendiente />}</b>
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
                      <Pendiente />
                    )}
                  </b>
                </div>
              </div>
              {hibrida && dato('carreras_modalidad_hibrida_texto') && (
                <p className="muted" data-r="" style={{ marginTop: 14, fontSize: 15 }}>
                  {dato('carreras_modalidad_hibrida_texto')}
                </p>
              )}
            </Seccion>
            <Seccion id="s-mat" titulo="Materias y correlatividades">
              <MateriasDelPlan slug={carrera.id} />
            </Seccion>
            {/* Oculto por defecto (Edith: es información para quienes cursan). Se vuelve a
                mostrar desde Panel › Carreras sin recargar la nómina. */}
            {mostrarDocentes && (
              <Seccion id="s-doc" titulo="Cuerpo docente">
                <CuerpoDocente carreraId={carrera.apiId} />
              </Seccion>
            )}
          </div>
          <aside className="cd-aside" aria-label="Accesos de la carrera">
            <div className="abox dark" data-r="r" style={{ '--c': identidad.color } as Estilo}>
              <h3 className="h4">¿Querés inscribirte?</h3>
              {dato('ficha_preinscripcion_texto') && (
                <p style={{ color: '#d6ebf7', fontSize: 15, marginBottom: 14 }}>
                  {dato('ficha_preinscripcion_texto')}
                </p>
              )}
              <Link to="/ingresantes" className="btn sm ghost">
                Cómo inscribirme <Flecha />
              </Link>
            </div>
            <div className="abox" data-r="r" style={{ '--d': '.03s' } as Estilo}>
              <h3 className="h4">Consultar por esta carrera</h3>
              <Link
                className="lnk"
                style={{ '--c': identidad.color } as Estilo}
                to={`/contacto?carrera=${encodeURIComponent(carrera.id)}`}
              >
                Ir al formulario de consulta <Icono nombre="arrow" tamano={16} grosor={2.2} />
              </Link>
            </div>
            {carrera.mostrarIndice !== false && (
              <nav
                className="abox toc toc-discreto"
                data-r="r"
                style={{ '--d': '.06s' } as Estilo}
                aria-label="En esta carrera"
              >
                <h3 className="h4">En esta carrera</h3>
                {secciones.map(([ancla, etiqueta]) => (
                  <button key={ancla} type="button" onClick={() => irA(ancla)}>
                    {etiqueta}
                  </button>
                ))}
              </nav>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}

export default CarreraDetallePage;
