import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos, listarPersonas } from '../api/services/contenido.service';
import InstitucionalPage from '../pages/InstitucionalPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

const renderizar = () => renderConRouter(<InstitucionalPage />, { ruta: '/institucional' });

describe('InstitucionalPage', () => {
  beforeEach(() => {
    vi.mocked(listarPersonas)
      .mockReset()
      .mockResolvedValue([
        { id: 1, nombre: 'Persona Rectoría', cargo: 'Rectora', grupo: 'autoridades', orden: 1 },
        {
          id: 2,
          nombre: 'Persona Consejo',
          cargo: 'Consejo Directivo',
          grupo: 'consejo_directivo',
          orden: 1,
        },
      ]);
    vi.mocked(listarDocumentos)
      .mockReset()
      .mockResolvedValue([
        {
          id: 9,
          titulo: 'Código de Convivencia del IFTS N.º 12',
          descripcion: null,
          seccion: 'institucional',
          tipo: 'normativa',
          carrera_id: null,
          plan_estudio_id: null,
          url: '/api/v1/archivos/3/codigo.pdf',
          archivo: {
            id: 3,
            nombre_original: 'codigo.pdf',
            tipo_mime: 'application/pdf',
            tamano_bytes: 134047,
            url: '/api/v1/archivos/3/codigo.pdf',
          },
          fecha_actualizacion: null,
          orden: 1,
        },
      ]);
  });

  it('muestra nombres y cargos por grupo desde la API', async () => {
    renderizar();
    expect(await screen.findByRole('heading', { name: 'Autoridades' })).toBeInTheDocument();
    expect(screen.getByText('Persona Rectoría')).toBeInTheDocument();
    expect(screen.getByText('Rectora')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Consejo Directivo' })).toBeInTheDocument();
  });

  it('no inventa la historia: queda con mensaje de proceso', () => {
    renderizar();
    expect(screen.getByText(/publica el texto de historia y presentación/)).toBeInTheDocument();
  });

  it('enlaza el Código de Convivencia descargable', async () => {
    renderizar();
    const lista = await screen.findByRole('list', { name: 'Normativa institucional' });
    expect(within(lista).getByText('Código de Convivencia del IFTS N.º 12')).toBeInTheDocument();
    expect(within(lista).getByRole('link', { name: /Descargar/ })).toHaveAttribute(
      'href',
      '/api/v1/archivos/3/codigo.pdf',
    );
  });

  it('muestra el estado vacío honesto si no hay personas cargadas', async () => {
    vi.mocked(listarPersonas).mockResolvedValue([]);
    renderizar();
    expect(
      await screen.findByText(
        'El instituto publica los nombres y cargos cuando estén verificados.',
      ),
    ).toBeInTheDocument();
  });
});
