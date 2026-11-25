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

  it('muestra domicilio, horario y correo pendiente sin inventarlo', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByText('Misiones 26, C1083 ABB, CABA')).toBeInTheDocument();
    expect(
      screen.getByText(/Atención presencial: Lunes a viernes de 18:30 a 22:30 h/),
    ).toBeInTheDocument();
    expect(screen.getByText('A confirmar')).toBeInTheDocument();
  });

  it('tiene el formulario con asunto y privacidad, sin opción Tutorías', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByLabelText(/Asunto/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Acepto la/)).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: /Tutor/ })).toBeNull();
  });

  it('deriva a Alumnos (trámites y Tutoría) sin datos personales y muestra el mapa', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByRole('link', { name: /Ir a Alumnos/ })).toHaveAttribute('href', '/alumnos');
    expect(screen.queryByText(/Clara Moroni/)).toBeNull();
    expect(screen.getByRole('img', { name: /Esquema de ubicación/ })).toBeInTheDocument();
  });
});
