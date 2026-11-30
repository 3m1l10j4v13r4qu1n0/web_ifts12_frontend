import { ENLACES } from './enlaces';

export interface ItemNavegacion {
  etiqueta: string;
  href: string;
}

/**
 * Menú principal en este orden: Inicio → Institucional → Carreras → el resto (profesor,
 * 28/11/2026: el orden de los bloques de Inicio no cambia el del menú; Institucional NO va
 * después de Carreras). Institucional es un único acceso con desplegable.
 */
export const MENU_PRINCIPAL: readonly ItemNavegacion[] = [
  { etiqueta: 'Inicio', href: '/' },
  { etiqueta: 'Institucional', href: '/institucional' },
  { etiqueta: 'Carreras', href: '/carreras' },
  { etiqueta: 'Novedades', href: '/noticias' },
  { etiqueta: 'Preguntas Frecuentes', href: '/faq' },
  { etiqueta: 'Contacto', href: '/contacto' },
];

/**
 * Accesos de comunidad (barra azul superior), con las etiquetas públicas acordadas el 28/11/2026:
 * Ingresantes, Alumnos, Docentes y Graduados. Las rutas internas se conservan (`/ingresantes`,
 * `/alumnos` —con `/estudiantes` redirigiendo—, `/docentes` y `/graduados`); las categorías de
 * preguntas siguen siendo `ingresantes`, `estudiantes`, `docentes` y `egresados`.
 * No se usa «Cómo Ingresar» (se confundía con un inicio de sesión). Campus y SIU NO van acá:
 * sus accesos están solo dentro de Alumnos y de Docentes.
 */
export const MENU_SECUNDARIO: readonly ItemNavegacion[] = [
  { etiqueta: 'Ingresantes', href: '/ingresantes' },
  { etiqueta: 'Alumnos', href: '/alumnos' },
  { etiqueta: 'Docentes', href: '/docentes' },
  { etiqueta: 'Graduados', href: '/graduados' },
];

/**
 * Institucional: un solo acceso con sus apartados agrupados (28/11/2026). Régimen de Estudios,
 * Régimen de Convivencia y Enlaces de interés quedan juntos en «Normativa y documentos»: no
 * se borran, se agrupan. Cada entrada es un ancla de la página.
 */
export const SUBSECCIONES_INSTITUCIONAL: readonly (readonly [string, string])[] = [
  ['Autoridades', 'b-autoridades'],
  ['Equipo pedagógico', 'b-plantel'],
  ['Equipo de Bedelía', 'b-bedelia'],
  ['Consejo de Convivencia', 'b-consejo'],
  ['Normativa y documentos', 'b-normativa'],
];

// Columnas del pie de pagina segun el Mapa del Sitio V2 y los wireframes.
export const NAV_FOOTER_MAPA: readonly ItemNavegacion[] = [
  { etiqueta: 'Institucional', href: '/institucional' },
  { etiqueta: 'Carreras', href: '/carreras' },
  { etiqueta: 'Novedades', href: '/noticias' },
  { etiqueta: 'Preguntas frecuentes', href: '/faq' },
  { etiqueta: 'Contacto', href: '/contacto' },
  { etiqueta: 'Ingresantes', href: '/ingresantes' },
  { etiqueta: 'Alumnos', href: '/alumnos' },
  { etiqueta: 'Docentes', href: '/docentes' },
  { etiqueta: 'Graduados', href: '/graduados' },
];

// Servicios del pie, alineados a la nueva estructura (Becas, Boleto y Mesas dejan de ser
// secciones propias: las mesas se resaltan dentro del calendario de Estudiantes).
export const NAV_FOOTER_SERVICIOS: readonly ItemNavegacion[] = [
  { etiqueta: 'Calendario académico', href: ENLACES.calendario },
  { etiqueta: 'Trámites', href: '/alumnos#b-tramites' },
  { etiqueta: 'Tutoría', href: '/tutorias' },
  { etiqueta: 'Trámites docentes (Apto Médico)', href: '/docentes#b-tramites' },
];
