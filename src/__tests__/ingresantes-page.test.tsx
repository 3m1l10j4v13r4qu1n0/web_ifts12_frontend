import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarFaqs } from '../api/services/contenido.service';
import IngresantesPage from '../pages/IngresantesPage';
import { FAQS_API_FIJA, PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');
vi.mock('../api/services/carrera.service');

function renderizar() {
  return renderConRouter(<IngresantesPage />, { ruta: '/ingresantes' });
}

describe('IngresantesPage', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
  });

  it('muestra breadcrumb, título y bajada', () => {
    renderizar();
    expect(screen.getByRole('heading', { level: 1, name: 'Ingresantes' })).toBeInTheDocument();
    expect(screen.getByText(/Cómo inscribirte a las tecnicaturas/)).toBeInTheDocument();
  });

  it('no repite el listado de carreras (pedido del instituto)', async () => {
    renderizar();
    await screen.findByText('¿Qué requisitos necesito para preinscribirme?');
    expect(screen.queryByRole('heading', { name: 'Carreras disponibles' })).toBeNull();
    expect(screen.queryByRole('link', { name: /Ver carrera: Tecnicatura Superior/ })).toBeNull();
    expect(listarTodasLasCarreras).not.toHaveBeenCalled();
  });

  it('muestra las tres preguntas guía con los requisitos', async () => {
    renderizar();
    expect(
      await screen.findByText(
        '¿Cómo puedo inscribirme en una de las tecnicaturas del IFTS N.º 12?',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('¿Dónde puedo realizar la preinscripción?')).toBeInTheDocument();
    expect(
      screen.getByText(/Título secundario o certificado de título en trámite/),
    ).toBeInTheDocument();
  });

  it('muestra los enlaces pendientes con estado honesto, sin botones falsos', async () => {
    renderizar();
    expect(
      await screen.findByText('Instructivo paso a paso: enlace próximamente'),
    ).toBeInTheDocument();
    expect(screen.getByText('Enlace a la preinscripción: próximamente')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Ir a la preinscripción/ })).toBeNull();
  });

  it('lista el resto de las FAQ de ingresantes y enlaza a /faq', async () => {
    renderizar();
    expect(
      await screen.findByRole('button', { name: /validez en todo el territorio/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver todas las preguntas' })).toHaveAttribute(
      'href',
      '/faq',
    );
  });
});
