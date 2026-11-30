import { Link } from 'react-router-dom';
import { EncabezadoDiseno } from '../components/diseno/Kit';
import { parrafos, useConfiguracion } from '../hooks/useConfiguracion';

/**
 * Política de privacidad del formulario de contacto. El texto lo define el instituto y se
 * edita en Panel › Datos del sitio (`privacidad_texto`); mientras no esté aprobado, el texto
 * cargado lo dice expresamente. No se redacta acá.
 */
function PrivacidadPage() {
  const { dato } = useConfiguracion();
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Política de privacidad' }]}
        eyebrow="Privacidad"
        titulo="Política de privacidad"
        color="#0b2c5e"
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Texto de la política">
        <div className="wrap prose" style={{ maxWidth: 820 }}>
          {parrafos(dato('privacidad_texto')).map((parrafo) => (
            <p key={parrafo.slice(0, 40)}>{parrafo}</p>
          ))}
          <p>
            <Link className="lnk" to="/contacto">
              Volver a Contacto
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

export default PrivacidadPage;
