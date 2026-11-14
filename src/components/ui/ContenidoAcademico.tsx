import { useCuerpoDocente, usePlanPublico } from '../../hooks/useContenidoPublico';
import type { Estilo } from '../diseno/Kit';
import { Cargando, ErrorCarga, Nota } from '../diseno/Kit';

/** Texto validado por el instituto (devolución de Edith, 13/11/2026). */
export const TEXTO_MATERIAS =
  'A continuación encontrarás el listado de asignaturas de la carrera y el año/cuatrimestre al cual pertenecen. Para detalles sobre el régimen de correlatividades asociado, podés revisar atentamente el plan de estudios.';
/** Variante para los planes que la fuente organiza por área formativa (sin año). */
export const TEXTO_MATERIAS_AREAS =
  'A continuación encontrarás el listado de asignaturas de la carrera, organizadas según el área formativa a la que pertenecen en el plan de estudios. Para detalles sobre el régimen de correlatividades asociado, podés revisar atentamente el plan de estudios.';

const PREFIJO_PP = /^PP\s*[IVX]*\s*:?\s*/i;
const esPractica = (nombre: string) => /^PP(\s|[IVX]|:)/i.test(nombre);

function Materia({ nombre }: { nombre: string }) {
  const pp = esPractica(nombre);
  return (
    <div className={`mat ${pp ? 'pp' : ''}`}>
      <i />
      <span>
        {pp ? nombre.replace(PREFIJO_PP, '') : nombre}
        {pp && <small className="pp-et"> (PP)</small>}
      </span>
    </div>
  );
}

const ordinal = (n: number) => `${n}.º`;

interface Fila {
  anio: number | null;
  area?: string | null;
  cuatrimestre: number | null;
  materia: { id: number; nombre: string };
}

function PlanPorAnio({ filas }: { filas: Fila[] }) {
  const anios = [...new Set(filas.map((f) => f.anio as number))].sort((a, b) => a - b);
  return (
    <div className="plan">
      {anios.map((anio) => {
        const delAnio = filas.filter((f) => f.anio === anio);
        const cuatris = [...new Set(delAnio.map((f) => f.cuatrimestre))];
        return (
          <div
            key={anio}
            className="yr"
            data-r=""
            style={{ '--d': `${(anio * 0.07).toFixed(2)}s` } as Estilo}
          >
            <h4>
              {ordinal(anio)} año <small>{delAnio.length} espacios</small>
            </h4>
            {cuatris.map((c) => (
              <div key={c ?? 'anual'}>
                <div className="cuat">
                  {c ? `${ordinal(c)} cuatrimestre` : 'Sin cuatrimestre asignado'}
                </div>
                {delAnio
                  .filter((f) => f.cuatrimestre === c)
                  .map((f) => (
                    <Materia key={f.materia.id} nombre={f.materia.nombre} />
                  ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function PlanPorArea({ filas }: { filas: Fila[] }) {
  const areas = [...new Set(filas.map((f) => f.area ?? 'Sin área'))];
  return (
    <div className="plan two">
      {areas.map((area, i) => {
        const delArea = filas.filter((f) => (f.area ?? 'Sin área') === area);
        return (
          <div
            key={area}
            className="yr"
            data-r=""
            style={{ '--d': `${(i * 0.06).toFixed(2)}s` } as Estilo}
          >
            <h4>
              {area} <small>{delArea.length} espacios</small>
            </h4>
            {delArea.map((f) => (
              <Materia key={f.materia.id} nombre={f.materia.nombre} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

/** Bloque 04 de la ficha: materias del plan vigente (por año o por área). */
export function MateriasDelPlan({ slug }: { slug: string }) {
  const { consulta, existePlan } = usePlanPublico(slug);
  const filas: Fila[] = consulta.data?.materias ?? [];
  const porArea = filas.length > 0 && filas.every((f) => f.anio === null);
  const conAnio = filas.filter((f) => f.anio !== null);
  const sinAnio = filas.filter((f) => f.anio === null);
  return (
    <>
      <p data-r="" style={{ color: 'var(--ink2)', marginBottom: 18 }}>
        {porArea ? TEXTO_MATERIAS_AREAS : TEXTO_MATERIAS}
      </p>
      {consulta.isError ? (
        <ErrorCarga que="las materias" alReintentar={() => void consulta.refetch()} />
      ) : existePlan && consulta.isPending ? (
        <Cargando que="las materias" />
      ) : filas.length ? (
        <>
          {porArea ? (
            <PlanPorArea filas={filas} />
          ) : (
            <>
              <PlanPorAnio filas={conAnio} />
              {sinAnio.length > 0 && (
                <div style={{ marginTop: 14 }}>
                  <PlanPorArea filas={sinAnio} />
                </div>
              )}
            </>
          )}
          {filas.some((f) => esPractica(f.materia.nombre)) && (
            <p className="muted" data-r="" style={{ marginTop: 12, fontSize: 14.5 }}>
              <span className="pp-et">(PP)</span> Prácticas profesionalizantes.
            </p>
          )}
        </>
      ) : (
        <Nota>
          El listado de asignaturas de esta carrera todavía no está cargado. Mientras tanto, podés
          consultarlo en el plan de estudios.
        </Nota>
      )}
    </>
  );
}

const iniciales = (nombre: string) =>
  nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

/**
 * Bloque 06: cuerpo docente, tal como lo informa el instituto (`GET /cuerpo-docente`).
 * Con materias si la fuente las indica; solo nombres si no. Sin nómina, lo dice.
 */
export function CuerpoDocente({ carreraId }: { carreraId?: number }) {
  const consulta = useCuerpoDocente(carreraId);
  const filas = consulta.data ?? [];
  if (consulta.isError)
    return <ErrorCarga que="el cuerpo docente" alReintentar={() => void consulta.refetch()} />;
  if (carreraId !== undefined && consulta.isPending) return <Cargando que="el cuerpo docente" />;
  if (filas.length === 0) {
    return (
      <Nota>
        La nómina del cuerpo docente de esta carrera se publica cuando el instituto la envíe.
      </Nota>
    );
  }
  if (filas.some((f) => f.materias)) {
    return (
      <div className="dm" data-r="">
        {filas.map((f) => (
          <div key={f.id}>
            <b>{f.nombre}</b>
            {f.materias && <small>{f.materias}</small>}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="people" data-r="">
      {filas.map((f) => (
        <span key={f.id} className="person">
          <b aria-hidden="true">{iniciales(f.nombre)}</b>
          {f.nombre}
        </span>
      ))}
    </div>
  );
}
