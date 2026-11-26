import { CORREO_TUTORIA, DATOS_CONTACTO, ENLACES } from './enlaces';

/**
 * Datos y textos institucionales que se editan desde el panel (Panel › Datos del sitio,
 * `GET /configuracion`, reunión del 25/11/2026).
 *
 * Estos valores son solo el respaldo para un backend anterior a la migración 0004 o mientras
 * la API no responde: coinciden con la carga inicial (`deploy/contenido_20261125.json`). Si
 * la API trae la clave, manda la API; un valor vacío allí significa «a confirmar».
 */
export const CONFIG_POR_DEFECTO = {
  direccion_postal: DATOS_CONTACTO.direccionPostal,
  direccion_referencia: 'Zona Once · Plaza Miserere',
  horario_atencion: DATOS_CONTACTO.horario,
  horario_atencion_corto: 'L a V · 18:30 a 22:30 h',
  correo_institucional: DATOS_CONTACTO.correo,
  contacto_correo_receptor: '',
  contacto_bajada: 'Consultas generales y de ingreso.',
  mapa_url: 'https://www.google.com/maps/search/?api=1&query=Misiones+26,+Ciudad+de+Buenos+Aires',
  url_campus: ENLACES.moodle,
  url_siu: ENLACES.siu,
  url_preinscripcion: ENLACES.inscripcion,
  url_instructivo_preinscripcion: ENLACES.instructivoInscripcion,
  inicio_bajada: 'Formación técnica superior, pública y de calidad.',
  inicio_campus_texto: 'Accedé al campus para iniciar o continuar tu cursada.',
  carreras_bajada:
    'Ingresá a cada carrera para conocerlas y contar con toda la información que necesitás saber.',
  inscripcion_bajada: 'Requisitos y pasos para preinscribirte en una tecnicatura del IFTS N°12.',
  requisito_titulo:
    'Título o certificado de título en trámite vigente. Si terminaste el secundario en el extranjero, también la convalidación de tu título.',
  requisito_documento:
    'DNI argentino. Estudiantes extranjeros: pasaporte o documentación equivalente, según corresponda.',
  preinscripcion_texto:
    'Sistema de preinscripción de la Agencia de Aprendizaje a lo Largo de la Vida · Educación Técnica Superior.',
  alumnos_bajada: 'Calendario académico, trámites y preguntas frecuentes sobre la cursada.',
  docentes_bajada:
    'Trámites, accesos e instructivos para el plantel docente. El cuerpo docente de cada carrera está en su ficha.',
  tutoria_correo: CORREO_TUTORIA,
  tutoria_bajada:
    'Un espacio de acompañamiento y referencia a lo largo de tu trayectoria académica.',
  tutoria_presentacion: [
    'El Sector de Tutorías del IFTS N°12 tiene como propósito acompañar a las y los estudiantes a lo largo de su trayectoria académica, brindando orientación, seguimiento y apoyo durante las distintas etapas de su formación.',
    'A través del trabajo articulado con los equipos docentes y las distintas áreas de la institución, el sector busca identificar necesidades, atender inquietudes y acompañar las situaciones que puedan incidir en la continuidad de los estudios. Para ello, promueve espacios de escucha, orientación y seguimiento, contribuyendo a fortalecer las trayectorias educativas y a favorecer la permanencia y el egreso.',
    'El Sector de Tutorías constituye así un espacio de acompañamiento y referencia para las y los estudiantes, que busca contribuir a una experiencia educativa integral y a la construcción de una comunidad institucional más cercana e inclusiva.',
  ].join('\n\n'),
  inicio_antetitulo: 'Ministerio de Educación · GCBA',
  como_llegar_colectivos:
    '2, 5, 7, 8, 19, 31, 32, 41, 56, 57, 61, 62, 64, 68, 71, 75, 84, 86, 88, 90, 95, 98, 101, 103, 104, 105, 115, 118, 129, 132, 146, 151, 164, 168, 188, 194',
  como_llegar_subte: [
    'A | Alberti · Plaza Miserere (Línea A)',
    'H | Once (Línea H)',
    'B | Pueyrredón (Línea B) | Combiná con la H en Corrientes y bajate en Once, o caminá unas 5 cuadras por Av. Pueyrredón.',
  ].join('\n'),
  contacto_aviso_datos:
    'Guardamos tu nombre, tu correo y tu mensaje solo para responder la consulta. El texto de la política de privacidad está pendiente de aprobación por el instituto.',
  privacidad_texto: [
    'El texto de la política de privacidad está pendiente de aprobación por el instituto.',
    'Mientras tanto: el formulario de contacto guarda el nombre, el correo y el mensaje que escribís para que el instituto pueda responder tu consulta. No se envía un correo automático.',
  ].join('\n\n'),
  pie_leyenda:
    'Sitio en construcción · Los contenidos institucionales son validados por el instituto.',
  ficha_preinscripcion_texto:
    'La preinscripción es online, en el portal del Gobierno de la Ciudad.',
  carreras_modalidad_hibrida_texto:
    'La modalidad híbrida combina clases presenciales y virtuales. Las actividades virtuales pueden ser sincrónicas (en tiempo real) o asincrónicas, con materiales en el campus institucional.',
  tutoria_imagen: '/img/tutorias-edith.webp',
  tutoria_imagen_alt: 'Acompañamiento tutorial',
  institucional_bajada:
    'Autoridades, equipo pedagógico, bedelía, Consejo de Convivencia, normativa y enlaces de interés del IFTS N°12.',
} as const;

export type ClaveConfiguracion = keyof typeof CONFIG_POR_DEFECTO;
