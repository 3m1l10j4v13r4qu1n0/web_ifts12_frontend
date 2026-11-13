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

export const MENU_PRINCIPAL: readonly ItemNavegacion[] = [
  { etiqueta: 'Inicio', href: '/' },
  { etiqueta: 'Carreras', href: '/carreras' },
  { etiqueta: 'Ingresantes', href: '/ingresantes' },
  { etiqueta: 'Estudiantes', href: '/estudiantes' },
  { etiqueta: 'Tutorías', href: '/tutorias' },
  { etiqueta: 'Docentes', href: '/docentes' },
  { etiqueta: 'Institucional', href: '/institucional' },
  { etiqueta: 'Novedades', href: '/noticias' },
  { etiqueta: 'Contacto', href: '/contacto' },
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
  { etiqueta: 'Carreras', href: '/carreras' },
  { etiqueta: 'Ingresantes', href: '/ingresantes' },
  { etiqueta: 'Estudiantes', href: '/estudiantes' },
  { etiqueta: 'Institucional', href: '/institucional' },
  { etiqueta: 'Novedades', href: '/noticias' },
  { etiqueta: 'Preguntas frecuentes', href: '/faq' },
  { etiqueta: 'Contacto', href: '/contacto' },
];

// Servicios del pie, alineados a la nueva estructura (Becas, Boleto y Mesas dejan de ser
// secciones propias: las mesas se resaltan dentro del calendario de Estudiantes).
export const NAV_FOOTER_SERVICIOS: readonly ItemNavegacion[] = [
  { etiqueta: 'Tutorías', href: '/tutorias' },
  { etiqueta: 'Calendario académico', href: ENLACES.calendario },
  { etiqueta: 'Trámites y constancias', href: '/estudiantes#preguntas-estudiantes' },
  { etiqueta: 'Docentes', href: '/docentes' },
];

export const NAV_FOOTER_PLATAFORMAS: readonly AccesoExterno[] = [
  { id: 'campus', etiqueta: 'Campus Virtual Moodle', href: ENLACES.moodle },
  { id: 'siu', etiqueta: 'SIU · Autogestión', href: ENLACES.siu },
  { id: 'inscripcion-gcba', etiqueta: 'Preinscripción GCBA', href: ENLACES.inscripcion },
];
