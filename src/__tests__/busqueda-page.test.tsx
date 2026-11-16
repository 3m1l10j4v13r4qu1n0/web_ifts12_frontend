import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarFaqs } from '../api/services/contenido.service';
import { listarNovedades } from '../api/services/novedad.service';
import BusquedaPage from '../pages/BusquedaPage';
import {
  FAQS_API_FIJA,
  NOVEDADES_API_FIJA,
  PAGINA_CARRERAS_API_FIJA,
  renderConRouter,
} from '../test-utils';
import type { NovedadApi } from '../types/api/novedad.types';

vi.mock('../api/services/carrera.service');
vi.mock('../api/services/novedad.service');
vi.mock('../api/services/contenido.service');

const listarTodasLasCarrerasMock = vi.mocked(listarTodasLasCarreras);
const listarNovedadesMock = vi.mocked(listarNovedades);

function renderizar(ruta = '/buscar') {
  return renderConRouter(<BusquedaPage />, { ruta });
}

describe('BusquedaPage', () => {
  beforeEach(() => {
    listarTodasLasCarrerasMock.mockReset();
    listarTodasLasCarrerasMock.mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
    listarNovedadesMock.mockReset();
    listarNovedadesMock.mockResolvedValue(NOVEDADES_API_FIJA as NovedadApi[]);
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
  });

  it('muestra migas, título e invita a buscar sin consulta', () => {
    renderizar();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Resultados de búsqueda' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Escribí un término/)).toBeInTheDocument();
  });

  it('muestra el resumen y filtra por sección', async () => {
    renderizar('/buscar?q=inscri');
    expect(await screen.findByText(/resultados? para «inscri»/)).toBeInTheDocument();
    await screen.findByText('Inscripciones abiertas para el ciclo lectivo 2026');
    const filtro = await screen.findByRole('button', { name: 'Novedades' });
    await userEvent.click(filtro);
    expect(filtro).toHaveAttribute('aria-pressed', 'true');
    expect(
      within(screen.getByRole('list')).getByRole('link', { name: /Inscripciones abiertas/ }),
    ).toHaveAttribute('href', '/noticias/inscripciones-abiertas-para-el-ciclo-lectivo-2026');
    expect(
      within(screen.getByRole('list')).queryByRole('link', { name: /Cómo puedo inscribirme/ }),
    ).toBeNull();
  });

  it('al buscar desde el formulario actualiza la consulta', async () => {
    renderizar('/buscar');
    await userEvent.type(screen.getByLabelText('Buscar en el sitio'), 'sistemas');
    await userEvent.click(screen.getByRole('button', { name: /Buscar/ }));
    expect(
      await within(await screen.findByRole('list')).findByRole('link', {
        name: /Análisis de Sistemas/,
      }),
    ).toHaveAttribute('href', '/carreras/analisis-de-sistemas');
  });

  it('muestra el estado sin resultados con salida a las preguntas', async () => {
    renderizar('/buscar?q=zzzz');
    expect(await screen.findByText('Sin resultados para «zzzz».')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'preguntas frecuentes' })).toHaveAttribute(
      'href',
      '/faq',
    );
  });
});
