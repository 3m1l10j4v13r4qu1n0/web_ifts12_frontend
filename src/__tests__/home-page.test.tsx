import { screen, waitFor, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarFaqs, listarSlider } from '../api/services/contenido.service';
import { listarNovedades } from '../api/services/novedad.service';
import HomePage from '../pages/HomePage';
import { PAGINA_CARRERAS_API_FIJA, renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');
vi.mock('../api/services/carrera.service');
vi.mock('../api/services/novedad.service');

const faq = (id: number, categoria: string, pregunta: string) => ({
  id,
  categoria,
  pregunta,
  respuesta: `Respuesta ${id}`,
  orden: id,
  activo: true,
});

describe('HomePage (decisiones del profesor, 28/11)', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_NOVEDADES_HABILITADAS', 'true');
    vi.mocked(listarSlider).mockReset().mockResolvedValue([]);
    vi.mocked(listarFaqs)
      .mockReset()
      .mockResolvedValue([
        faq(1, 'ingresantes', '¿Cómo me inscribo?'),
        faq(2, 'estudiantes', '¿Cómo accedo al Campus Virtual?'),
        faq(3, 'docentes', '¿Dónde está el cronograma?'),
      ] as never);
    vi.mocked(listarNovedades).mockReset().mockResolvedValue([]);
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
  });

  it('muestra la oferta de carreras antes de Novedades, sin Campus ni accesos rápidos', async () => {
    const { container } = renderConRouter(<HomePage />, { ruta: '/' });
    await screen.findByRole('heading', { name: 'Carreras' });
    const titulos = [...container.querySelectorAll('h2[id^="t-"]')].map((h) => h.id);
    expect(titulos.indexOf('t-carreras')).toBeLessThan(titulos.indexOf('t-novedades'));
    expect(container.querySelector('.campus')).toBeNull();
    expect(container.querySelector('.quick')).toBeNull();
    expect(screen.queryByText(/Accesos/)).toBeNull();
    expect(screen.queryByRole('link', { name: /Ingresar al campus|SIU Guaraní/ })).toBeNull();
    expect(screen.queryByRole('link', { name: /Ver todas las carreras/ })).toBeNull();
    await waitFor(() => expect(container.querySelector('.cgrid')).not.toBeNull());
    const tarjetas = within(container.querySelector('.cgrid') as HTMLElement).getAllByRole('link');
    expect(tarjetas).toHaveLength(PAGINA_CARRERAS_API_FIJA.items.length);
  });

  it('agrega el convenio con UPCN antes de la bajada y conserva «Quiero inscribirme»', async () => {
    renderConRouter(<HomePage />, { ruta: '/' });
    const convenio = screen.getByText(
      'Institución educativa en convenio con la Unión del Personal Civil de la Nación (UPCN)',
    );
    const bajada = await screen.findByText('Formación técnica superior, pública y de calidad.');
    expect(
      convenio.compareDocumentPosition(bajada) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: /Quiero inscribirme/ })).toHaveAttribute(
      'href',
      '/ingresantes',
    );
    expect(screen.queryByText(/Cómo Ingresar/i)).toBeNull();
  });

  it('muestra solo preguntas de Ingresantes y sin «Ver todas las preguntas»', async () => {
    renderConRouter(<HomePage />, { ruta: '/' });
    expect(await screen.findByText('¿Cómo me inscribo?')).toBeInTheDocument();
    expect(screen.queryByText('¿Cómo accedo al Campus Virtual?')).toBeNull();
    expect(screen.queryByText('¿Dónde está el cronograma?')).toBeNull();
    expect(screen.queryByRole('link', { name: /Ver todas las preguntas/ })).toBeNull();
  });

  it('si no hay preguntas de Ingresantes no las completa con las de otro público', async () => {
    vi.mocked(listarFaqs).mockResolvedValue([faq(2, 'estudiantes', 'De cursada')] as never);
    renderConRouter(<HomePage />, { ruta: '/' });
    expect(await screen.findByText('Información pendiente de carga.')).toBeInTheDocument();
    expect(screen.queryByText('De cursada')).toBeNull();
  });

  it('muestra las notas destacadas en el carrusel y cada una lleva a su nota', async () => {
    const nota = (id: number, titulo: string, destacado: boolean, imagen: string | null) => ({
      id,
      titulo,
      copete: null,
      contenido: 'Texto.',
      categoria: 'Institucional',
      imagen_url: imagen,
      imagen_alt: null,
      destacado,
      publicada: true,
      fecha_publicacion: `2026-11-2${id}T10:00:00`,
    });
    vi.mocked(listarSlider).mockResolvedValue([
      {
        id: 9,
        titulo: 'Visita CIPER',
        subtitulo: null,
        imagen_url: '/documentos/visita.jpg',
        orden: 1,
      },
    ] as never);
    vi.mocked(listarNovedades).mockResolvedValue([
      nota(1, 'Nota común', false, '/img/a.jpg'),
      nota(2, 'Inscripciones abiertas', true, '/img/b.jpg'),
      nota(3, 'Charla sin foto', true, null),
    ] as never);
    const { container } = renderConRouter(<HomePage />, { ruta: '/' });
    const carrusel = await screen.findByRole('region', { name: 'Destacados del instituto' });
    await waitFor(() =>
      expect(within(carrusel).getAllByRole('group', { hidden: true })).toHaveLength(3),
    );
    const titulos = within(carrusel)
      .getAllByRole('group', { hidden: true })
      .map((g) => g.getAttribute('aria-label'));
    expect(titulos).toEqual([
      '1 de 3: Charla sin foto',
      '2 de 3: Inscripciones abiertas',
      '3 de 3: Visita CIPER',
    ]);
    const leer = within(carrusel).getByRole('link', { name: /Leer la nota.*Charla sin foto/ });
    expect(leer).toHaveAttribute('href', '/noticias/charla-sin-foto');
    expect(container.querySelector('.fs.sin-foto')).not.toBeNull();
    expect(within(carrusel).queryByText('Nota común')).toBeNull();
  });
});
