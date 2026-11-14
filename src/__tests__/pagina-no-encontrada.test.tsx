import { fireEvent, screen } from '@testing-library/react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import PaginaNoEncontrada from '../pages/PaginaNoEncontrada';
import { renderConRouter } from '../test-utils';

function Ruta() {
  const l = useLocation();
  return <output data-testid="ruta">{l.pathname + l.search}</output>;
}

function renderizar() {
  return renderConRouter(
    <Routes>
      <Route
        path="*"
        element={
          <>
            <PaginaNoEncontrada />
            <Ruta />
          </>
        }
      />
    </Routes>,
    { ruta: '/ruta-que-no-existe' },
  );
}

describe('PaginaNoEncontrada', () => {
  it('muestra título, bajada y el acceso a Inicio', () => {
    renderizar();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Página no encontrada' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/La dirección no existe o cambió/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ir al inicio' })).toHaveAttribute('href', '/');
  });

  it('busca en el sitio desde el formulario', () => {
    renderizar();
    fireEvent.change(screen.getByLabelText('Buscar en el sitio'), {
      target: { value: 'plan de estudios' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Buscar/ }));
    expect(screen.getByTestId('ruta')).toHaveTextContent('/buscar?q=plan%20de%20estudios');
  });

  it('el formulario vacío va a /buscar sin parámetro', () => {
    renderizar();
    fireEvent.click(screen.getByRole('button', { name: /Buscar/ }));
    expect(screen.getByTestId('ruta')).toHaveTextContent(/^\/buscar$/);
  });
});
