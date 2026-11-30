import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { listarFaqs } from '../api/services/contenido.service';
import ContactoPage from '../pages/ContactoPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');
vi.mock('../api/services/contacto.service');

describe('ContactoPage', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_CONTACTO_HABILITADO', 'true');
    vi.mocked(listarFaqs).mockReset().mockResolvedValue([]);
  });
  afterEach(() => vi.unstubAllEnvs());

  it('no repite dirección, horario ni mapa del pie: remite a los datos de atención (25/11)', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.queryByText('Misiones 26, C1083 ABB, CABA')).toBeNull();
    expect(screen.queryByRole('img', { name: /Esquema de ubicación/ })).toBeNull();
    expect(screen.getByRole('button', { name: /Ver datos de atención/ })).toBeInTheDocument();
  });

  it('tiene el formulario con asunto y un aviso de datos que no exige aceptar una política pendiente', async () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByLabelText(/Asunto/)).toBeInTheDocument();
    expect(screen.queryByRole('checkbox')).toBeNull();
    expect(await screen.findByText(/pendiente de aprobación por el instituto/)).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: /Tutor/ })).toBeNull();
  });

  it('deriva a Alumnos (trámites y Tutoría) sin datos personales', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByRole('link', { name: /Ir a Alumnos/ })).toHaveAttribute('href', '/alumnos');
    expect(screen.queryByText(/Clara Moroni/)).toBeNull();
  });
});
