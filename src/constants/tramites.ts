import type { FaqItem } from '../types/domain/sitio.types';

/**
 * Trámites de Alumnos (reunión del 25/11/2026): constancias de examen y de alumno regular,
 * pases y equivalencias salen de las preguntas frecuentes y se agrupan acá, junto con becas,
 * boleto estudiantil y trámite de título.
 *
 * Los textos son los que ya validó el instituto (revisión de Edith del 08 y el 13/11). Lo que
 * falta se marca como pendiente. Cuando Backend sume la categoría «trámites», esta lista pasa
 * a cargarse desde el panel.
 */
export const TRAMITES: FaqItem[] = [
  {
    id: 'tramite-constancia-examen',
    categoria: 'estudiantes',
    pregunta: 'Constancia de examen',
    respuesta:
      'La constancia de examen se entrega en un plazo de hasta 7 días hábiles. El archivo descargable y el canal para pedirla se publican cuando el instituto los confirme.',
  },
  {
    id: 'tramite-constancia-regular',
    categoria: 'estudiantes',
    pregunta: 'Constancia de alumno regular',
    respuesta:
      'Podés solicitar tu constancia de alumno regular a través del SIU-Guaraní.\nUna vez realizada la solicitud, comunicate con la Bedelía de tu carrera por correo electrónico o acercate al instituto para informar que necesitás la impresión y firma del documento.',
  },
  {
    id: 'tramite-pases',
    categoria: 'estudiantes',
    pregunta: 'Pases',
    respuesta:
      'El pase a otro IFTS se tramita con un formulario. El formulario y el correo al que se envía se publican cuando el instituto los confirme.',
  },
  {
    id: 'tramite-equivalencias',
    categoria: 'estudiantes',
    pregunta: 'Equivalencias',
    respuesta:
      'Debés contar con el programa de la materia aprobada y la constancia de materias aprobadas de la institución de origen. Para iniciar el trámite, escribí a equivalencias.ifts12@gmail.com.',
  },
  {
    id: 'tramite-becas',
    categoria: 'estudiantes',
    pregunta: 'Becas',
    respuesta: 'Tipos, requisitos y procedimiento: información a confirmar por el instituto.',
  },
  {
    id: 'tramite-boleto',
    categoria: 'estudiantes',
    pregunta: 'Boleto estudiantil',
    respuesta: 'Cómo tramitarlo para colectivos y subte: información a confirmar por el instituto.',
  },
  {
    id: 'tramite-titulo',
    categoria: 'estudiantes',
    pregunta: 'Trámite de título',
    respuesta: 'Procedimiento de solicitud del título: información a confirmar por el instituto.',
  },
];

/**
 * Preguntas que dejan de mostrarse como «preguntas frecuentes»: las de trámites (ahora en
 * Trámites) y la de Tutoría con datos personales (el correo institucional va en Alumnos).
 */
export function esPreguntaRetirada(pregunta: string): boolean {
  return /constancia|equivalencia|\bpase\b|comunicarme con el sector de tutor/i.test(pregunta);
}
