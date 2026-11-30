import type { FaqCategoria } from '../types/domain/sitio.types';

/**
 * Públicos de las preguntas frecuentes (28/11/2026). Cada pregunta tiene UNA categoría en el
 * panel; el público agrupa categorías para mostrarla en la página general y en su sección, sin
 * copiar registros. Los identificadores internos no cambian (`estudiantes`, `egresados`).
 */
export interface Publico {
  id: string;
  etiqueta: string;
  categorias: readonly FaqCategoria[];
  /** Sección del sitio donde ese público ve sus preguntas. */
  seccion?: string;
}

export const PUBLICOS: readonly Publico[] = [
  {
    id: 'ingresantes',
    etiqueta: 'Ingresantes',
    categorias: ['ingresantes'],
    seccion: '/ingresantes#b-preguntas',
  },
  {
    id: 'alumnos',
    etiqueta: 'Alumnos',
    categorias: ['estudiantes', 'tramites'],
    seccion: '/alumnos#b-faq',
  },
  {
    id: 'docentes',
    etiqueta: 'Docentes',
    categorias: ['docentes', 'tramites_docentes'],
    seccion: '/docentes#b-faq',
  },
  { id: 'graduados', etiqueta: 'Graduados', categorias: ['egresados'], seccion: '/graduados' },
];

/** Preguntas generales que no son de un público en particular. */
export const PUBLICO_GENERAL: Publico = {
  id: 'general',
  etiqueta: 'Institucional y contacto',
  categorias: ['institucional', 'contacto'],
};
