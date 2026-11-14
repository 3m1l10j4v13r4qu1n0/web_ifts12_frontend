import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FaqAcordeon from '../components/ui/FaqAcordeon';
import type { FaqItem } from '../types/domain/sitio.types';

const ITEMS: FaqItem[] = [
  {
    id: 'a',
    categoria: 'ingresantes',
    pregunta: '¿Pregunta uno?',
    respuesta: 'Respuesta uno\nSegundo párrafo',
  },
  {
    id: 'b',
    categoria: 'estudiantes',
    pregunta: '¿Pregunta dos?',
    respuesta: 'Ver https://ifts12online.com.ar/login/index.php',
  },
];

describe('FaqAcordeon', () => {
  it('muestra las preguntas con las respuestas ocultas y la categoría', () => {
    render(<FaqAcordeon items={ITEMS} />);
    const boton = screen.getByRole('button', { name: /Pregunta uno/ });
    expect(boton).toHaveAttribute('aria-expanded', 'false');
    expect(boton).toHaveTextContent('Ingresantes');
    expect(screen.queryByText('Respuesta uno')).not.toBeVisible();
  });

  it('abre y cierra una respuesta; separa párrafos y enlaza URLs', () => {
    render(<FaqAcordeon items={ITEMS} />);
    const boton = screen.getByRole('button', { name: /Pregunta uno/ });
    fireEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Segundo párrafo')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: /Pregunta dos/ }));
    expect(
      screen.getByRole('link', { name: 'https://ifts12online.com.ar/login/index.php' }),
    ).toHaveAttribute('target', '_blank');
    expect(boton).toHaveAttribute('aria-expanded', 'false');
  });

  it('avisa cuando no hay preguntas', () => {
    render(<FaqAcordeon items={[]} mensajeVacio="Nada por acá." />);
    expect(screen.getByRole('status')).toHaveTextContent('Nada por acá.');
  });
});
