import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { identidadCarrera, nombreSinPrefijo } from '../../constants/identidadCarreras';
import {
  MENU_PRINCIPAL,
  MENU_SECUNDARIO,
  SUBSECCIONES_INSTITUCIONAL,
} from '../../constants/navegacion';
import { useCarreras } from '../../hooks/useCarreras';
import { useConfiguracion } from '../../hooks/useConfiguracion';
import { conTurno } from '../../utils/textos';
import Icono from '../diseno/Icono';
import BuscadorGlobal from './BuscadorGlobal';
import MobileMenu from './MobileMenu';

const COLORES_SUB = ['#2f61d6', '#1d7aa3', '#123d80', '#4aa3d4', '#0b2c5e'];

/**
 * Institucional: un único acceso compacto con desplegable (profesor, 28/11/2026). Se abre con
 * clic o con Enter/Espacio, se recorre con Tab y se cierra con Escape, con un clic afuera o al
 * navegar. El pasar el mouse lo sigue mostrando, pero ya no es la única forma de abrirlo.
 */
function MenuInstitucional({ activo }: { activo: boolean }) {
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef<HTMLDivElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const idPanel = useId();
  const { pathname, hash } = useLocation();

  // biome-ignore lint/correctness/useExhaustiveDependencies: al navegar se cierra
  useEffect(() => setAbierto(false), [pathname, hash]);
  useEffect(() => {
    if (!abierto) return;
    const alClic = (evento: MouseEvent) => {
      if (!contenedor.current?.contains(evento.target as Node)) setAbierto(false);
    };
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    // Al salir con Tab del desplegable, se cierra.
    const nodo = contenedor.current;
    const alSalirFoco = (evento: FocusEvent) => {
      if (!nodo?.contains(evento.relatedTarget as Node | null)) setAbierto(false);
    };
    document.addEventListener('mousedown', alClic);
    document.addEventListener('keydown', alTeclear);
    nodo?.addEventListener('focusout', alSalirFoco);
    return () => {
      document.removeEventListener('mousedown', alClic);
      document.removeEventListener('keydown', alTeclear);
      nodo?.removeEventListener('focusout', alSalirFoco);
    };
  }, [abierto]);

  return (
    <div ref={contenedor} className={`it desp ${activo ? 'on' : ''} ${abierto ? 'abierto' : ''}`}>
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={idPanel}
        onClick={() => setAbierto((valor) => !valor)}
      >
        Institucional
        <Icono nombre="chev" tamano={13} grosor={2.4} className="chev" />
      </button>
      <div className="mega" id={idPanel}>
        <Link to="/institucional" className="mega-todo">
          <i style={{ background: '#0b2c5e' }} />
          <span>Ver todo Institucional</span>
        </Link>
        {SUBSECCIONES_INSTITUCIONAL.map(([etiqueta, ancla], i) => (
          <Link key={ancla} to={`/institucional#${ancla}`}>
            <i style={{ background: COLORES_SUB[i % COLORES_SUB.length] }} />
            <span>{etiqueta}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Ocultar el encabezado al bajar solo si se activa el movimiento extendido. */
const OCULTAR_AL_BAJAR = import.meta.env.VITE_ANIMACION_EXTENDIDA === 'true';

/**
 * Encabezado: barra superior con dirección, horario de atención y los accesos de comunidad
 * (Ingresantes, Alumnos, Docentes y Graduados); marca; menú principal (Inicio → Institucional →
 * Carreras → …) con el desplegable de Institucional y el de Carreras; buscador y menú móvil.
 * Sin accesos directos a Campus ni SIU (están dentro de Alumnos y Docentes).
 * Por defecto el encabezado queda siempre visible (revisión 13/11).
 */
function Header() {
  const { carreras } = useCarreras();
  const { dato } = useConfiguracion();
  const { pathname } = useLocation();
  const [solido, setSolido] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [buscadorAbierto, setBuscadorAbierto] = useState(false);
  const botonMenu = useRef<HTMLButtonElement>(null);
  const botonBuscar = useRef<HTMLButtonElement>(null);
  const ultimoY = useRef(0);

  useEffect(() => {
    const alDesplazar = () => {
      const y = window.scrollY;
      setSolido(y > 30);
      if (OCULTAR_AL_BAJAR) setOculto(y > 500 && y > ultimoY.current);
      ultimoY.current = y;
    };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  // Atajos de teclado del diseño: Ctrl/⌘ + K o "/" abren el buscador.
  useEffect(() => {
    const alTeclear = (evento: KeyboardEvent) => {
      const escribiendo = /input|textarea|select/i.test(
        (document.activeElement as HTMLElement | null)?.tagName ?? '',
      );
      if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'k') {
        evento.preventDefault();
        setBuscadorAbierto(true);
      } else if (evento.key === '/' && !escribiendo) {
        evento.preventDefault();
        setBuscadorAbierto(true);
      }
    };
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, []);

  // Al navegar se cierra el menú móvil.
  // biome-ignore lint/correctness/useExhaustiveDependencies: el cambio de ruta cierra el menú
  useEffect(() => {
    setMenuAbierto(false);
  }, [pathname]);

  const activo = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div className="info">
            {dato('direccion_postal') && (
              <span>
                <Icono nombre="pin" tamano={14} grosor={2} /> {dato('direccion_postal')}
              </span>
            )}
            {dato('horario_atencion_corto') && (
              <span>
                <Icono nombre="clock" tamano={14} grosor={2} /> Atención presencial:{' '}
                {dato('horario_atencion_corto')}
              </span>
            )}
          </div>
          {/* Accesos de comunidad (28/11/2026). */}
          <nav aria-label="Comunidad del instituto">
            {MENU_SECUNDARIO.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) => (isActive ? 'k on' : 'k')}
              >
                {item.etiqueta}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
      <header className={`main ${solido ? 'solid' : ''} ${oculto ? 'hide' : ''}`} id="hdr">
        <div className="wrap hbar">
          <Link to="/" className="brand" aria-label="IFTS N°12 — Inicio">
            <span className="esc">
              <img src="/img/diseno/caba.webp" alt="" />
            </span>
            <span className="wm" aria-hidden="true">
              <b>
                IFTS<em>12</em>
              </b>
              <small>
                Instituto de Formación
                <br />
                Técnica Superior
              </small>
            </span>
            <span className="sep" aria-hidden="true" />
            <img className="upcn" src="/img/diseno/upcn.webp" alt="UPCN" />
          </Link>
          <nav className="nav" id="nav" aria-label="Navegación principal">
            {MENU_PRINCIPAL.map((item) => {
              if (item.href === '/institucional') {
                return <MenuInstitucional key={item.href} activo={activo(item.href)} />;
              }
              const conMenu = item.href === '/carreras';
              return (
                <div key={item.href} className={`it ${activo(item.href) ? 'on' : ''}`}>
                  <NavLink to={item.href} end={item.href === '/'}>
                    {item.etiqueta}
                    {conMenu && <Icono nombre="chev" tamano={13} grosor={2.4} className="chev" />}
                  </NavLink>
                  {conMenu && carreras.length > 0 && (
                    <div className="mega" style={{ minWidth: 430 }}>
                      {carreras.map((carrera) => {
                        const id = identidadCarrera(carrera.id, carrera.nombre);
                        return (
                          <Link key={carrera.id} to={`/carreras/${carrera.id}`}>
                            <i style={{ background: id.color }} />
                            <span>
                              {nombreSinPrefijo(carrera.nombre)}
                              {carrera.turno && (
                                <small>
                                  {conTurno(carrera.turno)}
                                  {carrera.horario ? ` · ${carrera.horario}` : ''}
                                </small>
                              )}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="hact">
            <button
              ref={botonBuscar}
              type="button"
              className="sbtn"
              aria-haspopup="dialog"
              aria-expanded={buscadorAbierto}
              aria-controls="buscador-global"
              onClick={() => setBuscadorAbierto(true)}
            >
              <Icono nombre="search" tamano={18} grosor={2} />
              <span className="sl">Buscar</span>
              <kbd>Ctrl K</kbd>
              <span className="sr">Buscar en el sitio</span>
            </button>
            <button
              ref={botonMenu}
              type="button"
              className="burger"
              aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuAbierto}
              aria-controls="menu-principal-mobile"
              onClick={() => setMenuAbierto((abierto) => !abierto)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu
        abierto={menuAbierto}
        onCerrar={() => {
          setMenuAbierto(false);
          botonMenu.current?.focus();
        }}
      />
      <BuscadorGlobal
        abierto={buscadorAbierto}
        onCerrar={() => {
          setBuscadorAbierto(false);
          botonBuscar.current?.focus();
        }}
      />
    </>
  );
}

export default Header;
