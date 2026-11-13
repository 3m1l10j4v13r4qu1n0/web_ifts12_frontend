import { Link, useParams } from 'react-router-dom';
import { buscarCarreraPorSlug } from '../api/mappers/carrera.mapper';
import AvisoCarga from '../components/ui/AvisoCarga';
import AvisoError from '../components/ui/AvisoError';
import Breadcrumb from '../components/ui/Breadcrumb';
import ContenidoAcademico from '../components/ui/ContenidoAcademico';
import Eyebrow from '../components/ui/Eyebrow';
import ListaDocumentos from '../components/ui/ListaDocumentos';
import Ondas from '../components/ui/Ondas';
import { DOCUMENTOS_CARRERAS } from '../constants/documentosInstitucionales';
import { ENLACES } from '../constants/enlaces';
import { useCarreras } from '../hooks/useCarreras';
import { useDocumentos } from '../hooks/useContenidoPublico';
import type { DocumentoApi } from '../types/api/contenido.schema';
import PaginaNoEncontrada from './PaginaNoEncontrada';

const PENDIENTE = 'PENDIENTE';
const A_CONFIRMAR = 'A confirmar por el instituto';

/** Índice "En esta carrera" del diseño Desktop 1440 (anclas a los bloques de la ficha). */
const ANCLAS_ESTA_CARRERA = [
  { id: 'presentacion', etiqueta: 'Presentación' },
  { id: 'modalidad-y-horarios', etiqueta: 'Modalidad y horarios' },
  { id: 'plan-de-estudios', etiqueta: 'Plan de estudios' },
  { id: 'materias-y-correlatividades', etiqueta: 'Materias y correlatividades' },
  { id: 'resoluciones', etiqueta: 'Resoluciones' },
  { id: 'cuerpo-docente', etiqueta: 'Cuerpo docente' },
] as const;

const ACCIONES_INSCRIPCION = {
  etiqueta: 'Inscripción oficial (GCBA)',
  queda: ENLACES.inscripcion === '',
};

const estilosSeccion = 'scroll-mt-52';
const estilosTituloSeccion = 'text-2xl font-bold text-texto';
const estilosCajaAccion =
  'mt-4 flex flex-col gap-4 rounded-xl border border-borde-suave bg-white p-5 sm:flex-row sm:items-center sm:justify-between';

