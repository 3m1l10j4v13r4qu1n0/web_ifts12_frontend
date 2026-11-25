// Enlaces oficiales. Moodle y SIU figuran en el documento ALUMNOS del instituto
// (Alumnos_FAQ.pdf, Drive IFTS 12); se pueden reemplazar por entorno sin tocar código.
// Los que siguen vacíos esperan la URL oficial (AF, punto 14): la UI los muestra como
// "próximamente" en lugar de inventar un destino.
export const ENLACES = {
  moodle: import.meta.env.VITE_MOODLE_URL ?? 'https://ifts12online.com.ar/login/index.php',
  siu: import.meta.env.VITE_SIU_URL ?? 'https://guarani-autogestionagencia.bue.edu.ar/',
  /** Preinscripción de la Agencia de Aprendizaje a lo Largo de la Vida (pendiente). */
  // Confirmado por el profesor (14/11/2026): portal de preinscripción de la Agencia.
  inscripcion:
    import.meta.env.VITE_PREINSCRIPCION_URL ??
    'https://guarani-autogestionagencia.bue.edu.ar/preinscripcion/',
  /** Instructivo paso a paso de la preinscripción (pendiente). */
  instructivoInscripcion: import.meta.env.VITE_INSTRUCTIVO_INSCRIPCION_URL ?? '',
  constancias: '',
  mesasExamen: '/alumnos#calendario-academico',
  calendario: '/alumnos#calendario-academico',
} as const;

/** Datos de contacto validados por el instituto (devolución de Edith). */
export const DATOS_CONTACTO = {
  direccion: 'Misiones 26, Ciudad de Buenos Aires',
  direccionPostal: 'Misiones 26, C1083 ABB, CABA',
  /** Atención presencial acordada en la reunión del 25/11/2026 (minuta): solo franja vespertina. */
  horario: 'Lunes a viernes de 18:30 a 22:30 h',
  horarioCorto: 'Atención presencial: L a V · 18:30 a 22:30 h',
  /** Destinatario institucional del formulario: pendiente de definición (AF, punto 11). */
  correo: import.meta.env.VITE_CORREO_INSTITUCIONAL ?? '',
  mapa: 'https://www.openstreetmap.org/search?query=Misiones%2026%2C%20Buenos%20Aires',
  mapaEmbebido:
    'https://www.openstreetmap.org/export/embed.html?bbox=-58.4105%2C-34.6125%2C-58.3995%2C-34.6055&layer=mapnik',
} as const;

/**
 * Correo institucional de Tutoría: lo gestiona el instituto (minuta del 25/11/2026). Mientras
 * no exista se muestra «a confirmar»; no se publica el correo personal de la tutora.
 */
export const CORREO_TUTORIA: string = import.meta.env.VITE_CORREO_TUTORIA ?? '';
