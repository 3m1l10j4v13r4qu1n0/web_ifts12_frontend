import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarFaqs, listarSlider } from '../api/services/contenido.service';
import { listarNovedades } from '../api/services/novedad.service';
import HomePage from '../pages/HomePage';
import { PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');
vi.mock('../api/services/carrera.service');
vi.mock('../api/services/novedad.service');

describe('HomePage (decisión del profesor, 25/11)', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_NOVEDADES_HABILITADAS', 'true');
    vi.mocked(listarSlider).mockReset().mockResolvedValue([]);
    vi.mocked(listarFaqs).mockReset().mockResolvedValue([]);
    vi.mocked(listarNovedades).mockReset().mockResolvedValue([]);
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
  });

  it('Novedades va inmediatamente después del bloque de Campus, sin «Lo que más se busca»', async () => {
    const { container } = renderConRouter(<HomePage />, { ruta: '/' });
    await screen.findByRole('link', { name: /Ingresar al campus/ });
    const campus = container.querySelector('.campus');
    expect(campus).not.toBeNull();
    const siguiente = campus?.closest('.wrap')?.nextElementSibling;
    expect(siguiente?.querySelector('#t-novedades')).not.toBeNull();
    expect(screen.queryByText(/Lo que más/)).toBeNull();
  });

  it('conserva «Quiero inscribirme», el bloque Campus y SIU, sin repetir Campus en los accesos', async () => {
    const { container } = renderConRouter(<HomePage />, { ruta: '/' });
    await screen.findByRole('link', { name: /Ingresar al campus/ });
    const accesos = container.querySelector('.quick') as HTMLElement;
    expect(accesos.textContent).not.toMatch(/Campus/);
    expect(screen.getByRole('link', { name: /Quiero inscribirme/ })).toHaveAttribute(
      'href',
      '/ingresantes',
    );
    expect(screen.getByRole('link', { name: /Ingresar al campus/ })).toHaveAttribute(
      'target',
      '_blank',
    );
    expect(screen.getByRole('link', { name: /SIU Guaraní/ })).toHaveAttribute('target', '_blank');
  });
});
