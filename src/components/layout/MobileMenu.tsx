import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ENLACES } from '../../constants/enlaces';
import { MENU_PRINCIPAL, MENU_SECUNDARIO } from '../../constants/navegacion';

interface MobileMenuProps {
  abierto: boolean;
  onCerrar: () => void;
}

/**
 * Menú móvil a pantalla completa del diseño (.mmenu, apertura circular).
 * Cerrado queda `inert` (fuera del orden de tabulación); al abrir lleva el foco al primer
 * enlace; Escape lo cierra y el foco vuelve al botón (lo hace el Header).
 */
function MobileMenu({ abierto, onCerrar }: MobileMenuProps) {
  const contenedor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.classList.toggle('menu', abierto);
    const nodo = contenedor.current;
    if (nodo) {
      if (abierto) nodo.removeAttribute('inert');
      else nodo.setAttribute('inert', '');
    }
    if (!abierto) return;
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
        {MENU_PRINCIPAL.map((item, i) => (
          <Link
            key={item.href}
            to={item.href}
            onClick={onCerrar}
            style={{ transitionDelay: `${(0.12 + i * 0.05).toFixed(2)}s` }}
          >
            {item.etiqueta}
            <small aria-hidden="true">0{i + 1}</small>
          </Link>
        ))}
      </nav>
      <div className="ext">
        {MENU_SECUNDARIO.map((item) => (
          <Link key={item.href} to={item.href} onClick={onCerrar}>
            {item.etiqueta}
          </Link>
        ))}
        <a href={ENLACES.moodle} target="_blank" rel="noopener noreferrer">
          Campus ↗
        </a>
        <a href={ENLACES.siu} target="_blank" rel="noopener noreferrer">
          SIU Guaraní ↗
        </a>
      </div>
    </div>
  );
}

export default MobileMenu;
