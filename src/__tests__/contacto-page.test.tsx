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
    expect(screen.getByText('Misiones 26, Ciudad de Buenos Aires')).toBeInTheDocument();
    expect(screen.getByText(/9:00 a 13:00 h y de 18:30 a 22:30 h/)).toBeInTheDocument();
    expect(screen.getByText('Próximamente')).toBeInTheDocument();
  });

  it('tiene el formulario con asunto y privacidad, sin opción Tutorías', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByLabelText(/Asunto/)).toBeInTheDocument();
    expect(screen.getByLabelText(/Acepto la/)).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: /Tutor/ })).toBeNull();
  });

  it('deriva las consultas de tutorías a la sección Tutorías y muestra el mapa', () => {
    renderConRouter(<ContactoPage />, { ruta: '/contacto' });
    expect(screen.getByRole('link', { name: /Escribí a la tutora/ })).toHaveAttribute(
      'href',
      '/tutorias',
    );
    expect(screen.getByRole('img', { name: /Esquema de ubicación/ })).toBeInTheDocument();
  });
});
