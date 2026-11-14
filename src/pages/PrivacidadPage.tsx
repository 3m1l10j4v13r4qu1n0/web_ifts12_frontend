import { Link } from 'react-router-dom';
import { EncabezadoDiseno, Nota } from '../components/diseno/Kit';

/**
 * Ruta preparada para la política de privacidad del formulario de contacto. El texto legal
 * lo define el instituto: no se redacta acá. Mientras tanto se informa qué datos se guardan.
 */
function PrivacidadPage() {
  return (
    <main>
      <EncabezadoDiseno
        migas={[{ etiqueta: 'Política de privacidad' }]}
        eyebrow="Privacidad"
        titulo="Política de privacidad"
        color="#0b2c5e"
      />
      <section className="bloque" style={{ border: 0 }} aria-label="Estado del texto">
        <div className="wrap prose" style={{ maxWidth: 820 }}>
          <Nota>
            El texto de la política de privacidad está pendiente de aprobación por el instituto.
          </Nota>
          <p style={{ marginTop: 18 }}>
            Mientras tanto: el formulario de contacto guarda el nombre, el correo y el mensaje que
            escribís para que el instituto pueda responder tu consulta. No se envía un correo
            automático.
          </p>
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
