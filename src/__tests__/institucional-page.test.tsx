import { screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos, listarPersonas } from '../api/services/contenido.service';
import InstitucionalPage from '../pages/InstitucionalPage';
import { renderConRouter } from '../test-utils';
import type { PersonaApi } from '../types/api/contenido.schema';

vi.mock('../api/services/contenido.service');

const persona = (
  id: number,
  nombre: string,
  grupo: string,
  cargo: string | null = null,
  detalle: string | null = null,
): PersonaApi => ({
  id,
  nombre,
  grupo,
  cargo,
  detalle,
  orden: id,
});

describe('InstitucionalPage', () => {
  beforeEach(() => {
    vi.mocked(listarPersonas)
      .mockReset()
      .mockResolvedValue([
        persona(1, 'Natalia Chebitelli', 'autoridades', 'Rectora'),
        persona(2, 'Juan Facundo Muciaccia', 'autoridades', 'Secretario Académico', 'Turno Noche'),
        persona(3, 'Edith Olmedo Carmona', 'consejo_directivo'),
        persona(4, 'Clara Moroni', 'equipo_pedagogico', 'Tutora'),
        persona(5, 'Lorena Cini', 'bedelia', 'Bedelía'),
      ]);
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('muestra la barra de secciones con las seis anclas del menú', () => {
    renderConRouter(<InstitucionalPage />, { ruta: '/institucional' });
    for (const id of [
      'b-nosotros',
      'b-autoridades',
      'b-plantel',
      'b-estudios',
      'b-convivencia',
      'b-enlaces',
    ]) {
      expect(document.getElementById(id)).not.toBeNull();
    }
  });

  it('publica el Equipo de Conducción y el plantel; el Consejo Directivo vencido no se muestra', async () => {
    renderConRouter(<InstitucionalPage />, { ruta: '/institucional' });
    expect(await screen.findByText('Natalia Chebitelli')).toBeInTheDocument();
    expect(screen.getByText('Rectora')).toBeInTheDocument();
    expect(screen.getByText('Juan Facundo Muciaccia')).toBeInTheDocument();
    expect(screen.getByText('(Turno Noche)')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Equipo de Conducción' })).toBeInTheDocument();
    expect(screen.queryByText(/Consejo Directivo/)).toBeNull();
    expect(screen.queryByText('Edith Olmedo Carmona')).toBeNull();
    const plantel = document.getElementById('b-plantel') as HTMLElement;
    expect(within(plantel).getByText('Clara Moroni · Tutora')).toBeInTheDocument();
    expect(within(plantel).getByRole('heading', { name: 'Equipo de Bedelía' })).toBeInTheDocument();
  });

  it('no dice “está redactando”: marca Historia y misión como pendiente de envío', () => {
    renderConRouter(<InstitucionalPage />, { ruta: '/institucional' });
    expect(
      screen.getByText('El texto de Historia y misión está pendiente de envío por el instituto.'),
    ).toBeInTheDocument();
    expect(screen.queryByText(/redactando/)).toBeNull();
  });

  it('distingue error de personas y vacío de normativa', async () => {
    vi.mocked(listarPersonas).mockRejectedValue(new Error('caído'));
    renderConRouter(<InstitucionalPage />, { ruta: '/institucional' });
    expect((await screen.findAllByRole('alert'))[0]).toHaveTextContent(
      'No pudimos cargar las autoridades',
    );
    expect(
      await screen.findByText(
        /Régimen de Estudios y Enseñanza se publica cuando el instituto lo envíe/,
      ),
    ).toBeInTheDocument();
  });
});
