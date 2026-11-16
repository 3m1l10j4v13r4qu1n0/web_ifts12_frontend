import { useEffect, useState } from 'react';
import { BienvenidaLogos } from '../diseno/BienvenidaLogos';
import { CariciaLineas } from '../diseno/CariciaLineas';
import formas from '../diseno/formas.json';
import { movimientoReducido } from '../diseno/Kit';
import { useEfectosDiseno } from '../diseno/useEfectosDiseno';

/**
 * Barra de progreso de lectura y botón “Volver arriba” del diseño, más la aparición
 * suave de bloques. Al abrir el sitio, la bienvenida con los logos; al cambiar de página, unas
 * líneas finas que cruzan despacio en los dos sentidos (16/11).
 */
function ExtrasDiseno() {
  useEfectosDiseno();
  const [progreso, setProgreso] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alDesplazar = () => {
      const y = window.scrollY;
      const alto = document.documentElement.scrollHeight - window.innerHeight;
      setProgreso(alto > 0 ? y / alto : 0);
      setVisible(y > 700);
    };
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });
    return () => window.removeEventListener('scroll', alDesplazar);
  }, []);

  return (
    <>
      <BienvenidaLogos />
      <CariciaLineas />
      <div className="progress" aria-hidden="true" style={{ transform: `scaleX(${progreso})` }} />
      <button
        type="button"
        className={`totop ${visible ? 'on' : ''}`}
        aria-label="Volver arriba"
        tabIndex={visible ? 0 : -1}
        onClick={() =>
          window.scrollTo({ top: 0, behavior: movimientoReducido() ? 'auto' : 'smooth' })
        }
      >
        <svg className="anillo" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
          <circle
            cx="28"
            cy="28"
            r="27"
            fill="none"
            stroke="#4aa3d4"
            strokeWidth="2"
            strokeDasharray="170"
            strokeDashoffset={170 - 170 * progreso}
          />
        </svg>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          aria-hidden="true"
        >
          <path d={formas.flechaArriba} />
        </svg>
      </button>
    </>
  );
}

export default ExtrasDiseno;
