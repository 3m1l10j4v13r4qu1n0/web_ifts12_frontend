import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MENU_PRINCIPAL,
  MENU_SECUNDARIO,
  SUBSECCIONES_INSTITUCIONAL,
} from '../../constants/navegacion';

interface MobileMenuProps {
  abierto: boolean;
  onCerrar: () => void;
}

/**
 * Menú móvil a pantalla completa del diseño (.mmenu, apertura circular).
 * Cerrado queda `inert` (fuera del orden de tabulación); al abrir lleva el foco al primer
 * enlace; Escape lo cierra y el foco vuelve al botón (lo hace el Header).
 * Institucional se despliega en el lugar (botón con aria-expanded) para llegar a sus apartados
 * desde el celular sin depender de pasar el mouse (28/11/2026).
 */
function MobileMenu({ abierto, onCerrar }: MobileMenuProps) {
  const contenedor = useRef<HTMLDivElement>(null);
  const [institucional, setInstitucional] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('menu', abierto);
    const nodo = contenedor.current;
    if (nodo) {
      if (abierto) nodo.removeAttribute('inert');
      else nodo.setAttribute('inert', '');
    }
    if (!abierto) {
      setInstitucional(false);
      return;
    }
    const primero = nodo?.querySelector<HTMLElement>('a');
    window.setTimeout(() => primero?.focus(), 50);
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', alTeclear);
    return () => {
      window.removeEventListener('keydown', alTeclear);
      document.body.classList.remove('menu');
    };
  }, [abierto, onCerrar]);

  return (
    <div
      ref={contenedor}
      className="mmenu"
      id="menu-principal-mobile"
      role="dialog"
      aria-modal={abierto}
      aria-label="Menú principal"
      aria-hidden={!abierto}
    >
      <nav aria-label="Navegación principal (móvil)">
        {MENU_PRINCIPAL.map((item, i) => {
          const demora = { transitionDelay: `${(0.12 + i * 0.05).toFixed(2)}s` };
          if (item.href === '/institucional') {
            return (
              <div key={item.href} className="msub">
                <button
                  type="button"
                  aria-expanded={institucional}
                  aria-controls="mmenu-institucional"
                  onClick={() => setInstitucional((valor) => !valor)}
                  style={demora}
                >
                  {item.etiqueta}
                  <small aria-hidden="true">{institucional ? '−' : '+'}</small>
                </button>
                <div id="mmenu-institucional" hidden={!institucional}>
                  <Link to="/institucional" onClick={onCerrar}>
                    Ver todo Institucional
                  </Link>
                  {SUBSECCIONES_INSTITUCIONAL.map(([etiqueta, ancla]) => (
                    <Link key={ancla} to={`/institucional#${ancla}`} onClick={onCerrar}>
                      {etiqueta}
                    </Link>
                  ))}
                </div>
              </div>
            );
          }
          return (
            <Link key={item.href} to={item.href} onClick={onCerrar} style={demora}>
              {item.etiqueta}
              <small aria-hidden="true">0{i + 1}</small>
            </Link>
          );
        })}
      </nav>
      <div className="ext">
        {MENU_SECUNDARIO.map((item) => (
          <Link key={item.href} to={item.href} onClick={onCerrar}>
            {item.etiqueta}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MobileMenu;
