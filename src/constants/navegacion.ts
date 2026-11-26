import { ENLACES } from './enlaces';

export interface ItemNavegacion {
  etiqueta: string;
  href: string;
}

/** Menú principal acordado el 25/11/2026 (en este orden). Tutoría sale del menú. */
export const MENU_PRINCIPAL: readonly ItemNavegacion[] = [
  { etiqueta: 'Inicio', href: '/' },
  { etiqueta: 'Institucional', href: '/institucional' },
  { etiqueta: 'Carreras', href: '/carreras' },
  { etiqueta: 'Novedades', href: '/noticias' },
  { etiqueta: 'Preguntas Frecuentes', href: '/faq' },
  { etiqueta: 'Contacto', href: '/contacto' },
];

/**
 * Barra azul superior: solo Alumnos y Docentes (decisión final del profesor, 25/11/2026).
 * «Cómo Ingresar» salió de la barra porque se confundía con un inicio de sesión y duplicaba
 * «Quiero inscribirme» de Inicio. Campus y SIU están dentro de Alumnos y de Docentes y en Inicio.
 */
export const MENU_SECUNDARIO: readonly ItemNavegacion[] = [
  { etiqueta: 'Alumnos', href: '/alumnos' },
  { etiqueta: 'Docentes', href: '/docentes' },
];

// Columnas del pie de pagina segun el Mapa del Sitio V2 y los wireframes.
export const NAV_FOOTER_MAPA: readonly ItemNavegacion[] = [
  { etiqueta: 'Institucional', href: '/institucional' },
  { etiqueta: 'Carreras', href: '/carreras' },
  { etiqueta: 'Novedades', href: '/noticias' },
  { etiqueta: 'Preguntas frecuentes', href: '/faq' },
  { etiqueta: 'Contacto', href: '/contacto' },
  { etiqueta: 'Alumnos', href: '/alumnos' },
  { etiqueta: 'Docentes', href: '/docentes' },
  { etiqueta: 'Inscripción a las carreras', href: '/ingresantes' },
];

// Servicios del pie, alineados a la nueva estructura (Becas, Boleto y Mesas dejan de ser
// secciones propias: las mesas se resaltan dentro del calendario de Estudiantes).
export const NAV_FOOTER_SERVICIOS: readonly ItemNavegacion[] = [
  { etiqueta: 'Calendario académico', href: ENLACES.calendario },
  { etiqueta: 'Trámites', href: '/alumnos#b-tramites' },
  { etiqueta: 'Tutoría', href: '/tutorias' },
  { etiqueta: 'Trámites docentes (Apto Médico)', href: '/docentes#b-tramites' },
];
