// @ts-expect-error el repo no instala @types/node; Vitest resuelve el módulo en runtime.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Guard de la I6-1 (HU-09). Con Plus Jakarta Sans real, el letter-spacing negativo
 * deja los espacios casi en cero en títulos chicos de varias palabras
 * («Boletoestudiantil», «¿Cómoaccedoal Campus Virtual?»).
 *
 * La prueba no fija valores: exige que esas reglas NO tengan espaciado negativo
 * y que los H1 grandes SÍ lo conserven. Así se puede ajustar el espaciado de
 * palabras (por ejemplo con `word-spacing`) sin reescribir el guard.
 */
const hoja = readFileSync('src/styles/diseno.css', 'utf8');

interface Bloque {
  selectores: string[];
  cuerpo: string;
}

function bloquesDe(css: string): Bloque[] {
  const encontrados: Bloque[] = [];
  const sinComentarios = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const patron = /([^{}]+)\{([^{}]*)\}/g;
  for (;;) {
    const coincide = patron.exec(sinComentarios);
    if (coincide === null) break;
    encontrados.push({
      selectores: coincide[1].split(',').map((selector) => selector.replace(/\s+/g, ' ').trim()),
      cuerpo: coincide[2],
    });
  }
  return encontrados;
}

const bloques = bloquesDe(hoja);

function regla(selector: string): string {
  const hallado = bloques.find((bloque) => bloque.selectores.includes(selector));
  if (!hallado) throw new Error(`No se encontró la regla «${selector}» en diseno.css`);
  return hallado.cuerpo;
}

const TITULOS_CHICOS = ['.fq > button', '.h4', '.q b', '.cal .row b', '.facts b', '.dl b'];

const TITULOS_GRANDES = ['.hero h1', '.phero h1', '.cd-hero h1'];

describe('espaciado de títulos con Plus Jakarta Sans (I6-1)', () => {
  it.each(TITULOS_CHICOS)('%s no usa espaciado negativo', (selector) => {
    expect(regla(selector)).not.toMatch(/letter-spacing:\s*-/);
  });

  it.each(TITULOS_GRANDES)('%s conserva el espaciado negativo', (selector) => {
    expect(regla(selector)).toMatch(/letter-spacing:\s*-/);
  });
});
