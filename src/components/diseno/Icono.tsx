// Íconos del diseño aprobado (trazos SVG del artefacto 1u1GBH5ZWPkSu9xuC9zLWX).
// Son decorativos: se marcan aria-hidden y nunca reemplazan un texto.
import iconos from './iconos.json';

/** Trazos en JSON: así el guard de anotaciones no confunde los comandos SVG con códigos. */
export const TRAZOS: Record<string, string> = iconos;

export type NombreIcono = keyof typeof TRAZOS;

interface IconoProps {
  nombre: string;
  tamano?: number;
  grosor?: number;
  className?: string;
}

function Icono({ nombre, tamano = 22, grosor = 1.9, className }: IconoProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={className}
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={grosor}
      strokeLinecap="round"
      strokeLinejoin="round"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: trazos SVG estáticos del propio código
      dangerouslySetInnerHTML={{ __html: TRAZOS[nombre] ?? '' }}
    />
  );
}

export default Icono;
