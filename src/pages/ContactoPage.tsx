import { Bus, ExternalLink, TrainFront } from 'lucide-react';
import { Link } from 'react-router-dom';
import EncabezadoPagina from '../components/layout/EncabezadoPagina';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import FormularioConsulta from '../components/ui/FormularioConsulta';
import { DATOS_CONTACTO, TUTORIAS } from '../constants/enlaces';
import type { FaqItem } from '../types/domain/sitio.types';

/** Transporte de la zona de Once (Plaza Miserere), según la devolución de Edith. */
const COLECTIVOS = [
  2, 5, 7, 8, 19, 31, 32, 41, 56, 57, 61, 62, 64, 68, 71, 75, 84, 86, 88, 90, 95, 98, 101, 103, 104,
  105, 115, 118, 129, 132, 146, 151, 164, 168, 188, 194,
];
const SUBTES = ['Línea A: estaciones Alberti y Plaza Miserere', 'Línea H: estación Plaza Once'];

/**
 * Preguntas frecuentes de contacto del export `09 · Contacto`. El diseño lista las tres
 * preguntas sin respuestas: siguen el patrón de las FAQ de T7 con mensaje de proceso (no se
 * inventan respuestas).
 */
const FAQ_CONTACTO: FaqItem[] = [
  {
    id: 'faq-contacto-ingreso',
    categoria: 'institucional',
    pregunta: '¿A qué correo escribo para consultas de ingreso?',
    respuesta: 'La respuesta oficial se publica cuando esté disponible.',
  },
  {
    id: 'faq-contacto-constancias',
    categoria: 'institucional',
    pregunta: '¿Dónde pido constancias o certificados?',
    respuesta: 'La respuesta oficial se publica cuando esté disponible.',
  },
  {
    id: 'faq-contacto-tutorias',
    categoria: 'institucional',
    pregunta: '¿Cómo contacto al equipo de tutorías?',
    respuesta: `Escribí a ${TUTORIAS.nombre}, la tutora del instituto, a ${TUTORIAS.correo}, con el asunto «${TUTORIAS.asunto}» e indicando tu año y carrera. Las consultas de tutorías no se reciben por este formulario.`,
  },
];

function ContactoPage() {
  return (
    <main className="min-h-screen">
      <EncabezadoPagina
        breadcrumb={[{ etiqueta: 'Inicio', href: '/' }, { etiqueta: 'Contacto' }]}
        eyebrow="Contacto"
        seccion="rojo"
        titulo="Contacto"
        descripcion="Consultas generales y de ingreso. Las consultas de tutorías se envían por correo a la tutora del instituto."
      />

      <div className="mx-auto grid max-w-contenido grid-cols-1 gap-10 px-4 py-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {/*
            "Escribinos" del export. "Campos obligatorios marcados con *" es el texto de ayuda
            visible del diseño; la nota de estados ("Estados del formulario (error, enviando,
            éxito, fallo) en 06 · Estados. El mensaje de éxito confirma solo lo que responda la
            API…") queda como comentario UX/UI (no es copy visible).
          */}
          <FormularioConsulta
            titulo="Escribinos"
            ayuda="Campos obligatorios marcados con *."
            conAsunto
            conPrivacidad
            etiquetaMensaje="Mensaje"
          />
        </div>

        <aside aria-label="Datos institucionales" className="space-y-6">
          <section
            aria-labelledby="titulo-datos"
            className="rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
          >
            <h2 id="titulo-datos" className="text-lg font-semibold text-texto">
              Datos institucionales
            </h2>
            <address className="mt-3 not-italic text-texto-suave">
              {DATOS_CONTACTO.direccion}
            </address>
            <p className="mt-2 text-texto-suave">Horario de atención: {DATOS_CONTACTO.horario}.</p>
            {/*
              Anotaciones del diseño (comentario UX/UI, no es copy visible): "PENDIENTE
              INSTITUCIONAL · correo institucional" y "PENDIENTE INSTITUCIONAL · teléfono (si
              corresponde publicarlo)". No se muestran direcciones ni teléfonos hasta que el
              instituto los confirme (mismo criterio que T12, I10).
            */}
            {DATOS_CONTACTO.correo !== '' ? (
              <p className="mt-3 text-sm">
                <a className="text-acento-700 underline" href={`mailto:${DATOS_CONTACTO.correo}`}>
                  {DATOS_CONTACTO.correo}
                </a>
              </p>
            ) : (
              <p className="mt-3 text-sm text-texto-suave">
                El correo institucional se publica cuando esté disponible.
              </p>
            )}
            <p className="mt-3 text-sm text-texto-suave">
              ¿Consultas de tutorías?{' '}
              <Link className="text-acento-700 underline" to="/tutorias">
                Escribí a la tutora
              </Link>
              .
            </p>
            <p className="mt-2 text-sm text-texto-suave">
              El teléfono de contacto se publica cuando esté disponible.
            </p>
          </section>

          <section
            aria-labelledby="titulo-ubicacion"
            className="rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
          >
            <h2 id="titulo-ubicacion" className="text-lg font-semibold text-texto">
              Ubicación
            </h2>
            {/*
              Anotación del diseño (comentario UX/UI, no es copy visible): "Mapa embebido ·
              Misiones 26, CABA · proveedor y enlace PENDIENTE". El mapa todavía no existe y no
              se elige proveedor por cuenta propia.
            */}
            <p className="mt-2 text-sm text-texto-suave">Zona de Once, frente a Plaza Miserere.</p>
            <div className="mt-3 overflow-hidden rounded-xl border border-borde-suave">
              <iframe
                title="Mapa de referencia de la zona de Once (Plaza Miserere), donde está el IFTS N.º 12"
                src={DATOS_CONTACTO.mapaEmbebido}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-56 w-full"
              />
            </div>
            <a
              href={DATOS_CONTACTO.mapa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md border border-borde px-4 text-sm font-medium text-acento-700 transition-colors hover:border-acento-600"
            >
              Cómo llegar
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
              <span className="sr-only">(abre el mapa en otra pestaña)</span>
            </a>
          </section>

          <section
            aria-labelledby="titulo-transporte"
            className="rounded-xl border border-borde-suave bg-white p-6 shadow-suave"
          >
            <h2 id="titulo-transporte" className="text-lg font-semibold text-texto">
              Transporte
            </h2>
            <h3 className="mt-3 flex items-center gap-2 text-sm font-semibold text-texto">
              <TrainFront aria-hidden="true" className="h-4 w-4 text-acento-600" />
              Subte
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-texto-suave">
              {SUBTES.map((linea) => (
                <li key={linea}>{linea}</li>
              ))}
            </ul>
            <h3 className="mt-4 flex items-center gap-2 text-sm font-semibold text-texto">
              <Bus aria-hidden="true" className="h-4 w-4 text-acento-600" />
              Colectivos
            </h3>
            <ul aria-label="Líneas de colectivo cercanas" className="mt-2 flex flex-wrap gap-1.5">
              {COLECTIVOS.map((linea) => (
                <li
                  key={linea}
                  className="min-w-9 rounded-md bg-fondo px-2 py-1 text-center text-xs font-semibold text-texto"
                >
                  {linea}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <section aria-labelledby="titulo-faq-contacto" className="mx-auto max-w-contenido px-4 pb-12">
        <h2 id="titulo-faq-contacto" className="text-2xl font-bold text-texto">
          Preguntas frecuentes de contacto
        </h2>
        <div className="mt-6">
          <FaqAcordeon items={FAQ_CONTACTO} mostrarCategoria={false} />
        </div>
      </section>
    </main>
  );
}

export default ContactoPage;
