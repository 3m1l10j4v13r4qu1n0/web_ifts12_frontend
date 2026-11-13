import { ExternalLink } from 'lucide-react';
import EncabezadoPagina from '../components/layout/EncabezadoPagina';
import AvisoCarga from '../components/ui/AvisoCarga';
import AvisoError from '../components/ui/AvisoError';
import Button from '../components/ui/Button';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import Revelar from '../components/ui/Revelar';
import { ENLACES } from '../constants/enlaces';
import { useFaqs } from '../hooks/useContenidoPublico';

/**
 * Preguntas guía de "Inscripción a las tecnicaturas" (devolución de Edith, 13/11/2026). Los
 * textos se leen de la API (`GET /faqs?categoria=ingresantes`); acá solo se fija el orden de
 * las tres preguntas que el instituto pidió mostrar abiertas, con sus enlaces.
 */
const PREGUNTAS_GUIA = [
  '¿Cómo puedo inscribirme en una de las tecnicaturas del IFTS N.º 12?',
  '¿Qué requisitos necesito para preinscribirme?',
  '¿Dónde puedo realizar la preinscripción?',
];

function EnlaceOficial({
  href,
  etiqueta,
  pendiente,
}: {
  href: string;
  etiqueta: string;
  pendiente: string;
}) {
  if (href === '') {
    return (
      <p className="mt-4 inline-flex min-h-11 items-center rounded-md border border-dashed border-borde bg-fondo px-4 text-sm text-texto-suave">
        {pendiente}
      </p>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-acento-600 px-5 text-sm font-medium text-white transition-colors hover:bg-acento-700"
    >
      {etiqueta}
      <ExternalLink aria-hidden="true" className="h-4 w-4" />
      <span className="sr-only">(abre el sitio oficial en otra pestaña)</span>
    </a>
  );
}

function IngresantesPage() {
  const { faqs, cargando, error, recargar } = useFaqs('ingresantes');
  const guia = PREGUNTAS_GUIA.map((pregunta) =>
    faqs.find((faq) => faq.pregunta === pregunta),
  ).filter((faq) => faq !== undefined);
  const otras = faqs.filter((faq) => !PREGUNTAS_GUIA.includes(faq.pregunta));

  return (
    <main className="min-h-screen">
      <EncabezadoPagina
        breadcrumb={[{ etiqueta: 'Inicio', href: '/' }, { etiqueta: 'Ingresantes' }]}
        eyebrow="Ingresantes"
        seccion="verde"
        titulo="Ingresantes"
        descripcion="Cómo inscribirte a las tecnicaturas del IFTS N.º 12: requisitos, preinscripción y preguntas frecuentes."
      />

      <div className="mx-auto max-w-contenido space-y-14 px-4 py-12">
        {/*
          El listado de carreras se quitó de esta sección por pedido del instituto (confundía
          la navegación). Las carreras siguen en /carreras y en la Home.
        */}
        <aside
          aria-label="Sobre la inscripción"
          className="rounded-xl border border-borde-suave bg-fondo p-6"
        >
          <p className="text-sm text-texto-suave">
            La inscripción se realiza en el sitio oficial del Gobierno de la Ciudad. Este sitio
            informa el recorrido; no inscribe.
          </p>
        </aside>

        <section aria-labelledby="titulo-inscripcion">
          <h2 id="titulo-inscripcion" className="text-2xl font-bold text-texto">
            Inscripción a las tecnicaturas
          </h2>
          {cargando ? (
            <AvisoCarga que="la información de inscripción" />
          ) : error !== null ? (
            <AvisoError
              que="la información de inscripción"
              mensaje={error}
              alReintentar={recargar}
            />
          ) : guia.length === 0 ? (
            <p className="mt-6 rounded-xl border border-borde-suave bg-white p-6 text-texto-suave">
              La información de inscripción se publica cuando el instituto la cargue.
            </p>
          ) : (
            <ol className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {guia.map((faq, posicion) => (
                <Revelar
                  as="li"
                  key={faq.id}
                  retraso={posicion * 80}
                  className="tarjeta-elevable flex flex-col rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-acento-50 text-sm font-semibold text-acento-700"
                  >
                    {posicion + 1}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-texto">{faq.pregunta}</h3>
                  <div className="mt-2 flex-1 space-y-2 text-sm leading-relaxed text-texto-suave">
                    {faq.respuesta.split('\n').map((parrafo) => (
                      <p key={parrafo}>{parrafo}</p>
                    ))}
                  </div>
                  {posicion === 0 && (
                    <EnlaceOficial
                      href={ENLACES.instructivoInscripcion}
                      etiqueta="Ver el instructivo paso a paso"
                      pendiente="Instructivo paso a paso: enlace próximamente"
                    />
                  )}
                  {posicion === 2 && (
                    <EnlaceOficial
                      href={ENLACES.inscripcion}
                      etiqueta="Ir a la preinscripción (GCBA)"
                      pendiente="Enlace a la preinscripción: próximamente"
                    />
                  )}
                </Revelar>
              ))}
            </ol>
          )}
        </section>

        <section aria-labelledby="titulo-faq">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 id="titulo-faq" className="text-2xl font-bold text-texto">
              Preguntas frecuentes de ingresantes
            </h2>
            <Button variante="fantasma" tamano="sm" href="/faq">
              Ver todas las preguntas
            </Button>
          </div>
          <div className="mt-6">
            {!cargando && error === null && <FaqAcordeon items={otras} mostrarCategoria={false} />}
          </div>
        </section>

        <section
          aria-labelledby="titulo-mas-info"
          className="flex flex-col gap-4 rounded-xl border border-borde-suave bg-fondo p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 id="titulo-mas-info" className="text-lg font-semibold text-texto">
              ¿Querés conocer las carreras?
            </h2>
            <p className="mt-1 text-sm text-texto-suave">
              Plan de estudios, turno, horario y modalidad de cada tecnicatura.
            </p>
          </div>
          <Button variante="secundario" href="/carreras">
            Ver carreras
          </Button>
        </section>
      </div>
    </main>
  );
}

export default IngresantesPage;
