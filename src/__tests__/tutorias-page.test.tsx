import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { listarDocumentos } from '../api/services/contenido.service';
import TutoriasPage from '../pages/TutoriasPage';
import { renderConRouter } from '../test-utils';

vi.mock('../api/services/contenido.service');

describe('TutoriasPage', () => {
  beforeEach(() => {
    vi.mocked(listarDocumentos).mockReset().mockResolvedValue([]);
  });

  it('muestra los tres párrafos validados y la imagen', () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    expect(screen.getByRole('heading', { level: 1, name: 'Tutoría' })).toBeInTheDocument();
    expect(screen.getByText(/tiene como propósito acompañar/)).toBeInTheDocument();
    expect(screen.getByText(/A través del trabajo articulado/)).toBeInTheDocument();
    expect(screen.getByText(/constituye así un espacio/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Acompañamiento tutorial' })).toBeInTheDocument();
  });

  it('no publica datos personales: remite al correo institucional en Alumnos (25/11)', () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    expect(screen.queryByText(/clara\.moroni/)).toBeNull();
    expect(screen.queryByText(/Clara Moroni/)).toBeNull();
    expect(screen.getByRole('link', { name: /Ir a Alumnos/ })).toHaveAttribute(
      'href',
      '/alumnos#b-tutoria',
    );
  });

  it('sin material publicado lo dice y remite al campus', async () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    expect(
      await screen.findByText('Todavía no hay material publicado en el sitio.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'campus virtual' })).toHaveAttribute(
      'target',
      '_blank',
    );
  });
});
