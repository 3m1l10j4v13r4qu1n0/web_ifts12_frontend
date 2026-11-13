import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarFaqs } from '../api/services/contenido.service';
import FaqPage from '../pages/FaqPage';
import { FAQS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

function renderizar() {
  return renderConRouter(<FaqPage />, { ruta: '/faq' });
}

describe('FaqPage', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
  });

  it('abre en el segmento Ingresantes con las preguntas de la API', async () => {
    renderizar();
    expect(screen.getByRole('tab', { name: 'Ingresantes' })).toHaveAttribute(
      'aria-selected',
      'true',
    );
    expect(
      await screen.findByRole('button', { name: '¿Qué requisitos necesito para preinscribirme?' }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '¿Cuál es el horario de cursada?' })).toBeNull();
  });

  it('filtra las preguntas del segmento activo con el buscador interno', async () => {
    const usuario = userEvent.setup();
    renderizar();
    await screen.findByRole('button', { name: /requisitos/ });
    await usuario.type(screen.getByLabelText('Buscar en preguntas frecuentes'), 'títulos');
    expect(
      screen.getByRole('button', { name: /validez en todo el territorio/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /requisitos/ })).toBeNull();
  });

  it('avisa cuando la búsqueda no tiene resultados', async () => {
    const usuario = userEvent.setup();
    renderizar();
    await screen.findByRole('button', { name: /requisitos/ });
    await usuario.type(screen.getByLabelText('Buscar en preguntas frecuentes'), 'zzzz');
    expect(
      screen.getByText('No encontramos preguntas que coincidan con tu búsqueda.'),
    ).toBeInTheDocument();
  });

  it('muestra el estado vacío en un segmento sin preguntas', async () => {
    const usuario = userEvent.setup();
    renderizar();
    await screen.findByRole('button', { name: /requisitos/ });
    await usuario.click(screen.getByRole('tab', { name: 'Docentes' }));
    expect(screen.getByText('Todavía no hay preguntas en este segmento.')).toBeInTheDocument();
  });

  it('muestra error con reintento si la API falla', async () => {
    vi.mocked(listarFaqs).mockRejectedValue({ status: 0, mensaje: 'Sin conexión' });
    renderizar();
    const alerta = await screen.findByRole('alert');
    expect(
      within(alerta).getByText('No pudimos cargar las preguntas frecuentes.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });
});
