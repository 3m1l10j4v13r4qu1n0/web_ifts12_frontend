import { act, fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { BienvenidaLogos } from '../components/diseno/BienvenidaLogos';

function Escenario() {
  return (
    <MemoryRouter initialEntries={['/']}>
      <BienvenidaLogos />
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

/** Avanza el reloj falso dejando correr las promesas pendientes. */
async function avanzar(ms: number) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

describe('BienvenidaLogos', () => {
  it('al entrar muestra los logos, los enciende y después se retira despacio', async () => {
    reducirMovimiento(false);
    vi.useFakeTimers();
    const { container } = render(<Escenario />);
    const telon = () => container.querySelector('.telon');
    expect(telon()).toHaveClass('telon-portada');
    expect(container.querySelector('.telon-upcn')).toHaveAttribute(
      'src',
      '/img/diseno/upcn_blanco_hd.png',
    );
    await avanzar(1600);
    expect(container.querySelector('.telon-logos')).toHaveClass('telon-encendido');
    await avanzar(3000);
    expect(telon()).toHaveClass('telon-portada');
    await avanzar(500);
    expect(telon()).toHaveClass('telon-baja');
    await avanzar(1200);
    expect(telon()).toHaveClass('telon-quieto');
    expect(container.querySelector('.telon-logos')).toBeNull();
  });

  it('entre páginas no hay transición: la página cambia al instante', async () => {
    reducirMovimiento(false);
    vi.useFakeTimers();
    const { container } = render(<Escenario />);
    await avanzar(7000);
    fireEvent.click(screen.getByText('Ir a carreras'));
    expect(screen.getByText('Página de carreras')).toBeInTheDocument();
    expect(container.querySelector('.telon')).toHaveClass('telon-quieto');
  });

  it('con «reducir movimiento» no hay bienvenida', () => {
    reducirMovimiento(true);
    const { container } = render(<Escenario />);
    expect(container.querySelector('.telon')).toHaveClass('telon-quieto');
    expect(container.querySelector('.telon-logos')).toBeNull();
  });
});
