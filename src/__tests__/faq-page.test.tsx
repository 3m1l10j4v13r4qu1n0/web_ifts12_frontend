import { fireEvent, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarFaqs } from '../api/services/contenido.service';
import FaqPage from '../pages/FaqPage';
import { FAQS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

describe('FaqPage', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
  });

  it('muestra todas las preguntas de la API y filtra por categoría', async () => {
    renderConRouter(<FaqPage />, { ruta: '/faq' });
    expect(await screen.findByRole('button', { name: /Dónde puedo realizar/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /horario de cursada/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Ingresantes' }));
    expect(screen.getByRole('button', { name: 'Ingresantes' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.queryByRole('button', { name: /horario de cursada/ })).toBeNull();
  });

  it('busca sin distinguir acentos y avisa si no hay resultados', async () => {
    renderConRouter(<FaqPage />, { ruta: '/faq' });
    const buscador = await screen.findByRole('searchbox', {
      name: 'Buscar en las preguntas frecuentes',
    });
    fireEvent.change(buscador, { target: { value: 'validez' } });
    expect(
      screen.getByRole('button', { name: /validez en todo el territorio/ }),
    ).toBeInTheDocument();
    fireEvent.change(buscador, { target: { value: 'zzzz' } });
    expect(
      screen.getByText('No encontramos preguntas que coincidan con tu búsqueda.'),
    ).toBeInTheDocument();
  });

  it('distingue el error de red', async () => {
    vi.mocked(listarFaqs).mockRejectedValue(new Error('caído'));
    renderConRouter(<FaqPage />, { ruta: '/faq' });
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'No pudimos cargar las preguntas frecuentes',
    );
  });
});
