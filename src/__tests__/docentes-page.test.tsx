import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos } from '../api/services/contenido.service';
import DocentesPage from '../pages/DocentesPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

describe('DocentesPage', () => {
  beforeEach(() => {
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('muestra los cuatro trámites con estado honesto y los accesos externos', () => {
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    for (const t of [
      'Cronograma presencialidad / virtualidad',
      'Declaración jurada (DDJJ)',
      'Licencias médicas',
      'Oferta de cargos de IFTS',
    ]) {
      expect(screen.getByRole('heading', { name: t })).toBeInTheDocument();
    }
    expect(screen.getAllByText('A confirmar')).toHaveLength(4);
    const accesos = screen.getByRole('region', { name: 'Accesos para docentes' });
    expect(within(accesos).getByRole('link', { name: /Campus virtual/ })).toHaveAttribute(
      'target',
      '_blank',
    );
    expect(within(accesos).getByRole('link', { name: /SIU Guaraní/ })).toHaveAttribute(
      'target',
      '_blank',
    );
  });

  it('lista los documentos para docentes de la API', async () => {
    vi.mocked(listarDocumentos).mockResolvedValue([
      {
        id: 7,
        titulo: 'Instructivo DDJJ',
        descripcion: null,
        seccion: 'docentes',
        tipo: 'instructivo',
        carrera_id: null,
        plan_estudio_id: null,
        url: 'https://example.invalid/ddjj',
        archivo: null,
        fecha_actualizacion: null,
        orden: 1,
      },
    ]);
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    expect(await screen.findByRole('link', { name: /Instructivo DDJJ/ })).toHaveAttribute(
      'href',
      'https://example.invalid/ddjj',
    );
    expect(listarDocumentos).toHaveBeenCalledWith({ seccion: 'docentes' });
  });

  it('sin documentos lo informa', async () => {
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    expect(
      await screen.findByText('Todavía no hay documentos para docentes publicados.'),
    ).toBeInTheDocument();
  });
});
