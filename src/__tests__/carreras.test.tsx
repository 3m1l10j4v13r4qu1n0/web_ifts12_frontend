import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import CarrerasPage from '../pages/CarrerasPage';
import { PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/carrera.service');

const listarTodasLasCarrerasMock = vi.mocked(listarTodasLasCarreras);

describe('CarrerasPage', () => {
  beforeEach(() => {
    listarTodasLasCarrerasMock.mockReset();
    listarTodasLasCarrerasMock.mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
  });

  it('muestra el breadcrumb Inicio / Carreras', () => {
    renderConRouter(<CarrerasPage />, { ruta: '/carreras' });

    const nav = screen.getByRole('navigation', { name: 'Ruta de navegación' });
    expect(within(nav).getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(within(nav).getByText('Carreras')).toBeInTheDocument();
    expect(within(nav).queryByRole('link', { name: 'Carreras' })).not.toBeInTheDocument();
  });

  it('arma la bajada con la cantidad real de carreras del backend', async () => {
    renderConRouter(<CarrerasPage />, { ruta: '/carreras' });

    // El número no se fija en el copy: sale de la cantidad publicada (fixture con 2).
    expect(
      await screen.findByText(
        /Contamos con dos tecnicaturas superiores\. Ingresá a cada carrera para conocerlas/,
      ),
    ).toBeInTheDocument();
  });

  it('muestra una tarjeta por carrera, sin la tabla repetida de turno y horario (28/11)', async () => {
    renderConRouter(<CarrerasPage />, { ruta: '/carreras' });
    expect(await screen.findByRole('link', { name: /Análisis de Sistemas/ })).toHaveAttribute(
      'href',
      '/carreras/analisis-de-sistemas',
    );
    expect(screen.queryByRole('table')).toBeNull();
    expect(screen.queryByText(/Turno, modalidad/)).toBeNull();
  });

  it('distingue el error de carga', async () => {
    listarTodasLasCarrerasMock.mockRejectedValue(new Error('caído'));
    renderConRouter(<CarrerasPage />, { ruta: '/carreras' });
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar las carreras');
  });
});
