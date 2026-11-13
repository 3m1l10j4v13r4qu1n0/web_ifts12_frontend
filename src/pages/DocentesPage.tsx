import EncabezadoPagina from '../components/layout/EncabezadoPagina';
import Button from '../components/ui/Button';
import ListaDocumentos from '../components/ui/ListaDocumentos';
import { ENLACES } from '../constants/enlaces';
import { useDocumentos } from '../hooks/useContenidoPublico';
import type { DocumentoApi } from '../types/api/contenido.schema';

/**
 * Contenido pedido por el instituto para Docentes (devolución de Edith, 13/11/2026). Cada
 * ítem muestra los documentos o enlaces que el panel cargue en la sección "docentes" con
 * esas palabras en el título; sin carga, queda "próximamente" (no se reemplaza por una
 * página genérica).
 */
const TRAMITES_DOCENTES = [
  {
    id: 'cronograma',
    titulo: 'Cronograma de presencialidad y virtualidad',
    claves: ['cronograma'],
  },
  {
    id: 'ddjj',
    titulo: 'Declaración jurada (DDJJ)',
    claves: ['ddjj', 'declaración jurada', 'declaracion jurada'],
  },
  {
    id: 'licencias',
    titulo: 'Licencias médicas',
    claves: ['licencia', 'apto médico', 'apto medico'],
  },
  { id: 'cargos', titulo: 'Oferta de cargos de IFTS', claves: ['oferta de cargos', 'cargos'] },
];

function coincide(documento: DocumentoApi, claves: string[]): boolean {
  const titulo = documento.titulo.toLowerCase();
  return claves.some((clave) => titulo.includes(clave));
}

/**
 * Accesos de interés del export. Moodle y SIU son servicios externos (RF-12/RF-17) cuyas URL
 * oficiales están pendientes (`ENLACES`); el calendario reutiliza la sección de Estudiantes.
 */
const ACCESOS_DOCENTES = [
  {
    id: 'moodle',
    titulo: 'Campus Virtual Moodle',
    descripcion: 'Aulas virtuales. Servicio externo.',
    cta: 'Ingresar a Moodle',
  },
  {
    id: 'calendario',
    titulo: 'Calendario académico',
    descripcion: 'Fechas del ciclo lectivo.',
    cta: 'Ver el calendario',
  },
  {
    id: 'siu',
    titulo: 'SIU · Autogestión',
    descripcion: 'Gestión académica. Servicio externo.',
    cta: 'Ingresar a SIU',
  },
];

