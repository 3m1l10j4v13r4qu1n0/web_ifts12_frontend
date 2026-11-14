import { fireEvent, screen } from '@testing-library/react';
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
    expect(screen.getByRole('heading', { level: 1, name: 'Tutorías' })).toBeInTheDocument();
    expect(screen.getByText(/tiene como propósito acompañar/)).toBeInTheDocument();
    expect(screen.getByText(/A través del trabajo articulado/)).toBeInTheDocument();
    expect(screen.getByText(/constituye así un espacio/)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Acompañamiento tutorial' })).toBeInTheDocument();
  });

  it('ofrece el correo de la tutora con asunto prellenado, año y carrera, sin horarios', () => {
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    const enlace = screen.getByRole('link', { name: /Escribir a la tutora/ });
    expect(enlace.getAttribute('href')).toBe(
      `mailto:clara.moroni@bue.edu.ar?subject=${encodeURIComponent('Sitio Web - Tutorías - Tu Nombre y Apellido')}`,
    );
    expect(screen.getByText('Sitio Web - Tutorías - Tu Nombre y Apellido')).toBeInTheDocument();
    expect(screen.getByText(/año y la carrera/)).toBeInTheDocument();
    expect(screen.queryByText(/horario de atención/i)).toBeNull();
  });

  it('copia el correo y lo anuncia', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    renderConRouter(<TutoriasPage />, { ruta: '/tutorias' });
    fireEvent.click(screen.getByRole('button', { name: /Copiar correo/ }));
    expect(await screen.findByText('Correo copiado al portapapeles.')).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith('clara.moroni@bue.edu.ar');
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
