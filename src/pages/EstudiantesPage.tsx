import EncabezadoPagina from '../components/layout/EncabezadoPagina';
import AvisoCarga from '../components/ui/AvisoCarga';
import AvisoError from '../components/ui/AvisoError';
import Button from '../components/ui/Button';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import ListaDocumentos from '../components/ui/ListaDocumentos';
import { ENLACES } from '../constants/enlaces';
import { useCalendario, useDocumentos, useFaqs } from '../hooks/useContenidoPublico';
import type { EventoCalendarioApi } from '../types/api/contenido.schema';
import type { FaqItem } from '../types/domain/sitio.types';

/**
 * Temas cuya continuidad el instituto todavía no decidió (Becas, Boleto estudiantil y Trámite
 * de títulos no aparecen en la devolución de Edith). Se conservan como preguntas con estado
 * honesto hasta la decisión, en lugar de borrarlos o completarlos por inferencia.
 */
const TEMAS_A_CONFIRMAR: FaqItem[] = [
  {
    id: 'pendiente-becas',
    categoria: 'estudiantes',
    pregunta: 'Becas',
    respuesta: 'La información sobre becas está en revisión por el instituto.',
  },
  {
    id: 'pendiente-boleto',
    categoria: 'estudiantes',
    pregunta: 'Boleto estudiantil',
    respuesta: 'La información sobre el boleto estudiantil está en revisión por el instituto.',
  },
  {
    id: 'pendiente-titulos',
    categoria: 'estudiantes',
    pregunta: 'Trámite de títulos',
    respuesta: 'El procedimiento del trámite de títulos está en revisión por el instituto.',
  },
];

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

function fechaCorta(iso: string): string {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return `${dia} ${MESES[mes - 1]} ${anio}`;
}

function rango(evento: EventoCalendarioApi): string {
  return evento.fecha_hasta && evento.fecha_hasta !== evento.fecha_desde
    ? `${fechaCorta(evento.fecha_desde)} al ${fechaCorta(evento.fecha_hasta)}`
    : fechaCorta(evento.fecha_desde);
}

function EstudiantesPage() {
  const calendario = useCalendario();
  const documentosCalendario = useDocumentos({ seccion: 'estudiantes', tipo: 'calendario' });
  const { faqs, cargando, error, recargar } = useFaqs('estudiantes');
  const eventos = calendario.data ?? [];
  const ciclo = eventos.length > 0 ? Math.max(...eventos.map((evento) => evento.ciclo)) : undefined;
  const delCiclo = eventos.filter((evento) => evento.ciclo === ciclo);

  return (
    <main className="min-h-screen">
      <EncabezadoPagina
        breadcrumb={[{ etiqueta: 'Inicio', href: '/' }, { etiqueta: 'Estudiantes' }]}
        eyebrow="Estudiantes"
        seccion="cian"
        titulo="Estudiantes"
        descripcion="Calendario académico y respuestas sobre inscripciones, exámenes, constancias y trámites."
      />

      <div className="mx-auto max-w-contenido space-y-14 px-4 py-12">
        {/* 1) Calendario académico primero (orden pedido por el instituto). */}
        <section
          id="calendario-academico"
          aria-labelledby="titulo-calendario"
          className="scroll-mt-52"
        >
          <h2 id="titulo-calendario" className="text-2xl font-bold text-texto">
            Calendario académico{ciclo !== undefined ? ` ${ciclo}` : ''}
          </h2>
          <p className="mt-2 text-texto-suave">
            Fechas oficiales del ciclo lectivo. Las mesas de examen y los eventos clave se destacan
            en negrita.
          </p>

          {calendario.isPending ? (
            <AvisoCarga que="el calendario académico" />
          ) : calendario.isError ? (
            <AvisoError
              que="el calendario académico"
              mensaje="No se pudo consultar el calendario."
              alReintentar={() => void calendario.refetch()}
            />
          ) : delCiclo.length === 0 ? (
            <p className="mt-6 rounded-xl border border-dashed border-borde bg-white p-6 text-texto-suave">
              El calendario oficial del ciclo se publica cuando el instituto lo cargue.
            </p>
          ) : (
            <div className="mt-6 overflow-x-auto rounded-xl border border-borde-suave bg-white">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Calendario académico del ciclo {ciclo}</caption>
                <thead className="bg-fondo">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold text-texto">
                      Fecha
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold text-texto">
                      Actividad
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {delCiclo.map((evento) => (
                    <tr
                      key={evento.id}
                      className={`border-t border-borde-suave ${evento.destacado ? 'bg-acento-50/60' : ''}`}
                    >
                      <th
                        scope="row"
                        className={`whitespace-nowrap px-4 py-3 align-top text-texto ${evento.destacado ? 'font-bold' : 'font-medium'}`}
                      >
                        {rango(evento)}
                      </th>
                      <td className="px-4 py-3 align-top text-texto-suave">
                        {evento.destacado ? (
                          <strong className="text-texto">{evento.titulo}</strong>
                        ) : (
                          evento.titulo
                        )}
                        {evento.descripcion && (
                          <span className="mt-1 block text-xs">{evento.descripcion}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <ListaDocumentos
            documentos={documentosCalendario.data ?? []}
            cargando={documentosCalendario.isPending}
            error={documentosCalendario.isError}
            etiqueta="Calendario académico completo"
            mensajeVacio="El calendario académico completo (PDF) se publica cuando esté disponible."
          />
        </section>

        {/* 2) Preguntas frecuentes: reemplazan las tarjetas con viñetas de la V1. */}
        <section id="preguntas-estudiantes" aria-labelledby="titulo-faq" className="scroll-mt-52">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="titulo-faq" className="text-2xl font-bold text-texto">
              Preguntas frecuentes de estudiantes
            </h2>
            <Button variante="fantasma" tamano="sm" href="/faq">
              Ver todas las preguntas
            </Button>
          </div>
          <p className="mt-2 text-texto-suave">
            Inscripciones a materias y exámenes finales, constancias, trámites, cursada y contacto.
          </p>
          <div className="mt-6">
            {cargando ? (
              <AvisoCarga que="las preguntas frecuentes" />
            ) : error !== null ? (
              <AvisoError que="las preguntas frecuentes" mensaje={error} alReintentar={recargar} />
            ) : (
              <FaqAcordeon items={faqs} mostrarCategoria={false} />
            )}
          </div>
        </section>

        <section aria-labelledby="titulo-otros-tramites">
          <h2 id="titulo-otros-tramites" className="text-xl font-semibold text-texto">
            Otros trámites
          </h2>
          <div className="mt-4">
            <FaqAcordeon items={TEMAS_A_CONFIRMAR} mostrarCategoria={false} />
          </div>
        </section>

        <section aria-labelledby="titulo-plataformas">
          <h2 id="titulo-plataformas" className="text-xl font-semibold text-texto">
            Plataformas
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variante="secundario" href={ENLACES.moodle}>
              Campus Virtual Moodle
            </Button>
            <Button variante="secundario" href={ENLACES.siu}>
              SIU · Autogestión
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}

export default EstudiantesPage;
