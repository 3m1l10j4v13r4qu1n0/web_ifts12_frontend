import { usePlanPublico } from '../../hooks/useContenidoPublico';

/** Texto definitivo validado por el instituto (devolución de Edith, 13/11/2026). */
export const TEXTO_MATERIAS =
  'A continuación encontrarás el listado de asignaturas de la carrera y el año/cuatrimestre al cual pertenecen. Para detalles sobre el régimen de correlatividades asociado, podés revisar atentamente el plan de estudios.';

/**
 * Materias del plan vigente y cuerpo docente vinculado. El apartado "Programas" se quitó
 * por pedido del instituto (no se cargan programas individuales); `programa_url` sigue en
 * la base y en el panel, solo deja de publicarse.
 *
 * El cuerpo docente se arma solo con relaciones verificables (docente ↔ materia del plan).
 * No se publican correos: la ficha muestra nombres.
 */
export default function ContenidoAcademico({ slug }: { slug: string }) {
  const { consulta, materias, existePlan } = usePlanPublico(slug);
  const filas = consulta.data?.materias ?? [];
  const ids = new Set(filas.map((fila) => fila.materia.id));
  const detalles = (materias.data ?? []).filter((item) => ids.has(item.id));
  const docentes = [
    ...new Map(
      detalles.flatMap((materia) => materia.docentes ?? []).map((docente) => [docente.id, docente]),
    ).values(),
  ].sort((a, b) => a.apellido.localeCompare(b.apellido, 'es'));
  return (
    <>
      <section
        id="materias-y-correlatividades"
        aria-labelledby="titulo-materias"
        className="scroll-mt-52"
      >
        <h2 id="titulo-materias" className="text-2xl font-bold">
          Materias y correlatividades
        </h2>
        <p className="mt-3 leading-relaxed text-texto-suave">{TEXTO_MATERIAS}</p>
        {consulta.isError || materias.isError ? (
          <p role="alert" className="mt-4">
            No se pudo consultar la información académica. Volvé a cargar la página.
          </p>
        ) : existePlan && consulta.isPending ? (
          <p role="status" className="mt-4">
            Cargando materias…
          </p>
        ) : filas.length ? (
          <div className="mt-4 overflow-x-auto rounded-xl border border-borde-suave bg-white">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Asignaturas por año y cuatrimestre</caption>
              <thead className="bg-fondo">
                <tr>
                  <th scope="col" className="p-3">
                    Año
                  </th>
                  <th scope="col" className="p-3">
                    Cuatrimestre
                  </th>
                  <th scope="col" className="p-3">
                    Materia
                  </th>
                </tr>
              </thead>
              <tbody>
                {filas.map((fila) => (
                  <tr key={fila.materia.id} className="border-t border-borde-suave">
                    <td className="p-3">{fila.anio}</td>
                    <td className="p-3">{fila.cuatrimestre ?? '—'}</td>
                    <td className="p-3">{fila.materia.nombre}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-borde bg-fondo p-5 text-sm text-texto-suave">
            El listado de asignaturas de esta carrera todavía no está cargado. Mientras tanto, podés
            consultarlo en el plan de estudios.
          </p>
        )}
      </section>
      <section id="cuerpo-docente" aria-labelledby="titulo-cuerpo-docente" className="scroll-mt-52">
        <h2 id="titulo-cuerpo-docente" className="text-2xl font-bold">
          Cuerpo docente
        </h2>
        {docentes.length ? (
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {docentes.map((docente) => (
              <li
                key={docente.id}
                className="tarjeta-elevable rounded-lg border border-borde-suave bg-white p-4"
              >
                {docente.nombre} {docente.apellido}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 rounded-xl border border-dashed border-borde bg-fondo p-5 text-sm text-texto-suave">
            La nómina se publica cuando esté vinculada a las materias del plan.
          </p>
        )}
      </section>
    </>
  );
}
