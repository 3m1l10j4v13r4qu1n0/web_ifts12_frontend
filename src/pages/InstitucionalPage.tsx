import EncabezadoPagina from '../components/layout/EncabezadoPagina';
import ListaDocumentos from '../components/ui/ListaDocumentos';
import Revelar from '../components/ui/Revelar';
import { useDocumentos, usePersonas } from '../hooks/useContenidoPublico';
import type { PersonaApi } from '../types/api/contenido.schema';

/** Grupos de personas del archivo «Nosotros» del instituto, en el orden del documento. */
const GRUPOS: { id: string; titulo: string }[] = [
  { id: 'autoridades', titulo: 'Autoridades' },
  { id: 'consejo_directivo', titulo: 'Consejo Directivo' },
  { id: 'equipo_pedagogico', titulo: 'Asesoría pedagógica y tutoría' },
  { id: 'jtp', titulo: 'Jefes de Trabajos Prácticos (JTP)' },
  { id: 'atp', titulo: 'Ayudantes de Trabajo Práctico (ATP)' },
  { id: 'bedelia', titulo: 'Equipo de Bedelía' },
  { id: 'administrativo', titulo: 'Plantel administrativo' },
];

/**
 * Estructura de autoridades del export `07 · Institucional`. Anotación del diseño (comentario
 * UX/UI, no es copy visible): "Ejemplos de cargo = estructura, no dato (B7)" y "PENDIENTE
 * INSTITUCIONAL · validar con Nosotros/Drive (B7)": los tres bloques son la estructura del
 * diseño, no nombres ni cargos reales.
 */

/**
 * Filas de la tabla Bedelía del export (RF-29). Anotación del diseño (comentario UX/UI, no es
 * copy visible): "Pendiente definir si se publican datos individuales o información genérica
 * del rol" y celdas "PENDIENTE": no hay datos oficiales publicados y no se inventan.
 */
const FILAS_BEDELIA: {
  id: string;
  anio: string;
  bedel: string;
  horario: string;
  contacto: string;
}[] = [
  {
    id: 'anio-1',
    anio: '1.er año',
    bedel: 'PENDIENTE',
    horario: 'PENDIENTE',
    contacto: 'PENDIENTE',
  },
  {
    id: 'anio-2',
    anio: '2.º año',
    bedel: 'PENDIENTE',
    horario: 'PENDIENTE',
    contacto: 'PENDIENTE',
  },
  {
    id: 'anio-3',
    anio: '3.er año',
    bedel: 'PENDIENTE',
    horario: 'PENDIENTE',
    contacto: 'PENDIENTE',
  },
];

/**
 * Documentos de Normativa del export (RF-20). Anotación del diseño (comentario UX/UI, no es
 * copy visible): "Archivo oficial PENDIENTE · PDF" + botón "Descargar". Los archivos todavía
 * no existen: se muestran como mensaje de proceso con la descarga deshabilitada (patrón de T4).
 */
/**
 * Enlaces de interés institucional del export (RF-33). Anotación del diseño (comentario UX/UI,
 * no es copy visible): "Externo · URL PENDIENTE": las URLs oficiales siguen pendientes y no se
 * inventan.
 */
const ENLACES_INSTITUCIONALES = [
  { id: 'ciudad-bilingue', titulo: 'Ciudad Bilingüe' },
  { id: 'centro-simulacion', titulo: 'Centro de Simulación' },
];

function TarjetaPersona({ persona }: { persona: PersonaApi }) {
  return (
    <li className="tarjeta-elevable rounded-xl border border-borde-suave bg-white p-5 shadow-suave">
      <h4 className="text-base font-semibold text-texto">{persona.nombre}</h4>
      {persona.cargo && <p className="mt-1 text-sm text-texto-suave">{persona.cargo}</p>}
    </li>
  );
}

