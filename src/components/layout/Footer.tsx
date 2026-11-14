import { Link } from 'react-router-dom';
import { DATOS_CONTACTO } from '../../constants/enlaces';
import {
  NAV_FOOTER_MAPA,
  NAV_FOOTER_PLATAFORMAS,
  NAV_FOOTER_SERVICIOS,
} from '../../constants/navegacion';
import formas from '../diseno/formas.json';
import Icono from '../diseno/Icono';
import { Pendiente } from '../diseno/Kit';
import FormularioConsulta from '../ui/FormularioConsulta';

const COLECTIVOS = [
  2, 5, 7, 8, 19, 31, 32, 41, 56, 57, 61, 62, 64, 68, 71, 75, 84, 86, 88, 90, 95, 98, 101, 103, 104,
  105, 115, 118, 129, 132, 146, 151, 164, 168, 188, 194,
];

const P1 = formas.ola1;
const P2 = formas.ola2;
const P3 = formas.ola3;
const capa = (d: string, color: string, opacidad = 1) => (
  <svg viewBox="0 0 1440 170" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d={d} fill={color} opacity={opacidad} />
  </svg>
);

const mostrarAdmin = import.meta.env.VITE_MOSTRAR_ACCESO_ADMIN === 'true';

/** Pie oscuro del diseño: contacto, cómo llegar, mapa, columnas, formulario y logos. */
function Footer() {
  return (
    <footer id="pie">
      <div className="waves" aria-hidden="true">
        <div className="w w3">
          {capa(P1, '#8fd0f0', 0.55)}
          {capa(P1, '#8fd0f0', 0.55)}
        </div>
        <div className="w w2">
          {capa(P2, '#2f61d6')}
          {capa(P2, '#2f61d6')}
        </div>
        <div className="w w1">
          {capa(P3, '#0b2c5e')}
          {capa(P3, '#0b2c5e')}
        </div>
      </div>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h5>Contacto</h5>
            <h2>Vení al 12</h2>
            <div className="cinfo">
              <div>
                <span className="ci">
                  <Icono nombre="pin" />
                </span>
                <span>
                  <b>Misiones 26, Ciudad de Buenos Aires</b>Zona Once · Plaza Miserere
                </span>
              </div>
              <div>
                <span className="ci">
                  <Icono nombre="clock" />
                </span>
                <span>
                  <b>Atención administrativa</b>
                  {DATOS_CONTACTO.horario}
                </span>
              </div>
              <div>
                <span className="ci">
                  <Icono nombre="mail" />
                </span>
                <span>
                  <b>Correo institucional</b>
                  {DATOS_CONTACTO.correo ? (
                    <a href={`mailto:${DATOS_CONTACTO.correo}`}>{DATOS_CONTACTO.correo}</a>
                  ) : (
                    <Pendiente>Próximamente</Pendiente>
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
                <i style={{ background: '#f7c200', color: '#111' }}>H</i>Plaza Once (Línea H)
              </div>
            </div>
          </div>
          <div className="mapcol">
            <h5>Ubicación</h5>
            <div className="map">
              <img
                src="/img/diseno/mapa-once.svg"
                alt="Esquema de ubicación: Misiones 26, zona Once, cerca de Plaza Miserere"
                loading="lazy"
              />
            </div>
            <a
              className="lnk"
              style={{ '--c': '#8fd0f0', marginTop: 14 } as React.CSSProperties}
              href="https://www.google.com/maps/search/?api=1&query=Misiones+26,+Ciudad+de+Buenos+Aires"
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
            {NAV_FOOTER_PLATAFORMAS.map((item) =>
              item.href ? (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.etiqueta}
                </a>
              ) : (
                <span key={item.id}>{item.etiqueta} · próximamente</span>
              ),
            )}
          </nav>
        </div>
        <div className="fform">
          <h3>¿Tenés dudas? Escribinos</h3>
          <p>
            Para consultas de tutorías, escribí a la tutora desde la sección{' '}
            <Link
              className="lnk"
              style={{ '--c': '#8fd0f0' } as React.CSSProperties}
              to="/tutorias"
            >
              Tutorías
            </Link>
            .
          </p>
          <FormularioConsulta titulo="Consulta desde el pie" oscuro sinTitulo />
        </div>
        <div className="fbot">
          <div className="logos">
            <span>
              <img src="/img/diseno/caba_blanco.png" alt="Gobierno de la Ciudad de Buenos Aires" />
            </span>
            <span>
              <img src="/img/diseno/ifts12_blanco.png" alt="IFTS N.º 12" />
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
            © 2026 IFTS N.º 12 · Ministerio de Educación · Gobierno de la Ciudad de Buenos Aires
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
