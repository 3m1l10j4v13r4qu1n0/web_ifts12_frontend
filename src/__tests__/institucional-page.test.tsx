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
      'b-autoridades',
      'b-plantel',
      'b-bedelia',
      'b-consejo',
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
    expect(within(plantel).getByRole('heading', { name: 'Equipo pedagógico' })).toBeInTheDocument();
    expect(within(plantel).getByRole('heading', { name: 'Tutora' })).toBeInTheDocument();
    expect(within(plantel).getByText('Clara Moroni')).toBeInTheDocument();
    const bedelia = document.getElementById('b-bedelia') as HTMLElement;
    expect(within(bedelia).getByRole('heading', { name: 'Equipo de Bedelía' })).toBeInTheDocument();
  });

  it('sin Historia, Misión ni Rol; Consejo de Convivencia pendiente de confirmar (25/11)', () => {
    renderConRouter(<InstitucionalPage />, { ruta: '/institucional' });
    expect(screen.queryByText(/Historia y misión/)).toBeNull();
    expect(screen.queryByText(/Rol en el sistema/)).toBeNull();
    expect(screen.getByRole('heading', { name: 'Consejo de Convivencia' })).toBeInTheDocument();
  });

  it('ordena Bedelía por apellido', async () => {
    const { apellido } = await import('../pages/InstitucionalPage');
    const nombres = ['Andrea Ezcurra', 'Esther Alonso', 'Julieta De Simone', 'Lorena Cini'];
    expect(nombres.map(apellido)).toEqual(['Ezcurra', 'Alonso', 'De Simone', 'Cini']);
    expect([...nombres].sort((a, b) => apellido(a).localeCompare(apellido(b), 'es'))).toEqual([
      'Esther Alonso',
      'Lorena Cini',
      'Julieta De Simone',
      'Andrea Ezcurra',
    ]);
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
