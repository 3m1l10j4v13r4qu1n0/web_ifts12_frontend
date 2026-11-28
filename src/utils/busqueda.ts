import { slugDesdeNovedad } from '../api/mappers/novedad.mapper';
import { MENU_PRINCIPAL, MENU_SECUNDARIO } from '../constants/navegacion';
import type { NovedadApi } from '../types/api/novedad.types';
import type { Carrera, FaqItem } from '../types/domain/sitio.types';

export interface ResultadoBusqueda {
  id: string;
  titulo: string;
  descripcion: string;
  /** Sección del sitio a la que pertenece el resultado (agrupa y alimenta los chips). */
  seccion: string;
  href: string;
  /** Ruta de migas del resultado, ej. `Carreras › Análisis de Sistemas`. */
  contexto: readonly string[];
}

/**
 * Colecciones de contenido buscable.
 *
 * Carreras, novedades y FAQs llegan del backend (las FAQs, de `GET /faqs`). Antes de que las
 * páginas consumieran la API, esto usaba `mockCarreras` y `mockNoticias`: el buscador
 * devolvía "Gestión parlamentaria" con un enlace que las páginas ya no mostraban, porque el
 * backend publica otros nombres. Se pasa el contenido real como argumento para que el
 * buscador no vuelva a quedar desfasado del resto del sitio.
 */
export interface ContenidoBuscable {
  carreras: Carrera[];
  novedades: NovedadApi[];
  /** Preguntas frecuentes publicadas. Opcional: sin datos, el buscador no inventa FAQs. */
  faqs?: FaqItem[];
}

/**
 * Secciones que no están en el menú principal pero existen en el sitio (revisión del
 * 26/11/2026: «tutoria» no encontraba la página de Tutoría). Cada una con palabras clave.
 */
const SECCIONES_EXTRA: readonly { etiqueta: string; href: string; claves: string }[] = [
  ...MENU_SECUNDARIO.filter((item) => item.href !== '/ingresantes').map((item) => ({
    etiqueta: item.etiqueta,
    href: item.href,
    claves: item.href === '/graduados' ? 'egresados titulo en tramite constancia de titulo' : '',
  })),
  { etiqueta: 'Tutoría', href: '/tutorias', claves: 'tutorias acompañamiento orientacion' },
  {
    etiqueta: 'Ingresantes · Inscripción a las carreras',
    href: '/ingresantes',
    claves: 'inscribirme preinscripcion ingresantes requisitos ingreso',
  },
  { etiqueta: 'Calendario académico', href: '/alumnos#b-cal', claves: 'mesas examen fechas' },
  {
    etiqueta: 'Trámites de Alumnos',
    href: '/alumnos#b-tramites',
    claves: 'constancias certificados alumno regular examen pases',
  },
  {
    etiqueta: 'Campus Virtual y SIU Guaraní (Alumnos)',
    href: '/alumnos#b-accesos',
    claves: 'campus moodle siu guarani autogestion plataformas',
  },
  {
    etiqueta: 'Trámites docentes',
    href: '/docentes#b-tramites',
    claves: 'apto medico ddjj licencias instructivo',
  },
  { etiqueta: 'Política de privacidad', href: '/privacidad', claves: 'datos personales' },
];

function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function buscarContenidoLocal(
  consulta: string,
  { carreras, novedades, faqs = [] }: ContenidoBuscable,
): ResultadoBusqueda[] {
  const termino = normalizar(consulta);

  if (termino === '') {
    return [];
  }

  const coincideTexto = (valor: string) => normalizar(valor).includes(termino);
  const resultados: ResultadoBusqueda[] = [];

  for (const item of MENU_PRINCIPAL) {
    if (coincideTexto(item.etiqueta)) {
      resultados.push({
        id: `seccion-${item.href}`,
        titulo: item.etiqueta,
        descripcion: 'Sección del sitio',
        seccion: item.etiqueta,
        href: item.href,
        contexto: ['Secciones del sitio', item.etiqueta],
      });
    }
  }

  for (const item of SECCIONES_EXTRA) {
    if (coincideTexto(item.etiqueta) || (item.claves && coincideTexto(item.claves))) {
      resultados.push({
        id: `seccion-${item.href}`,
        titulo: item.etiqueta,
        descripcion: 'Sección del sitio',
        seccion: 'Secciones del sitio',
        href: item.href,
        contexto: ['Secciones del sitio', item.etiqueta],
      });
    }
  }

  for (const carrera of carreras) {
    if (coincideTexto(carrera.nombre) || coincideTexto(carrera.descripcionBreve)) {
      resultados.push({
        id: `carrera-${carrera.id}`,
        titulo: carrera.nombre,
        descripcion: carrera.descripcionBreve,
        seccion: 'Carreras',
        // Enlace directo a la ficha, no al listado: el slug ya viene resuelto en `carrera.id`.
        href: `/carreras/${carrera.id}`,
        contexto: ['Carreras', carrera.nombre],
      });
    }
  }

  for (const novedad of novedades) {
    if (coincideTexto(novedad.titulo) || coincideNullable(novedad.copete, coincideTexto)) {
      resultados.push({
        id: `novedad-${novedad.id}`,
        titulo: novedad.titulo,
        descripcion: novedad.copete ?? '',
        seccion: 'Novedades',
        href: `/noticias/${slugDesdeNovedad(novedad)}`,
        contexto: ['Novedades'],
      });
    }
  }

  for (const faq of faqs) {
    if (coincideTexto(faq.pregunta) || coincideTexto(faq.respuesta)) {
      // Los trámites (25/11/2026) llevan a su bloque en Alumnos o Docentes, no a /faq.
      const destino =
        faq.categoria === 'tramites'
          ? { seccion: 'Trámites', href: '/alumnos#b-tramites', descripcion: 'Trámite de Alumnos' }
          : faq.categoria === 'tramites_docentes'
            ? {
                seccion: 'Trámites docentes',
                href: '/docentes#b-tramites',
                descripcion: 'Trámite docente',
              }
            : { seccion: 'Preguntas frecuentes', href: '/faq', descripcion: 'Pregunta frecuente' };
      resultados.push({
        id: `faq-${faq.id}`,
        titulo: faq.pregunta,
        descripcion: destino.descripcion,
        seccion: destino.seccion,
        href: destino.href,
        contexto: [destino.seccion],
      });
    }
  }

  return resultados;
}

/** `copete` es nullable (`models.py:57`), así que hay que tolerar `null` sin romper. */
function coincideNullable(
  valor: string | null,
  coincideTexto: (texto: string) => boolean,
): boolean {
  return valor !== null && coincideTexto(valor);
}
