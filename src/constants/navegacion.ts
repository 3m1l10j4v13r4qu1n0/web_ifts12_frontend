import { DATOS_CONTACTO, ENLACES } from './enlaces';

export interface ItemNavegacion {
  etiqueta: string;
  href: string;
}

export interface AccesoExterno {
  id: string;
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

/** Menú secundario (barra superior): comunidad del instituto y futuros alumnos. */
export const MENU_SECUNDARIO: readonly ItemNavegacion[] = [
  { etiqueta: 'Alumnos', href: '/alumnos' },
  { etiqueta: 'Docentes', href: '/docentes' },
  { etiqueta: 'Cómo Ingresar', href: '/ingresantes' },
];

// Direccion y horario institucional de la barra superior del header. Horario validado en la
// devolución de Edith (13/11/2026): reemplaza "Atención exclusivamente nocturna".
export const UBICACION_HEADER = `${DATOS_CONTACTO.direccionPostal} · ${DATOS_CONTACTO.horarioCorto}`;

// Accesos directos a plataformas externas en la barra superior del header
// (Mapa del Sitio V2 · RF-03/12/30). Las URLs oficiales son placeholders hasta
// recibirlas de IFTS/Direccion; las rutas vacias se renderizan atenuadas.
export const ACCESOS_EXTERNOS: readonly AccesoExterno[] = [
  { id: 'campus-virtual', etiqueta: 'Campus Virtual Moodle', href: ENLACES.moodle },
  { id: 'siu', etiqueta: 'SIU · Autogestión', href: ENLACES.siu },
  { id: 'inscripcion', etiqueta: 'Preinscripción GCBA', href: ENLACES.inscripcion },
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
  { etiqueta: 'Cómo Ingresar', href: '/ingresantes' },
];

// Servicios del pie, alineados a la nueva estructura (Becas, Boleto y Mesas dejan de ser
// secciones propias: las mesas se resaltan dentro del calendario de Estudiantes).
export const NAV_FOOTER_SERVICIOS: readonly ItemNavegacion[] = [
  { etiqueta: 'Calendario académico', href: ENLACES.calendario },
  { etiqueta: 'Trámites', href: '/alumnos#b-tramites' },
  { etiqueta: 'Tutoría', href: '/tutorias' },
  { etiqueta: 'Apto Médico (Docentes)', href: '/docentes#b-apto' },
];

export const NAV_FOOTER_PLATAFORMAS: readonly AccesoExterno[] = [
  { id: 'campus', etiqueta: 'Campus Virtual Moodle', href: ENLACES.moodle },
  { id: 'siu', etiqueta: 'SIU · Autogestión', href: ENLACES.siu },
  { id: 'inscripcion-gcba', etiqueta: 'Preinscripción GCBA', href: ENLACES.inscripcion },
];
