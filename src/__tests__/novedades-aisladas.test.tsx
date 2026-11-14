import { fireEvent, screen } from '@testing-library/react';
import { Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { listarTodasLasCarreras } from '../api/services/carrera.service';
import { listarFaqs, listarSlider } from '../api/services/contenido.service';
import { listarNovedades } from '../api/services/novedad.service';
import Header from '../components/layout/Header';
import { useNovedades } from '../hooks/useNovedades';
import HomePage from '../pages/HomePage';
import NotaCompletaPage from '../pages/NotaCompletaPage';
import NoticiasPage from '../pages/NoticiasPage';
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

const AVISO = 'Las novedades no están habilitadas en este entorno.';

function Sonda() {
  const { habilitado, cargando, error, novedades } = useNovedades();
  return (
    <p>{`habilitado:${habilitado} cargando:${cargando} error:${error ?? 'null'} total:${novedades.length}`}</p>
  );
}

/** Con la bandera apagada no se pide el endpoint y las rutas lo dicen, sin simular “vacío”. */
describe('novedades deshabilitadas por entorno', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_NOVEDADES_HABILITADAS', 'false');
    vi.mocked(listarTodasLasCarreras).mockReset().mockResolvedValue(PAGINA_CARRERAS_API_FIJA);
    vi.mocked(listarNovedades)
      .mockReset()
      .mockResolvedValue(NOVEDADES_API_FIJA as NovedadApi[]);
    vi.mocked(listarFaqs).mockReset().mockResolvedValue(FAQS_API_FIJA);
    vi.mocked(listarSlider).mockReset().mockResolvedValue([]);
  });
  afterEach(() => vi.unstubAllEnvs());

  it('el hook no consulta el endpoint', () => {
    renderConRouter(<Sonda />);
    expect(
      screen.getByText('habilitado:false cargando:false error:null total:0'),
    ).toBeInTheDocument();
    expect(listarNovedades).not.toHaveBeenCalled();
  });

  it('Inicio y el listado avisan que el módulo no está habilitado', async () => {
    const { unmount } = renderConRouter(<HomePage />);
    expect(await screen.findByText(AVISO)).toBeInTheDocument();
    unmount();
    renderConRouter(<NoticiasPage />, { ruta: '/noticias' });
    expect(screen.getByText(AVISO)).toBeInTheDocument();
    expect(screen.queryByRole('searchbox')).toBeNull();
  });

  it('la nota completa avisa con salida a /noticias, no un 404', () => {
    renderConRouter(
      <Routes>
        <Route path="/noticias/:id" element={<NotaCompletaPage />} />
      </Routes>,
      { ruta: '/noticias/una-nota' },
    );
    expect(screen.getByText(/no están habilitadas/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver a novedades' })).toHaveAttribute(
      'href',
      '/noticias',
    );
  });

  it('el buscador global no indexa novedades', async () => {
    renderConRouter(<Header />);
    fireEvent.click(screen.getByRole('button', { name: /Buscar/ }));
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'inscripciones abiertas' } });
    expect(await screen.findByText(/Sin resultados/)).toBeInTheDocument();
  });
});
