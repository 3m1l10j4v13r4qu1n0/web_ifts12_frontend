import { act, fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CariciaLineas } from '../components/diseno/CariciaLineas';

function Escenario() {
  return (
    <MemoryRouter initialEntries={['/']}>
      <CariciaLineas />
      <Routes>
        <Route path="/" element={<Link to="/carreras">Ir a carreras</Link>} />
        <Route path="/carreras" element={<p>Página de carreras</p>} />
      </Routes>
    </MemoryRouter>
  );
}

function reducirMovimiento(activo: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((consulta: string) => ({
      matches: activo && consulta.includes('reduce'),
      media: consulta,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      onchange: null,
      dispatchEvent: vi.fn(),
    })),
  );
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('CariciaLineas', () => {
  it('no aparece al entrar; al cambiar de página cruzan líneas finas y la página cambia al instante', () => {
    reducirMovimiento(false);
    vi.useFakeTimers();
    const { container } = render(<Escenario />);
    expect(container.querySelector('.caricia')).toBeNull();
    fireEvent.click(screen.getByText('Ir a carreras'));
    expect(screen.getByText('Página de carreras')).toBeInTheDocument();
    const capa = container.querySelector('.caricia');
    expect(capa).toHaveAttribute('aria-hidden', 'true');
    expect(capa?.querySelectorAll('.caricia-trazo')).toHaveLength(6);
    act(() => {
      vi.advanceTimersByTime(3200);
    });
    expect(container.querySelector('.caricia')).toBeNull();
  });

  it('con «reducir movimiento» no se muestra', () => {
    reducirMovimiento(true);
    const { container } = render(<Escenario />);
    fireEvent.click(screen.getByText('Ir a carreras'));
    expect(container.querySelector('.caricia')).toBeNull();
  });
});
