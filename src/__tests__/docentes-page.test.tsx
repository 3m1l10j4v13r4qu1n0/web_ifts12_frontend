import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos } from '../api/services/contenido.service';
import DocentesPage from '../pages/DocentesPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

const renderizar = () => renderConRouter(<DocentesPage />, { ruta: '/docentes' });

describe('DocentesPage', () => {
  beforeEach(() => {
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('ya no lista el cuerpo docente (queda en cada carrera)', () => {
    renderizar();
    expect(screen.getByRole('heading', { level: 1, name: 'Docentes' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Cuerpo docente por carrera' })).toBeNull();
  });

  it('muestra los cuatro trámites pedidos por el instituto con estado honesto', async () => {
    renderizar();
    for (const titulo of [
      'Cronograma de presencialidad y virtualidad',
      'Declaración jurada (DDJJ)',
      'Licencias médicas',
      'Oferta de cargos de IFTS',
    ]) {
      expect(screen.getByRole('heading', { name: titulo })).toBeInTheDocument();
    }
    expect(await screen.findAllByText('Instructivo o enlace oficial: próximamente.')).toHaveLength(
      4,
    );
  });

  it('ubica cada documento cargado en su trámite', async () => {
    vi.mocked(listarDocumentos).mockResolvedValue([
      {
        id: 4,
        titulo: 'Instructivo DDJJ docente',
        descripcion: null,
        seccion: 'docentes',
        tipo: 'enlace',
        carrera_id: null,
        plan_estudio_id: null,
        url: 'https://example.invalid/ddjj',
        archivo: null,
        fecha_actualizacion: '2026-11-10',
        orden: 1,
      },
    ]);
    renderizar();
    expect(await screen.findByText('Instructivo DDJJ docente')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Abrir enlace/ })).toHaveAttribute(
      'href',
      'https://example.invalid/ddjj',
    );
    expect(screen.getAllByText('Instructivo o enlace oficial: próximamente.')).toHaveLength(3);
  });

  it('conserva los accesos de interés', () => {
    renderizar();
    expect(screen.getByRole('heading', { name: 'Accesos de interés' })).toBeInTheDocument();
  });
});
