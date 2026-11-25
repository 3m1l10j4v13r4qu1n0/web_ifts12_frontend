/**
 * Textos comunes acordados con el instituto (reunión del 25/11/2026).
 */

/** «Vespertino» → «Turno vespertino». Si ya dice «Turno», se respeta. */
export function conTurno(turno?: string | null): string {
  const t = (turno ?? '').trim();
  if (!t) return '';
  return /^turno\b/i.test(t) ? t : `Turno ${t.toLowerCase()}`;
}

/** «Híbrida» → «Modalidad híbrida». */
export function conModalidad(modalidad?: string | null): string {
  const m = (modalidad ?? '').trim();
  if (!m) return '';
  return /^modalidad\b/i.test(m) ? m : `Modalidad ${m.toLowerCase()}`;
}

const NUMEROS = [
  'cero',
  'una',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
  'diez',
];

/** Cantidad en letras para textos como «Contamos con cinco tecnicaturas». */
export function cantidadEnLetras(n: number): string {
  return NUMEROS[n] ?? String(n);
}

/**
 * Orden de las carreras pedido por el instituto: primero las del turno matutino (Gestión
 * Parlamentaria) y después el resto por nombre.
 */
export function ordenarCarreras<T extends { nombre: string; turno?: string }>(carreras: T[]): T[] {
  const peso = (c: T) => (/ma[ñn]ana|matutin/i.test(c.turno ?? '') ? 0 : 1);
  return [...carreras].sort((a, b) => peso(a) - peso(b) || a.nombre.localeCompare(b.nombre, 'es'));
}
