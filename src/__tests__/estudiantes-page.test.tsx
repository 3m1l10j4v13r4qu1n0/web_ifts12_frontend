import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarCalendario, listarDocumentos, listarFaqs } from '../api/services/contenido.service';
import EstudiantesPage from '../pages/EstudiantesPage';
import AppRouter from '../routes/AppRouter';
import { FAQS_API_FIJA, renderConRouter } from '../test-utils';
import type { EventoCalendarioApi } from '../types/api/contenido.schema';

vi.mock('../api/services/contenido.service');

const evento = (e: Partial<EventoCalendarioApi>): EventoCalendarioApi => ({
  id: 1,
  ciclo: 2026,
  titulo: 'Inicio de clases',
  descripcion: null,
  tipo: 'cursada',
  fecha_desde: '2026-03-16',
  fecha_hasta: null,
  destacado: false,
  ...e,
});

describe('EstudiantesPage', () => {
  beforeEach(() => {
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
    vi.mocked(listarCalendario).mockReset().mockResolvedValue([]);
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('ordena los bloques: Calendario, Trámites y Preguntas frecuentes (25/11)', () => {
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    expect(screen.getByRole('heading', { level: 1, name: 'Alumnos' })).toBeInTheDocument();
    const titulos = screen.getAllByRole('heading', { level: 2 });
    expect(titulos[0]).toHaveAccessibleName(/^Ciclo lectivo/);
    expect(titulos[1]).toHaveAccessibleName('Constancias, pases y equivalencias');
    expect(titulos[2]).toHaveAccessibleName('Todo sobre tu cursada');
  });

  it('sin fechas cargadas no muestra filas genéricas: avisa que el calendario está pendiente', async () => {
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    expect(await screen.findByText('Calendario pendiente de confirmación.')).toBeInTheDocument();
    expect(screen.queryByRole('list', { name: /calendario/i })).toBeNull();
  });

  it('lista las fechas oficiales de la API y resalta las mesas de examen', async () => {
    vi.mocked(listarCalendario).mockResolvedValue([
      evento({}),
      evento({
        id: 2,
        titulo: 'Mesas de examen de diciembre',
        tipo: 'mesa_examen',
        fecha_desde: '2026-12-01',
        fecha_hasta: '2026-12-12',
      }),
    ]);
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    const mesa = await screen.findByText('Mesas de examen de diciembre');
    expect(mesa.closest('li')).toHaveClass('key');
    expect(screen.getByText('Inicio de clases').closest('li')).not.toHaveClass('key');
    expect(
      screen.getByRole('heading', { level: 2, name: 'Ciclo lectivo 2026' }),
    ).toBeInTheDocument();
  });

  it('distingue el error de red del estado vacío', async () => {
    vi.mocked(listarCalendario).mockRejectedValue(new Error('caído'));
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    expect(await screen.findByRole('alert')).toHaveTextContent('No pudimos cargar el calendario');
    expect(screen.queryByText('Calendario pendiente de confirmación.')).toBeNull();
  });

  it('muestra solo las preguntas de estudiantes (misma fuente que /faq)', async () => {
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    expect(await screen.findByRole('button', { name: /horario de cursada/ })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /preinscribirme/ })).toBeNull();
  });

  it('muestra los trámites que llegan de la API (categoría «tramites») y las plataformas', async () => {
    const tramite = (id: number, pregunta: string) => ({
      id,
      pregunta,
      respuesta: 'Texto cargado desde el panel.',
      orden: id,
      categoria: 'tramites' as const,
    });
    vi.mocked(listarFaqs).mockResolvedValue([
      ...FAQS_API_FIJA,
      tramite(101, 'Constancia de examen'),
      tramite(102, 'Pases'),
    ]);
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    const tramites = document.getElementById('b-tramites') as HTMLElement;
    for (const titulo of ['Constancia de examen', 'Pases']) {
      expect(await within(tramites).findByRole('button', { name: titulo })).toBeInTheDocument();
    }
    // Los trámites no se repiten como preguntas frecuentes de Alumnos.
    const faq = document.getElementById('b-faq') as HTMLElement;
    expect(within(faq).queryByRole('button', { name: 'Pases' })).toBeNull();
    const tutoria = document.getElementById('b-tutoria') as HTMLElement;
    expect(within(tutoria).getByText('A confirmar por el instituto')).toBeInTheDocument();
    expect(screen.queryByText(/clara\.moroni/)).toBeNull();
    expect(screen.getByRole('link', { name: /Campus Virtual Moodle/ })).toHaveAttribute(
      'target',
      '_blank',
    );
    expect(screen.getByRole('link', { name: /SIU Guaraní/ })).toHaveAttribute('target', '_blank');
  });

  it('sin trámites cargados lo dice, sin inventar texto', async () => {
    renderConRouter(<EstudiantesPage />, { ruta: '/alumnos' });
    expect(
      await screen.findByText('Los trámites se publican cuando el instituto los confirme.'),
    ).toBeInTheDocument();
  });
});

describe('Ruta vieja /estudiantes', () => {
  it('redirige a /alumnos conservando el ancla', async () => {
    renderConRouter(<AppRouter />, { ruta: '/estudiantes#calendario-academico' });
    expect(await screen.findByRole('heading', { level: 1, name: 'Alumnos' })).toBeInTheDocument();
  });
});
