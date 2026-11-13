import { Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import EncabezadoPagina from '../components/layout/EncabezadoPagina';
import ListaDocumentos from '../components/ui/ListaDocumentos';
import Revelar from '../components/ui/Revelar';
import { TUTORIAS } from '../constants/enlaces';
import { useDocumentos } from '../hooks/useContenidoPublico';

/** Texto institucional del Sector de Tutorías (devolución de Edith, 13/11/2026). */
const PRESENTACION = [
  'El Sector de Tutorías del IFTS N.º 12 tiene como propósito acompañar a las y los estudiantes a lo largo de su trayectoria académica, brindando orientación, seguimiento y apoyo durante las distintas etapas de su formación.',
  'A través del trabajo articulado con los equipos docentes y las distintas áreas de la institución, el sector busca identificar necesidades, atender inquietudes y acompañar las situaciones que puedan incidir en la continuidad de los estudios. Para ello, promueve espacios de escucha, orientación y seguimiento, contribuyendo a fortalecer las trayectorias educativas y a favorecer la permanencia y el egreso.',
  'El Sector de Tutorías constituye así un espacio de acompañamiento y referencia para las y los estudiantes, que busca contribuir a una experiencia educativa integral y a la construcción de una comunidad institucional más cercana e inclusiva.',
];

const MAILTO = `mailto:${TUTORIAS.correo}?subject=${encodeURIComponent(TUTORIAS.asunto)}`;

function BotonCopiar() {
  const [estado, setEstado] = useState<'inicial' | 'copiado' | 'error'>('inicial');

  async function copiar() {
    try {
      await navigator.clipboard.writeText(TUTORIAS.correo);
      setEstado('copiado');
    } catch {
      setEstado('error');
    }
    window.setTimeout(() => setEstado('inicial'), 2500);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => void copiar()}
        className="inline-flex min-h-11 items-center gap-2 rounded-md border border-borde bg-white px-4 text-sm font-medium text-texto transition-colors hover:border-acento-600 hover:text-acento-700"
      >
        {estado === 'copiado' ? (
          <Check aria-hidden="true" className="h-4 w-4" />
        ) : (
          <Copy aria-hidden="true" className="h-4 w-4" />
        )}
        {estado === 'copiado' ? 'Correo copiado' : 'Copiar correo'}
      </button>
      <span role="status" className="sr-only">
        {estado === 'copiado'
          ? 'Correo copiado al portapapeles'
          : estado === 'error'
            ? `No se pudo copiar. El correo es ${TUTORIAS.correo}`
            : ''}
      </span>
      {estado === 'error' && (
        <p className="w-full text-sm text-texto-suave">
          No se pudo copiar automáticamente. Seleccioná el correo y copialo a mano.
        </p>
      )}
    </>
  );
}

function TutoriasPage() {
  const material = useDocumentos({ seccion: 'tutorias' });

  return (
    <main className="min-h-screen">
      <EncabezadoPagina
        breadcrumb={[{ etiqueta: 'Inicio', href: '/' }, { etiqueta: 'Tutorías' }]}
        eyebrow="Tutorías"
        seccion="ambar"
        titulo="Tutorías"
        descripcion="Espacio de acompañamiento a las y los estudiantes del IFTS N.º 12."
      />

      <div className="mx-auto max-w-contenido space-y-14 px-4 py-12">
        <section
          aria-labelledby="titulo-presentacion"
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-5"
        >
          <div className="lg:col-span-3">
            <h2 id="titulo-presentacion" className="text-2xl font-bold text-texto">
              Presentación del espacio
            </h2>
            <div className="mt-4 space-y-4 leading-relaxed text-texto-suave">
              {PRESENTACION.map((parrafo) => (
                <p key={parrafo.slice(0, 24)}>{parrafo}</p>
              ))}
            </div>
          </div>
          <Revelar className="lg:col-span-2">
            <figure className="relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-celeste-300/40 via-acento-100 to-turquesa-400/30 blur-xl"
              />
              <img
                src="/img/tutorias-edith.webp"
                alt="Una tutora y un estudiante conversan en una mesa con cuadernos y libros"
                width={306}
                height={260}
                loading="lazy"
                className="w-full rounded-2xl border border-white object-cover shadow-elevada"
              />
              <figcaption className="sr-only">Imagen compartida por el instituto</figcaption>
            </figure>
          </Revelar>
        </section>

        <section aria-labelledby="titulo-correo">
          <h2 id="titulo-correo" className="text-2xl font-bold text-texto">
            Correo de tutorías
          </h2>
          <div className="mt-6 rounded-2xl border border-acento-200 bg-gradient-to-br from-acento-50 via-white to-celeste-300/15 p-6 shadow-suave sm:p-8">
            <p className="leading-relaxed text-texto">
              Podés enviar tu consulta a {TUTORIAS.nombre}, la tutora del instituto, escribiendo a{' '}
              <a
                href={MAILTO}
                className="font-semibold text-acento-700 underline underline-offset-2"
              >
                {TUTORIAS.correo}
              </a>{' '}
              e indicando en el asunto: <strong>“{TUTORIAS.asunto}”</strong>. No olvides indicar el
              año y la carrera a la que pertenecés.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={MAILTO}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-acento-600 px-5 text-sm font-medium text-white transition-colors hover:bg-acento-700"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                Escribir a Tutorías
              </a>
              <BotonCopiar />
            </div>
            <p className="mt-4 text-sm text-texto-suave">
              Las consultas de tutorías se reciben solo por este correo, para centralizarlas. El
              formulario de Contacto es para consultas generales.
            </p>
          </div>
        </section>

        <section aria-labelledby="titulo-material">
          <h2 id="titulo-material" className="text-2xl font-bold text-texto">
            Material de apoyo
          </h2>
          <p className="mt-2 text-texto-suave">
            Recursos de orientación del Sector de Tutorías, organizados para descargar.
          </p>
          <ListaDocumentos
            documentos={material.data ?? []}
            cargando={material.isPending}
            error={material.isError}
            etiqueta="Material de apoyo de Tutorías"
            mensajeVacio="El material de apoyo se publica cuando el instituto lo cargue desde el panel."
          />
        </section>
      </div>
    </main>
  );
}

export default TutoriasPage;
