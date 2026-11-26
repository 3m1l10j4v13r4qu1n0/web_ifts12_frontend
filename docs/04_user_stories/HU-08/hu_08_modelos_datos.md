# HU-08: Modelos de datos — Contenidos institucionales

Fecha: 2026-11-20 · Estado: borrador

## Resumen

Tipos de dominio que usan las páginas. Los esquemas Zod (capa `types/api`) validan la forma
del backend; los mappers (capa `api/mappers`) la convierten a estos tipos. Las páginas solo
conocen el dominio.

## 1. Tipos de dominio

```ts
// FaqItem ya existe. Cambia el origen (API) y se agrega `orden`.
type FaqCategoria = 'ingresantes' | 'estudiantes' | 'docentes' | 'institucional' | 'contacto';
interface FaqItem { id: string; categoria: FaqCategoria; pregunta: string; respuesta: string; orden: number }

type GrupoPersona =
  | 'autoridades' | 'consejo_directivo'                                   // → Autoridades
  | 'equipo_pedagogico' | 'jtp' | 'atp' | 'bedelia' | 'administrativo';   // → Plantel
interface Persona { id: string; nombre: string; cargo: string; detalle?: string; grupo: GrupoPersona; orden: number }

type SeccionDocumento = 'carreras' | 'ingresantes' | 'estudiantes' | 'tutorias' | 'docentes' | 'institucional';
type TipoDocumento = 'plan' | 'resolucion' | 'calendario' | 'normativa' | 'instructivo'
  | 'formulario' | 'material' | 'enlace' | 'otro';
interface DocumentoInstitucional {
  id: string; titulo: string; tipo: TipoDocumento; seccion: SeccionDocumento;
  carreraId?: number; descripcion?: string;
  enlace?: string;          // url_externa ?? url ?? archivo.url; undefined si no hay
  formato?: string;         // «PDF» a partir de tipo_mime
  tamanoBytes?: number; orden: number;
}

type TipoEvento = 'cursada' | 'inscripcion' | 'mesa_examen' | 'receso' | 'feriado' | 'institucional' | 'otro';
interface EventoCalendario {
  id: string; titulo: string; descripcion?: string; tipo: TipoEvento;
  desde: string; hasta?: string;   // ISO aaaa-mm-dd
  destacado: boolean;              // destacado ?? false, o tipo === 'mesa_examen'
  ciclo?: string;
}

interface DocenteDeCarrera { id: string; carreraId: number; nombre: string; materias: string[]; orden: number }

// Plan de estudios: por año y cuatrimestre, o por área.
type PlanDeEstudio =
  | { organizacion: 'anios'; anios: { anio: number; cuatrimestres: { cuatrimestre: number | null; materias: MateriaDelPlan[] }[] }[] }
  | { organizacion: 'areas'; areas: { area: string; materias: MateriaDelPlan[] }[] };
interface MateriaDelPlan { id: string; nombre: string; practicaProfesionalizante: boolean }
```

## 2. Reglas de mapeo

| Regla | Detalle |
|---|---|
| Registros inactivos | `activo === false` → se descartan. |
| Valores desconocidos | `categoria`, `grupo`, `tipo` o `seccion` fuera de la lista → se descarta el registro y se avisa por consola solo en desarrollo (CA-08-02). |
| Orden | Por `orden` ascendente; empate por `id`. |
| Textos vacíos | `null` o cadena vacía → `undefined`. |
| `fuente` | No se muestra en pantalla: queda en el DTO para trazabilidad. |
| Materias del docente | `materias` se separa por « · » y se recortan espacios. |
| Práctica profesionalizante | El nombre empieza con «PP» seguido de números romanos o «:» (por ejemplo «PPII: Relevamiento de Requerimientos de Usuario»): se marca `practicaProfesionalizante`, se muestra sin el prefijo y con «(PP)», como el artefacto (`/^PP(\s\|[IVX]\|:)/i`, `.pp-et`). |
| Plan por área | Si todas las materias tienen `anio: null` y `area` con texto → `organizacion: 'areas'`. Si no → `'anios'`. |
| Resoluciones | `tipo === 'resolucion'`, `seccion === 'carreras'` y `resolucionesValidadas() === false` → `enlace: undefined` (CA-08-15, ticket 0000081). |

## 3. Constantes con contenido validado (no vienen de la API)

| Constante | Archivo | Contenido | Fuente |
|---|---|---|---|
| `LINEAS_COLECTIVO` | `constants/transporte.ts` | 2, 5, 7, 8, 19, 31, 32, 41, 56, 57, 61, 62, 64, 68, 71, 75, 84, 86, 88, 90, 95, 98, 101, 103, 104, 105, 115, 118, 129, 132, 146, 151, 164, 168, 188, 194 | Devolución de Edith §11 |
| `ESTACIONES_SUBTE` | `constants/transporte.ts` | Línea A: Alberti y Plaza Miserere · Línea H: Plaza Once | Devolución de Edith §11 (sin subte B, ART-10) |
| `APTO_MEDICO` | `constants/docentes.ts` | Pasos: turno por MiBA con cuenta @bue, 96 h de anticipación, requisitos del día del examen, 60 días desde la toma de posesión, contacto `turno.aptodoc@bue.edu.ar`. PDF y URL de MiBA: pendientes. | Devolución de Edith §9 |
| `CONTENIDOS_DOCENTES` | `constants/docentes.ts` | Cronograma presencialidad/virtualidad, DDJJ, licencias médicas, oferta de cargos (sin enlace hasta recibirlo) | Devolución de Edith §9 |
| `SECCIONES_INSTITUTO` | `constants/navegacion.ts` | Nosotros, Autoridades, Plantel administrativo, Régimen de Estudios y Enseñanza, Régimen de Convivencia (reemplaza la lista del fix F2) | Devolución de Edith §3 |

## Referencias

IFTS N.º 12. (2026, 13 de noviembre). *Devolución de Edith*, §3, §9 y §11.
`docs/01_global/devolucion_edith_2026_11_13.md`.
