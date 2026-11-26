import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos, listarFaqs } from '../api/services/contenido.service';
import DocentesPage from '../pages/DocentesPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

describe('DocentesPage', () => {
  beforeEach(() => {
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
    vi.mocked(listarFaqs).mockReset().mockResolvedValue([]);
  });

  it('muestra los trámites docentes de la API (Apto Médico primero) y los accesos externos', async () => {
    vi.mocked(listarFaqs).mockResolvedValue([
      {
        id: 201,
        pregunta: 'Solicitud de Apto Médico',
        respuesta: '1. Pedí el turno por MiBA con tu cuenta @bue.',
        orden: 1,
        categoria: 'tramites_docentes',
      },
      {
        id: 202,
        pregunta: 'Licencias médicas',
        respuesta: 'Información a confirmar por el instituto.',
        orden: 2,
        categoria: 'tramites_docentes',
      },
    ]);
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    const tramites = document.getElementById('b-tramites') as HTMLElement;
    const botones = await within(tramites).findAllByRole('button');
    expect(botones.map((b) => b.textContent)).toEqual(
      expect.arrayContaining([
        expect.stringContaining('Solicitud de Apto Médico'),
        expect.stringContaining('Licencias médicas'),
      ]),
    );
    const accesos = screen.getByRole('region', { name: 'Accesos para docentes' });
    expect(within(accesos).getByRole('link', { name: /Campus Virtual/ })).toHaveAttribute(
      'target',
      '_blank',
    );
    expect(within(accesos).getByRole('link', { name: /SIU Guaraní/ })).toHaveAttribute(
      'target',
      '_blank',
    );
  });

  it('lista los documentos para docentes de la API', async () => {
    vi.mocked(listarDocumentos).mockImplementation(async (filtros) =>
      filtros?.seccion !== 'docentes'
        ? []
        : [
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
          ],
    );
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    expect(await screen.findByRole('link', { name: /Instructivo DDJJ/ })).toHaveAttribute(
      'href',
      'https://example.invalid/ddjj',
    );
    expect(listarDocumentos).toHaveBeenCalledWith({ seccion: 'docentes' });
  });

  it('el instructivo oficial de Apto Médico queda junto a los trámites (26/11)', async () => {
    vi.mocked(listarDocumentos).mockImplementation(async (filtros) =>
      filtros?.seccion !== 'tramites_docentes'
        ? []
        : [
            {
              id: 15,
              titulo: 'Instructivo oficial: Solicitud de Apto Médico (GCBA)',
              descripcion: null,
              seccion: 'tramites_docentes',
              tipo: 'instructivo',
              carrera_id: null,
              plan_estudio_id: null,
              url: '/api/v1/archivos/13/turno-apto-medico-docente.pdf',
              archivo: {
                id: 13,
                nombre_original: 'turno-apto-medico-docente.pdf',
                tipo_mime: 'application/pdf',
                tamano_bytes: 2347927,
                url: '/api/v1/archivos/13/turno-apto-medico-docente.pdf',
              },
              fecha_actualizacion: null,
              orden: 1,
            },
          ],
    );
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    const tramites = document.getElementById('b-tramites') as HTMLElement;
    const enlace = await within(tramites).findByRole('link', {
      name: /Instructivo oficial: Solicitud de Apto Médico/,
    });
    expect(enlace.getAttribute('href')).toMatch(/turno-apto-medico-docente\.pdf$/);
    expect(
      within(tramites).getByRole('heading', { name: 'Instructivos oficiales para descargar' }),
    ).toBeInTheDocument();
  });

  it('sin documentos lo informa', async () => {
    renderConRouter(<DocentesPage />, { ruta: '/docentes' });
    expect(
      await screen.findByText('Todavía no hay documentos para docentes publicados.'),
    ).toBeInTheDocument();
  });
});
