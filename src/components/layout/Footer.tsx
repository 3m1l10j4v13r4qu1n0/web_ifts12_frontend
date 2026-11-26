import { Link } from 'react-router-dom';
import { NAV_FOOTER_MAPA, NAV_FOOTER_SERVICIOS } from '../../constants/navegacion';
import { useConfiguracion } from '../../hooks/useConfiguracion';
import Icono from '../diseno/Icono';
import { Pendiente } from '../diseno/Kit';
import { LineasFlujo } from '../diseno/LineasFlujo';
import { MapaOnce } from '../diseno/MapaOnce';

/** Colores oficiales de las líneas de subte (para el distintivo de cada estación). */
const COLOR_SUBTE: Record<string, [string, string]> = {
  A: ['#18a8de', '#fff'],
  B: ['#ee3d3d', '#fff'],
  C: ['#2a5db0', '#fff'],
  D: ['#1b8b4a', '#fff'],
  E: ['#7a3f99', '#fff'],
  H: ['#f7c200', '#111'],
  P: ['#f39200', '#111'],
};

/** «A | Alberti · Plaza Miserere | aclaración» → estaciones (dato «como_llegar_subte»). */
function estacionesSubte(texto: string) {
  return texto
    .split('\n')
    .map((linea) => linea.split('|').map((parte) => parte.trim()))
    .filter(([letra, estacion]) => letra && estacion)
    .map(([letra, estacion, aclaracion]) => ({
      letra: letra.toUpperCase().slice(0, 1),
      estacion,
      aclaracion,
    }));
}

const mostrarAdmin = import.meta.env.VITE_MOSTRAR_ACCESO_ADMIN === 'true';

/** Pie oscuro: atención presencial, cómo llegar, mapa, columnas y logos (sin formulario). */
function Footer() {
  const { dato, aConfirmar } = useConfiguracion();
  const correo = dato('correo_institucional');
  const colectivos = dato('como_llegar_colectivos')
    .split(',')
    .map((linea) => linea.trim())
    .filter(Boolean);
  const subte = estacionesSubte(dato('como_llegar_subte'));
  const plataformas = [
    { id: 'campus', etiqueta: 'Campus Virtual Moodle', clave: 'url_campus' as const },
    { id: 'siu', etiqueta: 'SIU Guaraní · Autogestión', clave: 'url_siu' as const },
    { id: 'inscripcion', etiqueta: 'Preinscripción GCBA', clave: 'url_preinscripcion' as const },
  ].map((item) => ({ ...item, href: dato(item.clave), aConfirmar: aConfirmar(item.clave) }));
  return (
    <footer id="pie">
      <LineasFlujo tono="oscuro" />
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h5>Contacto</h5>
            <h2>Atención presencial</h2>
            <div className="cinfo">
              <div>
                <span className="ci">
                  <Icono nombre="pin" />
                </span>
                <span>
                  <b>{dato('direccion_postal')}</b>
                  {dato('direccion_referencia')}
                </span>
              </div>
              {(dato('horario_atencion') || aConfirmar('horario_atencion')) && (
                <div>
                  <span className="ci">
                    <Icono nombre="clock" />
                  </span>
                  <span>
                    <b>Horario</b>
                    {dato('horario_atencion') || <Pendiente>A confirmar</Pendiente>}
                  </span>
                </div>
              )}
              {(correo || aConfirmar('correo_institucional')) && (
                <div>
                  <span className="ci">
                    <Icono nombre="mail" />
                  </span>
                  <span>
                    <b>Correo institucional</b>
                    {correo ? (
                      <a href={`mailto:${correo}`}>{correo}</a>
                    ) : (
                      <Pendiente>A confirmar</Pendiente>
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>
          <div>
            <h5>Cómo llegar</h5>
            {colectivos.length > 0 && (
              <>
                <b style={{ color: '#fff', display: 'block', marginBottom: 4 }}>Colectivos</b>
                <ul className="lines" aria-label="Líneas de colectivo cercanas">
                  {colectivos.map((linea) => (
                    <li key={linea}>
                      <span>{linea}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {subte.length > 0 && (
              <>
                <b style={{ color: '#fff', display: 'block', margin: '18px 0 0' }}>Subte</b>
                <div className="subte">
                  {subte.map(({ letra, estacion, aclaracion }) => {
                    const [fondo, texto] = COLOR_SUBTE[letra] ?? ['#5a6b80', '#fff'];
                    return (
                      <div
                        key={`${letra}-${estacion}`}
                        className={aclaracion ? 'subte-b' : undefined}
                      >
                        <i style={{ background: fondo, color: texto }}>{letra}</i>
                        {aclaracion ? (
                          <span>
                            {estacion}
                            <small>{aclaracion}</small>
                          </span>
                        ) : (
                          estacion
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
          <div className="mapcol">
            <h5>Ubicación</h5>
            <div className="map">
              <MapaOnce />
            </div>
            <a
              className="lnk"
              style={{ '--c': '#8fd0f0', marginTop: 14 } as React.CSSProperties}
              href={dato('mapa_url')}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir en Google Maps <Icono nombre="ext" tamano={16} grosor={2.2} />
            </a>
          </div>
        </div>
        <div className="fcols">
          <nav aria-label="Mapa del sitio en el pie">
            <h5>Mapa del sitio</h5>
            {NAV_FOOTER_MAPA.map((item) => (
              <Link key={item.href} to={item.href}>
                {item.etiqueta}
              </Link>
            ))}
          </nav>
          <nav aria-label="Servicios en el pie">
            <h5>Servicios</h5>
            {NAV_FOOTER_SERVICIOS.map((item) => (
              <Link key={item.etiqueta} to={item.href}>
                {item.etiqueta}
              </Link>
            ))}
          </nav>
          <nav aria-label="Plataformas externas en el pie">
            <h5>Plataformas externas</h5>
            {plataformas.map((item) =>
              item.href ? (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.etiqueta}
                </a>
              ) : item.aConfirmar ? (
                <span key={item.id}>{item.etiqueta} · a confirmar</span>
              ) : null,
            )}
          </nav>
        </div>
        {/* El formulario del pie se retiró (25/11/2026): las consultas siguen en Contacto. */}
        <div className="fbot">
          <div className="logos">
            <span>
              <img src="/img/diseno/caba_blanco.png" alt="Gobierno de la Ciudad de Buenos Aires" />
            </span>
            <span>
              <img src="/img/diseno/ifts12_blanco.png" alt="IFTS N°12" />
            </span>
            <span>
              <img src="/img/diseno/upcn_blanco.png" alt="UPCN" />
            </span>
          </div>
          {mostrarAdmin && (
            <Link className="adm" to="/admin/login">
              Administración
            </Link>
          )}
          <span>
            © 2026 IFTS N°12 · Ministerio de Educación · Gobierno de la Ciudad de Buenos Aires
          </span>
        </div>
        {dato('pie_leyenda') && <p className="flegend">{dato('pie_leyenda')}</p>}
      </div>
    </footer>
  );
}

export default Footer;
