import { Link } from 'react-router-dom';
import { NAV_FOOTER_MAPA, NAV_FOOTER_SERVICIOS } from '../../constants/navegacion';
import { useConfiguracion } from '../../hooks/useConfiguracion';
import Icono from '../diseno/Icono';
import { Pendiente } from '../diseno/Kit';
import { LineasFlujo } from '../diseno/LineasFlujo';
import { MapaOnce } from '../diseno/MapaOnce';

const COLECTIVOS = [
  2, 5, 7, 8, 19, 31, 32, 41, 56, 57, 61, 62, 64, 68, 71, 75, 84, 86, 88, 90, 95, 98, 101, 103, 104,
  105, 115, 118, 129, 132, 146, 151, 164, 168, 188, 194,
];

const mostrarAdmin = import.meta.env.VITE_MOSTRAR_ACCESO_ADMIN === 'true';

/** Pie oscuro: atención presencial, cómo llegar, mapa, columnas y logos (sin formulario). */
function Footer() {
  const { dato } = useConfiguracion();
  const correo = dato('correo_institucional');
  const plataformas = [
    { id: 'campus', etiqueta: 'Campus Virtual Moodle', href: dato('url_campus') },
    { id: 'siu', etiqueta: 'SIU Guaraní · Autogestión', href: dato('url_siu') },
    { id: 'inscripcion', etiqueta: 'Preinscripción GCBA', href: dato('url_preinscripcion') },
  ];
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
              <div>
                <span className="ci">
                  <Icono nombre="clock" />
                </span>
                <span>
                  <b>Horario</b>
                  {dato('horario_atencion') || <Pendiente>A confirmar</Pendiente>}
                </span>
              </div>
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
            </div>
          </div>
          <div>
            <h5>Cómo llegar</h5>
            <b style={{ color: '#fff', display: 'block', marginBottom: 4 }}>Colectivos</b>
            <ul className="lines" aria-label="Líneas de colectivo cercanas">
              {COLECTIVOS.map((linea) => (
                <li key={linea}>
                  <span>{linea}</span>
                </li>
              ))}
            </ul>
            <b style={{ color: '#fff', display: 'block', margin: '18px 0 0' }}>Subte</b>
            <div className="subte">
              <div>
                <i style={{ background: '#18a8de' }}>A</i>Alberti · Plaza Miserere (Línea A)
              </div>
              <div>
                <i style={{ background: '#f7c200', color: '#111' }}>H</i>Once (Línea H)
              </div>
              <div className="subte-b">
                <i style={{ background: '#ee3d3d' }}>B</i>
                <span>
                  Pueyrredón (Línea B)
                  <small>
                    Combiná con la H en Corrientes y bajate en Once, o caminá unas 5 cuadras por Av.
                    Pueyrredón.
                  </small>
                </span>
              </div>
            </div>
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
              ) : (
                <span key={item.id}>{item.etiqueta} · a confirmar</span>
              ),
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
        <p className="flegend">
          Sitio en construcción · Los contenidos institucionales son validados por el instituto.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
