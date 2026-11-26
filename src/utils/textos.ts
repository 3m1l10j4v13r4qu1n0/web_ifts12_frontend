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
 * Orden de las carreras. Manda el `orden` que se carga en el panel (migración 0004); si el
 * backend todavía no lo tiene, se usa el criterio pedido por el instituto: primero el turno
 * matutino (Gestión Parlamentaria) y después el resto por nombre.
 */
export function ordenarCarreras<T extends { nombre: string; turno?: string; orden?: number }>(
  carreras: T[],
): T[] {
  const peso = (c: T) => (/ma[ñn]ana|matutin/i.test(c.turno ?? '') ? 0 : 1);
  const conOrden = carreras.some((c) => typeof c.orden === 'number');
  return [...carreras].sort(
    (a, b) =>
      (conOrden ? (a.orden ?? 100) - (b.orden ?? 100) : peso(a) - peso(b)) ||
      a.nombre.localeCompare(b.nombre, 'es'),
  );
}