function DocentesPage() {
  const documentos = useDocumentos({ seccion: 'docentes' });
  const todos = documentos.data ?? [];
  const usados = new Set<number>();
  const porTramite = TRAMITES_DOCENTES.map((tramite) => {
    const propios = todos.filter((documento) => coincide(documento, tramite.claves));
    for (const documento of propios) usados.add(documento.id);
    return { ...tramite, documentos: propios };
  });
  const otros = todos.filter((documento) => !usados.has(documento.id));

  const urlPorAcceso: Record<string, string> = {
    moodle: ENLACES.moodle,
    calendario: '/estudiantes',
    siu: ENLACES.siu,
  };

  return (
    <main className="min-h-screen">
      <EncabezadoPagina
        breadcrumb={[{ etiqueta: 'Inicio', href: '/' }, { etiqueta: 'Docentes' }]}
        eyebrow="Docentes"
        seccion="verde"
        titulo="Docentes"
        descripcion="Trámites, documentación y accesos de interés para el plantel docente. El cuerpo docente se publica en cada carrera."
      />

      <div className="mx-auto max-w-contenido space-y-14 px-4 py-12">
        {/*
          Anotación del diseño (comentario UX/UI, no es copy visible): la bajada original agrega
          las refs "(RF-15 · RF-16 · RF-17)" y "(I7)".
        */}

        <section aria-labelledby="titulo-comunicados">
          <h2 id="titulo-comunicados" className="text-2xl font-bold text-texto">
            Información general y comunicados
          </h2>
          {/*
            Anotación del diseño (comentario UX/UI, no es copy visible): "Los comunicados se
            cargan desde el panel admin con la categoría 'Docentes'." No hay endpoint de
            comunicados, así que la sección queda con un mensaje de proceso (decisión de T11).
          */}
          <p className="mt-6 rounded-xl border border-borde-suave bg-white p-6 text-texto-suave">
            Los comunicados institucionales se publican cuando el instituto los cargue.
          </p>
        </section>

        <section aria-labelledby="titulo-concursos">
          <h2 id="titulo-concursos" className="text-2xl font-bold text-texto">
            Concursos docentes
          </h2>
          {/*
            Anotación del diseño (comentario UX/UI, no es copy visible): "Convocatorias vigentes
            y cerradas (RF-15). Administrable." y "Estados de la convocatoria son ejemplo de
            estructura; sin concursos abiertos se muestra el estado vacío".
          */}
          <p className="mt-2 text-texto-suave">Convocatorias vigentes y cerradas.</p>
          <p className="mt-6 rounded-xl border border-dashed border-borde bg-white p-6 text-texto-suave">
            No hay convocatorias abiertas.
          </p>
        </section>

        <section aria-labelledby="titulo-tramites-docentes">
          <h2 id="titulo-tramites-docentes" className="text-2xl font-bold text-texto">
            Trámites y documentación docente
          </h2>
          {/* El cuerpo docente se quitó de esta sección: queda solo en cada carrera. */}
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {porTramite.map((tramite) => (
              <li
                key={tramite.id}
                className="rounded-xl border border-borde-suave bg-white p-5 shadow-suave"
              >
                <h3 className="text-base font-semibold text-texto">{tramite.titulo}</h3>
                <ListaDocumentos
                  documentos={tramite.documentos}
                  cargando={documentos.isPending}
                  error={documentos.isError}
                  etiqueta={tramite.titulo}
                  mensajeVacio="Instructivo o enlace oficial: próximamente."
                />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="titulo-repositorio">
          <h2 id="titulo-repositorio" className="text-2xl font-bold text-texto">
            Repositorio de normativas y documentación
          </h2>
          {/*
            Anotación del diseño (comentario UX/UI, no es copy visible): "Archivo oficial
            PENDIENTE · PDF" + botón "Descargar". Los archivos todavía no existen.
          */}
          <ListaDocumentos
            documentos={otros}
            cargando={documentos.isPending}
            error={documentos.isError}
            etiqueta="Repositorio docente"
            mensajeVacio="La normativa y la documentación docente se publican cuando el instituto las cargue."
          />
        </section>

        <section aria-labelledby="titulo-accesos">
          <h2 id="titulo-accesos" className="text-2xl font-bold text-texto">
            Accesos de interés
          </h2>
          {/*
            Anotación del diseño (comentario UX/UI, no es copy visible): "Externo · URL
            PENDIENTE" / "Externo · a confirmar".
          */}
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACCESOS_DOCENTES.map((acceso) => {
              const url = urlPorAcceso[acceso.id];
              const disponible = url !== '';

              return (
                <li
                  key={acceso.id}
                  className="flex flex-col rounded-xl border border-borde-suave bg-white p-5 shadow-suave"
                >
                  <h3 className="text-base font-semibold text-texto">{acceso.titulo}</h3>
                  <p className="mt-1 flex-1 text-sm text-texto-suave">{acceso.descripcion}</p>
                  <div className="mt-4">
                    {disponible ? (
                      <Button variante="secundario" tamano="sm" href={url}>
                        {acceso.cta}
                      </Button>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex min-h-11 items-center rounded-md border border-borde bg-fondo px-3 text-sm font-medium text-texto-suave"
                      >
                        Enlace oficial próximamente
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </main>
  );
}

export default DocentesPage;
