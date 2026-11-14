import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ENLACES } from '../../constants/enlaces';
import { identidadCarrera, nombreSinPrefijo } from '../../constants/identidadCarreras';
import { MENU_PRINCIPAL } from '../../constants/navegacion';
import { useCarreras } from '../../hooks/useCarreras';
import Icono from '../diseno/Icono';
import BuscadorGlobal from './BuscadorGlobal';
import MobileMenu from './MobileMenu';

/** Anclas de Institucional (bloques de la página). */
export const SUBSECCIONES_INSTITUCIONAL = [
  ['Nosotros', 'b-nosotros'],
  ['Autoridades', 'b-autoridades'],
  ['Plantel administrativo', 'b-plantel'],
  ['Régimen de Estudios y Enseñanza', 'b-estudios'],
  ['Régimen de Convivencia', 'b-convivencia'],
  ['Enlaces de interés', 'b-enlaces'],
] as const;
const COLORES_SUB = ['#2f61d6', '#1d7aa3', '#1e8a7e', '#22a650', '#0b2c5e', '#4aa3d4'];

/** Ocultar el encabezado al bajar solo si se activa el movimiento extendido. */
const OCULTAR_AL_BAJAR = import.meta.env.VITE_ANIMACION_EXTENDIDA === 'true';

/**
 * Encabezado del diseño aprobado: barra superior, marca, navegación de 9 accesos (V1)
 * con menús de Carreras e Institucional, buscador y menú móvil.
 * Por defecto el encabezado queda siempre visible (revisión 13/11).
 */
function Header() {
  const { carreras } = useCarreras();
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
            <span>
              <Icono nombre="pin" tamano={14} grosor={2} /> Misiones 26, CABA
            </span>
            <span>
              <Icono nombre="clock" tamano={14} grosor={2} /> Lun a vie · 9 a 13 h y 18:30 a 22:30 h
            </span>
          </div>
          <nav aria-label="Accesos rápidos">
            <a className="k" href={ENLACES.moodle} target="_blank" rel="noopener noreferrer">
              Campus
            </a>
            <a className="k" href={ENLACES.siu} target="_blank" rel="noopener noreferrer">
              SIU Guaraní
            </a>
            {ENLACES.inscripcion ? (
              <a className="k" href={ENLACES.inscripcion} target="_blank" rel="noopener noreferrer">
                Preinscripción GCBA
              </a>
            ) : (
              <Link to="/ingresantes">Preinscripción GCBA</Link>
            )}
            <Link to="/faq">Preguntas frecuentes</Link>
          </nav>
        </div>
      </div>
      <header className={`main ${solido ? 'solid' : ''} ${oculto ? 'hide' : ''}`} id="hdr">
        <div className="wrap hbar">
          <Link to="/" className="brand" aria-label="IFTS N.º 12 — Inicio">
            <span className="esc">
              <img src="/img/diseno/caba.webp" alt="" />
            </span>
            <span className="wm" aria-hidden="true">
              <b>
                IFTS <em>12</em>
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
              const conMenu = item.href === '/carreras' || item.href === '/institucional';
              return (
                <div key={item.href} className={`it ${activo(item.href) ? 'on' : ''}`}>
                  <NavLink to={item.href} end={item.href === '/'}>
                    {item.etiqueta}
                    {conMenu && <Icono nombre="chev" tamano={13} grosor={2.4} className="chev" />}
                  </NavLink>
                  {item.href === '/carreras' && carreras.length > 0 && (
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
                                  {carrera.turno}
                                  {carrera.horario ? ` · ${carrera.horario}` : ''}
                                </small>
                              )}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                  {item.href === '/institucional' && (
                    <div className="mega">
                      {SUBSECCIONES_INSTITUCIONAL.map(([etiqueta, ancla], i) => (
                        <Link key={ancla} to={`/institucional#${ancla}`}>
                          <i style={{ background: COLORES_SUB[i] }} />
                          <span>{etiqueta}</span>
                        </Link>
                      ))}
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
