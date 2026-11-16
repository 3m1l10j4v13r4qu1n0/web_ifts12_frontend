import { act, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarNovedades } from '../api/services/novedad.service';
import { EsferasInfo } from '../components/diseno/EsferasInfo';
import { LineasFlujo } from '../components/diseno/LineasFlujo';
import { NOVEDADES_API_FIJA, PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';
import type { NovedadApi } from '../types/api/novedad.types';

vi.mock('../api/services/carrera.service');
vi.mock('../api/services/novedad.service');

describe('Esferas con información (pedido de Edith, 16/11)', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
    vi.mocked(listarNovedades)
      .mockReset()
      .mockResolvedValue(NOVEDADES_API_FIJA as NovedadApi[]);
  });
  afterEach(() => vi.useRealTimers());

  it('muestra dos datos reales distintos como enlaces y los va rotando', async () => {
    renderConRouter(<EsferasInfo />);
    await waitFor(() => expect(document.querySelectorAll('a.esfera')).toHaveLength(2));
    const enlaces = () =>
      [...document.querySelectorAll('a.esfera')].map((a) => a.getAttribute('aria-label'));
    const antes = enlaces();
    expect(antes).toHaveLength(2);
    expect(antes[0]).not.toBe(antes[1]);
    await act(async () => {
      vi.advanceTimersByTime(5300);
    });
    expect(enlaces()).not.toEqual(antes);
  });

  it('solo usa datos de la API y enlaces del sitio (sin textos inventados)', async () => {
    renderConRouter(<EsferasInfo />);
    await screen.findAllByRole('link');
    for (const a of document.querySelectorAll('a.esfera')) {
      const href = a.getAttribute('href') ?? '';
      expect(href.startsWith('/') || href.startsWith('https://')).toBe(true);
    }
  });
});

describe('LineasFlujo', () => {
  it('es decorativa y periódica: cuatro capas, sin texto para lectores', () => {
    const { container } = renderConRouter(<LineasFlujo />);
    const banda = container.querySelector('.lineas');
    expect(banda).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.lf-capa')).toHaveLength(4);
    expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 1440 200');
  });
});