function InstitucionalPage() {
  const personas = usePersonas();
  const normativa = useDocumentos({ seccion: 'institucional' });
  const lista = personas.data ?? [];
  return (
    <main className="min-h-screen">
      <EncabezadoPagina
        breadcrumb={[{ etiqueta: 'Inicio', href: '/' }, { etiqueta: 'Institucional' }]}
        eyebrow="El instituto"
        seccion="rojo"
        titulo="Institucional"
        descripcion="Historia, autoridades, bedelía, normativa y enlaces de interés del IFTS N.º 12."
      />

      {/*
        Anotaciones del diseño (comentario UX/UI, no es copy visible): las refs de la bajada
        original "(RF-18 · RF-19 · RF-20 · RF-29 · RF-33)" no se renderizan (guard
        anti-anotaciones).
      */}
      <div className="mx-auto max-w-contenido space-y-14 px-4 py-12">
        <section aria-labelledby="titulo-historia">
          <h2 id="titulo-historia" className="text-2xl font-bold text-texto">
            Historia del IFTS N.º 12
          </h2>
          {/*
            Anotación del diseño (comentario UX/UI, no es copy visible): "Texto de historia y
            presentación del instituto · PENDIENTE INSTITUCIONAL (I6)" y "PENDIENTE
            INSTITUCIONAL · historia oficial". El texto oficial todavía no existe: se muestra
            como mensaje de proceso (no se inventa contenido).
          */}
          <p className="mt-6 rounded-xl border border-borde-suave bg-white p-6 text-texto-suave">
            El instituto publica el texto de historia y presentación cuando esté validado por el
            equipo institucional.
          </p>
          {/*
            Anotación del diseño (comentario UX/UI, no es copy visible):
            "Foto institucional · PENDIENTE (M1)". La imagen todavía no existe.
          */}
          <div className="mt-4 rounded-xl border border-dashed border-borde bg-fondo p-6 text-sm text-texto-suave">
            La foto institucional se publica cuando esté disponible.
          </div>
        </section>

        <section aria-labelledby="titulo-autoridades">
          <h2 id="titulo-autoridades" className="text-2xl font-bold text-texto">
            Nosotros
          </h2>
          <p className="mt-2 text-texto-suave">
            Autoridades, Consejo Directivo y equipos del instituto.
          </p>
          {personas.isPending ? (
            <p role="status" className="mt-6 text-sm text-texto-suave">
              Cargando…
            </p>
          ) : personas.isError ? (
            <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm">
              No se pudo consultar la información institucional. Volvé a cargar la página.
            </p>
          ) : lista.length === 0 ? (
            <p className="mt-6 rounded-xl border border-borde-suave bg-white p-6 text-texto-suave">
              El instituto publica los nombres y cargos cuando estén verificados.
            </p>
          ) : (
            <div className="mt-6 space-y-10">
              {GRUPOS.map((grupo) => {
                const integrantes = lista.filter((persona) => persona.grupo === grupo.id);
                if (integrantes.length === 0) return null;
                return (
                  <Revelar key={grupo.id}>
                    <h3 className="text-lg font-semibold text-texto">{grupo.titulo}</h3>
                    <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {integrantes.map((persona) => (
                        <TarjetaPersona key={persona.id} persona={persona} />
                      ))}
                    </ul>
                  </Revelar>
                );
              })}
            </div>
          )}
        </section>

        <section aria-labelledby="titulo-bedelia">
          <h2 id="titulo-bedelia" className="text-2xl font-bold text-texto">
            Bedelía
          </h2>
          <p className="mt-2 text-texto-suave">Horarios y puntos de contacto por año.</p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-borde-suave bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">Datos de bedelía por año de cursada</caption>
              <thead className="bg-fondo">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold text-texto">
                    Año / carrera
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-texto">
                    Bedel/a
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-texto">
                    Horario
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold text-texto">
                    Contacto
                  </th>
                </tr>
              </thead>
              <tbody>
                {FILAS_BEDELIA.map((fila) => (
                  <tr key={fila.id} className="border-t border-borde-suave">
                    <th scope="row" className="px-4 py-3 align-top font-medium text-texto">
                      {fila.anio}
                    </th>
                    <td className="px-4 py-3 align-top text-texto-suave">{fila.bedel}</td>
                    <td className="px-4 py-3 align-top text-texto-suave">{fila.horario}</td>
                    <td className="px-4 py-3 align-top text-texto-suave">{fila.contacto}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="titulo-normativa">
          <h2 id="titulo-normativa" className="text-2xl font-bold text-texto">
            Normativa
          </h2>
          <p className="mt-2 text-texto-suave">
            Régimen de Convivencia: código que rige la relación entre estudiantes, cuerpo docente y
            bedelía.
          </p>

          <ListaDocumentos
            documentos={normativa.data ?? []}
            cargando={normativa.isPending}
            error={normativa.isError}
            etiqueta="Normativa institucional"
            mensajeVacio="La normativa institucional se publica cuando esté disponible."
          />
          <p className="mt-3 text-sm text-texto-suave">
            Régimen de Estudios y Enseñanza (asistencias, regularidad, promociones y turnos de
            exámenes finales): el documento se publica cuando el instituto lo envíe.
          </p>
        </section>

        <section aria-labelledby="titulo-enlaces">
          <h2 id="titulo-enlaces" className="text-2xl font-bold text-texto">
            Enlaces de interés institucional
          </h2>
          <p className="mt-2 text-texto-suave">Enlaces externos.</p>

          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {ENLACES_INSTITUCIONALES.map((enlace) => (
              <li
                key={enlace.id}
                className="flex flex-col rounded-xl border border-borde-suave bg-white p-5 shadow-suave"
              >
                <h3 className="text-base font-semibold text-texto">{enlace.titulo}</h3>
                <div className="mt-4">
                  <span
                    aria-disabled="true"
                    className="inline-flex min-h-11 items-center rounded-md border border-borde bg-fondo px-3 text-sm font-medium text-texto-suave"
                  >
                    Enlace oficial próximamente
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

export default InstitucionalPage;
