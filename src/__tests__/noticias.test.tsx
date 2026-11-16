import { fireEvent, screen, within } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarNovedades } from '../api/services/novedad.service';
import NotaCompletaPage from '../pages/NotaCompletaPage';
import NoticiasPage from '../pages/NoticiasPage';
import { NOVEDADES_API_FIJA, renderConRouter } from '../test-utils';
import type { NovedadApi } from '../types/api/novedad.types';

vi.mock('../api/services/novedad.service');

const SLUG_INSCRIPCIONES = 'inscripciones-abiertas-para-el-ciclo-lectivo-2026';
const FIJA = NOVEDADES_API_FIJA as NovedadApi[];

const listado = () => screen.getByRole('region', { name: 'Listado de novedades' });
const renderizarListado = () => renderConRouter(<NoticiasPage />, { ruta: '/noticias' });
const renderizarNota = (ruta: string) =>
  renderConRouter(
    <Routes>
      <Route path="/noticias/:id" element={<NotaCompletaPage />} />
    </Routes>,
    { ruta },
  );

function muchas(n: number): NovedadApi[] {
  return Array.from({ length: n }, (_, i) => ({
    ...FIJA[0],
    id: 100 + i,
    titulo: `Novedad de prueba ${i + 1}`,
    fecha_publicacion: `2026-0${(i % 9) + 1}-10T12:00:00`,
  }));
}

describe('NoticiasPage', () => {
  beforeEach(() => {
    vi.mocked(listarNovedades).mockReset().mockResolvedValue(FIJA);
  });

  it('lista las novedades publicadas con fecha dd/mm/aaaa y categoría', async () => {
    renderizarListado();
    await screen.findByRole('region', { name: 'Listado de novedades' });
    const tarjeta = await within(listado()).findByRole('link', { name: /Inscripciones abiertas/ });
    expect(tarjeta).toHaveAttribute('href', `/noticias/${SLUG_INSCRIPCIONES}`);
    expect(within(tarjeta).getByText('Ingresantes · 28/09/2026')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('2 novedades encontradas');
  });

  it('filtra por palabra clave sin distinguir acentos y por categoría', async () => {
    renderizarListado();
    const buscador = await screen.findByRole('searchbox', { name: 'Buscar novedades' });
    fireEvent.change(buscador, { target: { value: 'tutorias' } });
    expect(
      within(listado()).getByRole('link', { name: /Tutorías para Estudiantes/ }),
    ).toBeInTheDocument();
    expect(within(listado()).queryByRole('link', { name: /Inscripciones abiertas/ })).toBeNull();
    fireEvent.change(buscador, { target: { value: '' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ingresantes' }));
    expect(screen.getByRole('button', { name: 'Ingresantes' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(within(listado()).queryByRole('link', { name: /Tutorías para Estudiantes/ })).toBeNull();
  });

  it('filtra por año y mes y permite limpiar los filtros', async () => {
    vi.mocked(listarNovedades).mockResolvedValue([
      ...FIJA,
      { ...FIJA[0], id: 9, titulo: 'Nota de marzo', fecha_publicacion: '2025-03-01T10:00:00' },
    ]);
    renderizarListado();
    fireEvent.change(await screen.findByLabelText('Año'), { target: { value: '2025' } });
    expect(within(listado()).getByRole('link', { name: /Nota de marzo/ })).toBeInTheDocument();
    expect(within(listado()).queryByRole('link', { name: /Inscripciones abiertas/ })).toBeNull();
    fireEvent.change(screen.getByLabelText('Mes'), { target: { value: '09' } });
    expect(screen.getByText('No encontramos novedades con esos filtros.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Limpiar filtros' }));
    expect(
      within(listado()).getByRole('link', { name: /Inscripciones abiertas/ }),
    ).toBeInTheDocument();
  });

  it('pagina de a 6 y vuelve a la primera al filtrar', async () => {
    vi.mocked(listarNovedades).mockResolvedValue(muchas(8));
    renderizarListado();
    const paginacion = await screen.findByRole('navigation', { name: 'Paginación de novedades' });
    expect(within(listado()).getAllByRole('link', { name: /Novedad de prueba/ })).toHaveLength(6);
    fireEvent.click(within(paginacion).getByRole('button', { name: 'Página 2' }));
    expect(within(listado()).getAllByRole('link', { name: /Novedad de prueba/ })).toHaveLength(2);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'prueba' } });
    expect(within(listado()).getAllByRole('link', { name: /Novedad de prueba/ })).toHaveLength(6);
  });

  it('sin novedades lo dice; con error lo distingue y deja reintentar', async () => {
    vi.mocked(listarNovedades).mockResolvedValue([]);
    const { unmount } = renderizarListado();
    expect(await screen.findByText('Aún no hay novedades publicadas.')).toBeInTheDocument();
    unmount();
    vi.mocked(listarNovedades).mockRejectedValue(new Error('caído'));
    renderizarListado();
    const alerta = await screen.findByRole('alert');
    expect(alerta).toHaveTextContent('No pudimos cargar las novedades');
    expect(within(alerta).getByRole('button', { name: 'Reintentar' })).toBeInTheDocument();
  });
});

describe('NotaCompletaPage', () => {
  beforeEach(() => {
    vi.mocked(listarNovedades).mockReset().mockResolvedValue(FIJA);
  });

  it('muestra la nota con migas, copete, cuerpo y otras novedades', async () => {
    renderizarNota(`/noticias/${SLUG_INSCRIPCIONES}`);
    expect(await screen.findByText(/Te invitamos a inscribirte/)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Inscripciones abiertas para el ciclo lectivo 2026',
      }),
    ).toBeInTheDocument();
    const migas = screen.getByRole('navigation', { name: 'Ruta de navegación' });
    expect(within(migas).getByRole('link', { name: 'Novedades' })).toHaveAttribute(
      'href',
      '/noticias',
    );
    expect(screen.getByText('Ingresantes · 28/09/2026')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Otras novedades' })).toBeInTheDocument();
  });

  it('muestra la foto con su texto alternativo cuando existe', async () => {
    vi.mocked(listarNovedades).mockResolvedValue([
      {
        ...FIJA[0],
        imagen_url: '/api/v1/archivos/3/foto.webp',
        imagen_alt: 'Estudiantes en el aula',
      },
    ]);
    renderizarNota(`/noticias/${SLUG_INSCRIPCIONES}`);
    expect(await screen.findByRole('img', { name: 'Estudiantes en el aula' })).toBeInTheDocument();
  });

  it('copia el enlace y lo anuncia', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    renderizarNota(`/noticias/${SLUG_INSCRIPCIONES}`);
    fireEvent.click(await screen.findByRole('button', { name: /Copiar enlace/ }));
    expect(await screen.findByText('Enlace copiado al portapapeles.')).toBeInTheDocument();
  });

  it('un id inexistente muestra la página 404', async () => {
    renderizarNota('/noticias/no-existe');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Página no encontrada' }),
    ).toBeInTheDocument();
  });
});
