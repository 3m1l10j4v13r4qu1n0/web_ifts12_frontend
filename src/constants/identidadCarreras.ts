/**
 * Identidad visual de cada carrera en el diseño aprobado (color e ícono). Es solo
 * presentación: nombre, turno, horario, modalidad y textos llegan siempre de la API.
 */
export interface IdentidadCarrera {
  color: string;
  icono: string;
  corto: string;
}

const IDENTIDADES: Record<string, IdentidadCarrera> = {
  'administracion-publica': { color: '#2f61d6', icono: 'gov', corto: 'Administración Pública' },
  'administracion-y-gestion-de-politicas-culturales': {
    color: '#1e8a7e',
    icono: 'palette',
    corto: 'Políticas Culturales',
  },
  'analisis-de-sistemas': { color: '#1d7aa3', icono: 'code', corto: 'Análisis de Sistemas' },
  'ciencia-de-datos-e-inteligencia-artificial': {
    color: '#22a650',
    icono: 'brain',
    corto: 'Ciencia de Datos e IA',
  },
  'gestion-parlamentaria': { color: '#0b2c5e', icono: 'scale', corto: 'Gestión Parlamentaria' },
};

const PREFIJO = /^Tecnicatura Superior en /i;

export function identidadCarrera(slug: string, nombre: string): IdentidadCarrera {
  return (
    IDENTIDADES[slug] ?? { color: '#4aa3d4', icono: 'cap', corto: nombre.replace(PREFIJO, '') }
  );
}

export const nombreSinPrefijo = (nombre: string) => nombre.replace(PREFIJO, '');
