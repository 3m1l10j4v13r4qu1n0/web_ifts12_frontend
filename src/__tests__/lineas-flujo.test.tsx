import { describe, expect, it } from 'vitest';
import { LineasFlujo } from '../components/diseno/LineasFlujo';
import { renderConRouter } from '../test-utils';

describe('LineasFlujo', () => {
  it('es decorativa y periódica: cuatro capas, sin texto para lectores', () => {
    const { container } = renderConRouter(<LineasFlujo />);
    const banda = container.querySelector('.lineas');
    expect(banda).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.lf-capa')).toHaveLength(4);
    expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 1440 200');
  });
});