function CarreraDetallePage() {
  const { id } = useParams<{ id: string }>();
  const { carreras, cargando, error, recargar } = useCarreras();

  // El backend no expone `GET /api/carreras/:id` (solo figura en el archivo muerto
  // `routes.py:61`), así que el detalle se resuelve contra la lista completa. Es la misma
  // consulta que el listado, que TanStack Query cachea: entrar al detalle no dispara un
  // segundo request.
  const carrera = id === undefined ? undefined : buscarCarreraPorSlug(carreras, id);
  const documentosApi = useDocumentos({ seccion: 'carreras', carrera_id: carrera?.apiId });

  if (cargando) {
    return (
      <main className="min-h-screen">
        <div className="border-b border-borde-suave bg-fondo">
          <div className="mx-auto max-w-contenido px-4 py-12">
            <h1 className="text-4xl font-semibold text-texto">Carrera</h1>
          </div>
        </div>
        <div className="mx-auto max-w-contenido px-4 py-14">
          <AvisoCarga que="la carrera" variante="ficha" />
        </div>
      </main>
    );
  }

  if (error !== null) {
    return (
      <main className="min-h-screen">
        <div className="border-b border-borde-suave bg-fondo">
          <div className="mx-auto max-w-contenido px-4 py-12">
            <h1 className="text-4xl font-semibold text-texto">Carrera</h1>
          </div>
        </div>
        <div className="mx-auto max-w-contenido px-4 py-14">
          <AvisoError que="la carrera" mensaje={error} alReintentar={recargar} />
        </div>
      </main>
    );
  }

  if (carrera === undefined) {
    return <PaginaNoEncontrada />;
  }

  const documento = DOCUMENTOS_CARRERAS[carrera.id];
  const otrasCarreras = carreras.filter((item) => item.id !== carrera.id);
  // Turno, horario y modalidad se administran por carrera (migración 0001). Sin dato, la
  // ficha dice "a confirmar": no se completa por inferencia.
  const turno = carrera.turno ?? A_CONFIRMAR;
  const modalidad = carrera.modalidad ?? A_CONFIRMAR;
  const horario = carrera.horario ?? A_CONFIRMAR;
  const duracion =
    carrera.duracion ??
    (carrera.duracionAnios !== undefined
      ? `${carrera.duracionAnios} ${carrera.duracionAnios === 1 ? 'año' : 'años'}`
      : (documento?.duracion ?? PENDIENTE));
  // Documentos administrados desde el panel. Si la API no responde o todavía no tiene el
  // plan cargado, se conserva el PDF que la V1 publicaba en /documentos.
  const docs: DocumentoApi[] = documentosApi.data ?? [];
  const planes = docs.filter((item) => item.tipo === 'plan');
  const resoluciones = docs.filter((item) => item.tipo === 'resolucion');
  const usarPdfV1 = planes.length === 0 && documento !== undefined && !documentosApi.isPending;

  return (
    <main className="min-h-screen">
      <div className="relative overflow-hidden bg-fondo">
        <div
          aria-hidden="true"
          className="resplandor-flotante pointer-events-none absolute -top-24 right-[-6rem] h-72 w-72 rounded-full bg-celeste-300/30 blur-3xl"
        />
        <div className="entrada-suave relative mx-auto max-w-contenido px-4 pt-12 pb-6">
          <Breadcrumb
            items={[
              { etiqueta: 'Inicio', href: '/' },
              { etiqueta: 'Carreras', href: '/carreras' },
              { etiqueta: carrera.nombre },
            ]}
          />
          <div className="mt-4">
            <Eyebrow seccion="cian">Carreras</Eyebrow>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-texto">
              {carrera.nombre}
            </h1>
            {/*
              Anotación del diseño (comentario UX/UI, no es copy visible):
              "Plantilla común para las 6 carreras (B5). Ejemplo con un nombre de ficha
              oficial; el resto del contenido queda PENDIENTE."
            */}
            {carrera.turno !== undefined && (
              <p className="mt-3 text-sm font-medium uppercase tracking-wide text-acento-700">
                Turno {carrera.turno.toLowerCase()}
                {carrera.horario !== undefined && ` · ${carrera.horario}`}
                {carrera.modalidad !== undefined &&
                  ` · Modalidad ${carrera.modalidad.toLowerCase()}`}
              </p>
            )}
          </div>
        </div>
        <Ondas className="text-white" />
      </div>

      <div className="mx-auto grid max-w-contenido grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <section
            id="presentacion"
            aria-labelledby="titulo-presentacion"
            className={estilosSeccion}
          >
            <h2 id="titulo-presentacion" className={estilosTituloSeccion}>
              Presentación
            </h2>
            {/*
              Anotación del diseño (comentario UX/UI, no es copy visible):
              "Imagen de la carrera · PENDIENTE (M1)" — la foto oficial se toma de los
              archivos del Drive en alta resolución.
            */}
            {/*
              El texto de presentación del diseño está marcado "PENDIENTE INSTITUCIONAL
              (fuente: ficha oficial del Drive)". El backend ya expone `descripcion`
              (`models.py:32`), así que se muestra ese dato real; si viene vacío, no se
              inventa texto institucional.
            */}
            {carrera.descripcionBreve !== '' ? (
              <p className="mt-4 leading-relaxed text-texto-suave">{carrera.descripcionBreve}</p>
            ) : (
              <p className="mt-4 leading-relaxed text-texto-suave">
                El texto de presentación se publica cuando el equipo de Análisis valide la ficha
                oficial de la carrera.
              </p>
            )}
          </section>

          {/*
            "Datos oficiales" va en su propio bloque (el índice lateral no lo lista, igual que
            en el diseño). Título, duración y resolución salen del plan vigente del apispec;
            si no hay plan activo o el campo viene en `null`, quedan PENDIENTE sin inventar.
          */}
          <section aria-labelledby="titulo-datos-oficiales">
            <h2 id="titulo-datos-oficiales" className={estilosTituloSeccion}>
              Datos oficiales
            </h2>
            <dl className="mt-4 divide-y divide-borde-suave rounded-xl border border-borde-suave bg-white">
              <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-medium text-texto-suave">Título que otorga</dt>
                <dd className="text-sm text-texto">{carrera.tituloOtorgado ?? PENDIENTE}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-medium text-texto-suave">Duración</dt>
                <dd className="text-sm text-texto">{duracion}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-medium text-texto-suave">Resolución ministerial</dt>
                <dd className="text-sm text-texto">{carrera.resolucion ?? PENDIENTE}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-medium text-texto-suave">Turno</dt>
                <dd className="text-sm text-texto">{turno}</dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
                <dt className="text-sm font-medium text-texto-suave">Modalidad</dt>
                <dd className="text-sm text-texto">{modalidad}</dd>
              </div>
            </dl>
          </section>

          <section
            id="modalidad-y-horarios"
            aria-labelledby="titulo-modalidad-y-horarios"
            className={estilosSeccion}
          >
            <h2 id="titulo-modalidad-y-horarios" className={estilosTituloSeccion}>
              Modalidad y horarios
            </h2>
            {/*
              Turno vespertino 18:30–22:30 h y matutino 9–13 h (solo Gestión Parlamentaria),
              según la devolución de Edith. Se leen de la carrera; si falta un dato, se aclara.
            */}
            <ul className="mt-4 flex flex-wrap gap-3">
              <li className="rounded-full border border-borde-suave bg-white px-4 py-2 text-sm text-texto">
                Turno: {turno.toLowerCase()}
              </li>
              <li className="rounded-full border border-borde-suave bg-white px-4 py-2 text-sm text-texto">
                Horario: {horario}
              </li>
              <li className="rounded-full border border-borde-suave bg-white px-4 py-2 text-sm text-texto">
                Modalidad: {modalidad.toLowerCase()}
              </li>
            </ul>
            {carrera.modalidad?.toLowerCase() === 'híbrida' && (
              <p className="mt-3 text-sm leading-relaxed text-texto-suave">
                La modalidad híbrida combina clases presenciales y virtuales. Las actividades
                virtuales pueden ser sincrónicas (en tiempo real) o asincrónicas, con materiales
                disponibles en el campus institucional.
              </p>
            )}
          </section>

          <section
            id="plan-de-estudios"
            aria-labelledby="titulo-plan-de-estudios"
            className={estilosSeccion}
          >
            <h2 id="titulo-plan-de-estudios" className={estilosTituloSeccion}>
              Plan de estudios
            </h2>
            {/*
              Anotación del diseño (comentario UX/UI, no es copy visible):
              "Plan de estudios vigente · Archivo oficial PENDIENTE · PDF" + botón
              "Descargar". El apispec expone el plan y su código, pero no un PDF del plan:
              el botón sigue deshabilitado hasta que exista el archivo.
            */}
            {usarPdfV1 ? (
              <div className={estilosCajaAccion}>
                <div>
                  <p className="font-medium text-texto">
                    {carrera.planNombre ?? 'Plan de estudios vigente'}
                  </p>
                  {carrera.planCodigo !== undefined && (
                    <p className="mt-1 text-sm text-texto-suave">Código: {carrera.planCodigo}</p>
                  )}
                  <p className="mt-1 text-sm text-texto-suave">
                    Documento compartido por el instituto.
                  </p>
                </div>
                <a
                  className="inline-flex min-h-11 items-center rounded-md border border-borde px-4 text-sm font-medium text-acento-700"
                  href={documento.archivo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Descargar plan (PDF)
                </a>
              </div>
            ) : (
              <ListaDocumentos
                documentos={planes}
                cargando={documentosApi.isPending && carrera.apiId !== undefined}
                error={documentosApi.isError && documento === undefined}
                etiqueta="Plan de estudios"
                mensajeVacio="El archivo oficial del plan se publica cuando esté disponible."
              />
            )}
          </section>

          <ContenidoAcademico slug={carrera.id} />

          <section
            id="resoluciones"
            aria-labelledby="titulo-resoluciones"
            className={estilosSeccion}
          >
            <h2 id="titulo-resoluciones" className={estilosTituloSeccion}>
              Resoluciones
            </h2>
            {carrera.resolucion !== undefined && (
              <p className="mt-3 text-sm text-texto-suave">
                Resolución registrada: {carrera.resolucion}
              </p>
            )}
            <ListaDocumentos
              documentos={resoluciones}
              cargando={documentosApi.isPending && carrera.apiId !== undefined}
              error={documentosApi.isError}
              etiqueta="Resoluciones"
              mensajeVacio="El archivo de la resolución de aprobación se publica cuando esté disponible."
            />
          </section>
        </div>

        <aside aria-label="Acciones y otras carreras" className="space-y-6">
          <section
            aria-labelledby="titulo-inscripcion"
            className="rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
          >
            <h2 id="titulo-inscripcion" className="text-lg font-semibold text-texto">
              ¿Querés inscribirte?
            </h2>
            <p className="mt-2 text-sm text-texto-suave">
              La inscripción se realiza en el sistema oficial del GCBA.
            </p>
            {/*
              Anotación del diseño (comentario UX/UI, no es copy visible):
              "PENDIENTE INSTITUCIONAL · URL oficial de inscripción".
            */}
            {ACCIONES_INSCRIPCION.queda ? (
              <p className="mt-4 text-sm text-texto-suave">
                El enlace oficial se publica cuando esté disponible.
              </p>
            ) : (
              <a
                href={ENLACES.inscripcion}
                className="mt-4 inline-block min-h-11 rounded-md bg-acento-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-acento-700"
                rel="noopener noreferrer"
              >
                {ACCIONES_INSCRIPCION.etiqueta}
              </a>
            )}
          </section>

          <section aria-labelledby="titulo-consultar">
            <h2 id="titulo-consultar" className="text-lg font-semibold text-texto">
              Consultar por esta carrera
            </h2>
            <Link
              to="/contacto"
              className="mt-4 block rounded-xl border border-borde-suave bg-white p-6 text-sm font-medium text-acento-700 transition-colors hover:border-acento-600"
            >
              Ir al formulario de consulta →
            </Link>
          </section>

          <nav
            aria-labelledby="titulo-esta-carrera"
            className="rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
          >
            <h2 id="titulo-esta-carrera" className="text-lg font-semibold text-texto">
              En esta carrera
            </h2>
            <ul className="mt-4 space-y-2">
              {ANCLAS_ESTA_CARRERA.map((ancla) => (
                <li key={ancla.id}>
                  <a
                    href={`#${ancla.id}`}
                    className="inline-block min-h-11 py-2 text-sm text-texto-suave transition-colors hover:text-acento-700"
                  >
                    {ancla.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {otrasCarreras.length > 0 && (
            <section
              aria-labelledby="titulo-otras"
              className="rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
            >
              <h2 id="titulo-otras" className="text-lg font-semibold text-texto">
                Otras carreras
              </h2>
              <ul className="mt-4 space-y-2">
                {otrasCarreras.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/carreras/${item.id}`}
                      className="text-sm text-texto-suave transition-colors hover:text-acento-700"
                    >
                      {item.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}

export default CarreraDetallePage;
