import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos, listarFaqs } from '../api/services/contenido.service';
import IngresantesPage from '../pages/IngresantesPage';
import { FAQS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

describe('IngresantesPage', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('muestra requisitos y la preinscripción con estado honesto si no hay enlace oficial', () => {
    renderConRouter(<IngresantesPage />, { ruta: '/ingresantes' });
    expect(screen.getByRole('heading', { level: 1, name: 'Ingresantes' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Título secundario' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Documento de identidad' })).toBeInTheDocument();
    expect(screen.getByText('Enlace oficial a confirmar por el instituto')).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Link de preinscripción/ })).toBeNull();
  });

  it('lista las preguntas de ingreso de la API', async () => {
    renderConRouter(<IngresantesPage />, { ruta: '/ingresantes' });
    expect(
      await screen.findByRole('button', { name: /Dónde puedo realizar la preinscripción/ }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /horario de cursada/ })).toBeNull();
  });

  it('avisa el error de las preguntas sin mostrarlo como vacío', async () => {
    vi.mocked(listarFaqs).mockRejectedValue(new Error('caído'));
    renderConRouter(<IngresantesPage />, { ruta: '/ingresantes' });
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar las preguntas');
  });
});
