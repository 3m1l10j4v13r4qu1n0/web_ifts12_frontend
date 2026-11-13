import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarCalendario, listarDocumentos, listarFaqs } from '../api/services/contenido.service';
import EstudiantesPage from '../pages/EstudiantesPage';
import { FAQS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

function renderizarPagina() {
  return renderConRouter(<EstudiantesPage />, { ruta: '/estudiantes' });
}

describe('EstudiantesPage', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
    vi.mocked(listarCalendario).mockReset().mockResolvedValue([]);
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('muestra breadcrumb, título y bajada', () => {
    renderizarPagina();
    const nav = screen.getByRole('navigation', { name: 'Ruta de navegación' });
    expect(within(nav).getByRole('link', { name: 'Inicio' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('heading', { level: 1, name: 'Estudiantes' })).toBeInTheDocument();
  });

  it('ubica el calendario primero y las preguntas después (orden pedido por el instituto)', async () => {
    renderizarPagina();
    const titulos = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titulos[0]).toMatch(/^Calendario académico/);
    expect(titulos[1]).toBe('Preguntas frecuentes de estudiantes');
    // Ya no hay tarjetas con viñetas ni tabla de mesas duplicada.
    expect(screen.queryByRole('heading', { name: 'Trámites e información' })).toBeNull();
    expect(screen.queryByRole('heading', { name: 'Mesas de examen final' })).toBeNull();
    expect(
      await screen.findByText(
        'El calendario oficial del ciclo se publica cuando el instituto lo cargue.',
      ),
    ).toBeInTheDocument();
  });

  it('resalta en negrita las mesas de examen dentro del calendario', async () => {
    vi.mocked(listarCalendario).mockResolvedValue([
      {
        id: 1,
        ciclo: 2026,
        titulo: 'Inicio de clases',
        descripcion: null,
        tipo: 'cursada',
        fecha_desde: '2026-03-16',
        fecha_hasta: null,
        destacado: false,
      },
      {
        id: 2,
        ciclo: 2026,
        titulo: 'Mesas de examen de diciembre',
        descripcion: null,
        tipo: 'mesa_examen',
        fecha_desde: '2026-12-01',
        fecha_hasta: '2026-12-12',
        destacado: true,
      },
    ]);
    renderizarPagina();
    const mesa = await screen.findByText('Mesas de examen de diciembre');
    expect(mesa.tagName).toBe('STRONG');
    expect(screen.getByText('1 dic 2026 al 12 dic 2026')).toBeInTheDocument();
    expect(screen.getByText('Inicio de clases').tagName).not.toBe('STRONG');
  });

  it('muestra las preguntas de estudiantes de la API en acordeones', async () => {
    const usuario = userEvent.setup();
    renderizarPagina();
    const pregunta = await screen.findByRole('button', { name: '¿Cuál es el horario de cursada?' });
    expect(
      screen.queryByRole('button', { name: /inscribirme en una de las tecnicaturas/ }),
    ).toBeNull();
    await usuario.click(pregunta);
    expect(screen.getByText(/de 18:30 a 22:30 h/)).toBeInTheDocument();
  });

  it('conserva Becas, Boleto y Títulos con estado honesto hasta la decisión', () => {
    renderizarPagina();
    for (const tema of ['Becas', 'Boleto estudiantil', 'Trámite de títulos']) {
      expect(screen.getByRole('button', { name: tema })).toBeInTheDocument();
    }
  });

  it('distingue el error de red del estado vacío', async () => {
    vi.mocked(listarFaqs).mockRejectedValue({ status: 0, mensaje: 'Sin conexión' });
    renderizarPagina();
    expect(
      await screen.findByText('No pudimos cargar las preguntas frecuentes.'),
    ).toBeInTheDocument();
  });
});
