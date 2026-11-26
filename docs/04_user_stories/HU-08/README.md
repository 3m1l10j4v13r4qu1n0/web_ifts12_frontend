# HU-08: Historia de Usuario — Contenidos institucionales desde la API

> Superada por el paquete del 25/11 (HU-09). Se conserva como referencia.

Fecha: 2026-11-20 · Estado: en curso (Parte A y B1–B3, B7 implementadas)

## Historia

**Como** visitante del sitio (futuro ingresante, alumno, docente o público general),
**quiero** encontrar las preguntas frecuentes, las autoridades y el plantel, la normativa, el
calendario académico, el cuerpo docente de cada carrera y los trámites docentes tal como los
carga el instituto,
**para** tener información oficial y actualizada sin que el sitio dependa de textos fijos en
el código.

## Tarjeta

Hoy el repo consume carreras, planes, materias, slider y novedades. El backend ya expone otros
cinco recursos públicos que el sitio no usa (`/faqs`, `/personas`, `/documentos`,
`/calendario` y `/cuerpo-docente`; swagger del 16/11/2026), y la devolución de Edith definió
contenido y estructura que el repo tampoco tiene: Instituto en cinco apartados, Alumnos con el
calendario primero, el instructivo de Apto Médico y el mapa con colectivos y subte. El artefacto
v2 ya muestra todo eso; esta HU lo lleva al repo **con las reglas del repo**: datos de la API,
contenido solo con fuente y mensaje de proceso donde falte.

La HU tiene dos partes, cada una con sus fichas en `hu_08_fichas.md`:

- **Parte A · Capa de datos.** Esquemas Zod, servicios, mappers, hooks y banderas de los cinco
  recursos, más dos correcciones de esquemas existentes. No toca pantallas.
- **Parte B · Páginas.** Cada página que usa esos datos se arma **una sola vez**, con el
  contenido y con la estructura visual del artefacto (`documentacion/referencia_visual_v2/jsx/`).
  Reemplaza a las fichas F7, F8, F11, F12 y a la parte de cuerpo docente de F10 del plan de
  paridad de la HU-07.

- **Progreso (25/11/2026):** Parte A (A1–A3) y partes B1 (FAQ), B2 (Instituto), B3 (Alumnos) y
  B7 (pie y Contacto) implementadas; B4–B6 y B8 pendientes. La HU sigue abierta y el contador de
  auditoría no se incrementa.

- **Fuente:** `docs/01_global/devolucion_edith_2026_11_13.md` (§3, §6, §8, §9 y §11);
  `docs/01_global/mapa_sitio_ifts12_v3.md`; `docs/02_technical/cruce_swagger_frontend_2026_11_18.md`;
  `docs/04_user_stories/HU-07/hu_07_plan_paridad.md` (decisión P2).
- **Endpoints:** `hu_08_api.md`. **Modelos:** `hu_08_modelos_datos.md`.
- **Depende de:** HU-07 fixes F1 y F2 integrados, y ficha F3 (encabezado de página) hecha antes
  de la parte B.

## Reemplaza

- Las FAQ locales de `src/constants/mock-data.ts` (`mockFaqs`) como fuente principal: pasan a
  ser el **respaldo** cuando la bandera de FAQ está apagada.
- La estructura vieja de Instituto (Historia, Autoridades «a validar», Bedelía por año,
  Normativa, Enlaces) por los cinco apartados de Edith (§3).
- El mapa genérico del pie (`MapaBarrio`) por el esquema del barrio de Once con colectivos y
  subte (§11).
- `zPlanPublico` exige `anio` numérico: las carreras organizadas por área (Políticas Culturales,
  Gestión Parlamentaria) tienen `anio: null` y hoy harían fallar la ficha.

## Criterios de Aceptación

### Parte A · Datos

- **CA-08-01 · Cinco servicios.** Dado que el backend expone `/faqs`, `/personas`,
  `/documentos`, `/calendario` y `/cuerpo-docente`, cuando el sitio los necesita, entonces los
  pide solo a través de `src/api/services/` y recorre todas las páginas (`page`, `size=100`).
- **CA-08-02 · Esquemas tolerantes.** Dado que `categoria`, `grupo`, `tipo` y `seccion` no tienen
  enumeración en el swagger (SW-04), cuando llega un valor desconocido, entonces la lista **no**
  falla: el registro se descarta de la sección que no lo reconoce y se avisa por consola en
  desarrollo.
- **CA-08-03 · `destacado` nulo.** Dado que el swagger permite `destacado: null` (SW-03), cuando
  una novedad o un evento llega con `null`, entonces se toma como `false` y la lista se muestra.
- **CA-08-04 · Filtro defensivo.** Dado que `seccion` y `carrera_id` no están declarados en el
  swagger (SW-01, SW-02), cuando se piden documentos o cuerpo docente filtrados, entonces el
  frontend envía los parámetros **y además** filtra la respuesta por esos campos: una ficha
  nunca muestra documentos ni docentes de otra carrera.
- **CA-08-05 · Plan por área.** Dado que algunas carreras organizan las materias por área
  (`anio` y `cuatrimestre` en `null`, `area` con texto), cuando se pide el plan, entonces el
  esquema lo acepta y el dominio distingue «por año» de «por área».
- **CA-08-06 · Banderas.** Dado que estos recursos no están confirmados en producción, cuando
  la bandera de un recurso está apagada, entonces el sitio no hace la llamada y usa el respaldo
  actual (FAQ locales) o el mensaje de proceso. Por defecto: encendidas en desarrollo y test,
  apagadas en producción, como `contrato.ts`.
- **CA-08-07 · Estados.** Dado que la API puede tardar, fallar o devolver vacío, cuando se usa
  cualquiera de los cinco recursos, entonces hay estado de carga, error con reintento y vacío
  (el mensaje de error lo da el interceptor, RN-13).

### Parte B · Páginas

- **CA-08-08 · FAQ.** Dado que las respuestas de Edith están cargadas, cuando abro FAQ, Inicio,
  Ingresantes o Alumnos, entonces las preguntas salen de `/faqs` por categoría (Alumnos =
  `estudiantes`), en el orden de `orden`; en Inicio se destacan 2 de Ingresantes y 2 de Alumnos.
  Las pestañas de perfil son solo las categorías con preguntas y se agrega «Todas» por decisión
  P1 de B1, que además muestra la etiqueta de categoría en cada pregunta.
- **CA-08-09 · Respuestas incompletas.** Dado que algunas respuestas dependen de una ruta del
  SIU, un archivo o un correo que el instituto no envió (§6 y §14.4–5), cuando se muestran,
  entonces dicen que ese dato se publica cuando el instituto lo confirme (ART-11) y no
  muestran un enlace inventado.
- **CA-08-10 · Instituto.** Dado que Edith definió cinco apartados, cuando abro Instituto,
  entonces veo Nosotros, Autoridades, Plantel administrativo, Régimen de Estudios y Enseñanza y
  Régimen de Convivencia, en ese orden, con menú secundario. Nosotros y Régimen de Estudios
  muestran mensaje de proceso hasta que llegue el texto; Autoridades y Plantel salen de
  `/personas` por `grupo`; Convivencia, de `/documentos` (`seccion=institucional`).
- **CA-08-11 · Alumnos.** Dado que Edith pidió el calendario primero, cuando abro Alumnos,
  entonces veo el calendario de `/calendario` con las mesas (`tipo = mesa_examen` o
  `destacado`) resaltadas y después las preguntas de `estudiantes`; con el calendario vacío,
  un mensaje de proceso.
- **CA-08-12 · Docentes.** Dado que Edith compartió el instructivo de Apto Médico, cuando abro
  Docentes, entonces veo su resumen en pasos (MiBA con cuenta @bue, 96 h de anticipación,
  requisitos del día del examen, 60 días desde la toma de posesión,
  `turno.aptodoc@bue.edu.ar`), con el PDF y el enlace de MiBA como pendientes, y los cuatro
  contenidos nuevos (cronograma, DDJJ, licencias, oferta de cargos) como «a confirmar» si no
  hay documento en `/documentos` (`seccion=docentes`). El buscador encuentra «apto».
- **CA-08-13 · Cuerpo docente.** Dado que cada carrera tiene su nómina, cuando abro una ficha,
  entonces el cuerpo docente sale de `/cuerpo-docente?carrera_id=<id>` con nombre y materias;
  sin registros, mensaje de proceso. No se publican correos.
- **CA-08-14 · Pie y Contacto.** Dado que Edith validó el listado de transporte, cuando veo el
  pie o Contacto, entonces aparecen los 36 colectivos y el subte A (Alberti y Plaza Miserere) y
  H (Plaza Once), y el esquema del barrio con enlace a Google Maps. **Sin subte B** (ART-10).
- **CA-08-15 · Documentos validados.** Dado que hay resoluciones de ficha de carrera sin
  validar (CA-06-06, ticket 0000081), cuando un documento es de `tipo = resolucion` y
  `seccion = carreras`, entonces se muestra su título con «PDF pendiente de validación
  institucional» hasta que la bandera de resoluciones validadas se encienda. La restricción no
  alcanza a las resoluciones de `seccion = institucional` (decisión del 20/11/2026).
- **CA-08-16 · Paridad visual.** Dado que cada página de la parte B se arma con el marcado del
  artefacto, cuando la comparo con `scripts/paridad/` a 1440 y 375 px, entonces coincide con la
  referencia, salvo los mensajes de proceso que exigen CA-08-09 a CA-08-15.
- **CA-08-17 · Sin anotaciones.** Dado el guard `anotaciones-no-renderizadas.test.ts`, cuando se
  corre la suite, entonces sigue verde.

### Pendiente (no bloquea la HU)

- ⏳ Confirmación de Backend de SW-01 a SW-04 (sin ella rige el filtro defensivo de CA-08-04).
- ⏳ Vigencia de autoridades y plantel, y unificación de nombres (ART-13): condición para encender
  la bandera de `/personas` en producción.
- ⏳ Textos de Nosotros y Régimen de Estudios; formato de los regímenes (§3).
- ⏳ Rutas del SIU, constancia de examen, formulario de pase y correos de Bedelía (§14.2, §14.4–5).
- ⏳ Validar las URLs de Moodle y SIU que ya trae `/faqs` (ids 1 y 5) antes de cargarlas en
  `ENLACES`: con B1 se muestran como texto, nunca como enlaces inventados (RN-10).
- ⏳ PDF de Apto Médico y URL oficial de MiBA (§9); los cuatro enlaces de Docentes (§14.12).
- ⏳ Calendario académico final (§14.6); nóminas de CDIA y GP (§14.8).
- ⏳ Correo de Equivalencias (§14.14): la FAQ de la API no trae una dirección validada y sigue
  con aviso de proceso.
- ⏳ Decisiones de §14.14: Becas, Boleto, Títulos y enlaces de interés.

## Specification by Example

- **Alumna de Análisis de Sistemas:** entra a Alumnos, ve el calendario (o el aviso de que se
  publica cuando el instituto lo cargue) y abajo las preguntas de Alumnos. En «¿Cómo me inscribo
  a los exámenes finales?» la respuesta dice que la ruta del SIU se publica cuando el instituto
  la confirme.
- **Futuro ingresante:** entra a FAQ y ve solo las pestañas Ingresantes y Alumnos, porque
  Docentes no tiene preguntas.
- **Docente nuevo:** entra a Docentes y sigue los pasos del Apto Médico; el PDF figura como
  pendiente. Busca «apto» en el buscador y llega a la sección.
- **Visitante en la ficha de Gestión Parlamentaria:** ve el plan organizado por áreas (no por
  años) y el aviso de que la nómina docente se publica cuando el instituto la envíe.
- **Backend sin filtro por carrera:** si `/documentos?carrera_id=1` devuelve documentos de
  todas las carreras, la ficha de Análisis de Sistemas muestra solo los de `carrera_id = 1`.

## Acceptance TDD

- Esquemas: aceptan los valores conocidos, toleran desconocidos, `destacado: null` y plan por
  área (con las respuestas reales de `documentacion/referencia_visual_v2/api_congelada.json`).
- Servicios: paginan, envían los filtros y filtran del lado del cliente.
- Hooks: no llaman con la bandera apagada; estados de carga, error y vacío.
- Páginas: estructura de cada página de la parte B, mensajes de proceso, sin enlaces inventados,
  sin subte B, resoluciones sin enlace.
- Guard de anotaciones.

## Impacto técnico

- `src/types/api/`: `faq.schema.ts`, `persona.schema.ts`, `documento.schema.ts`,
  `calendario.schema.ts`, `cuerpo-docente.schema.ts`; ajuste de `novedad.schema.ts` y
  `contenido.schema.ts` (plan por área).
- `src/api/services/contenido.service.ts` (o un servicio por recurso) y `src/api/mappers/`.
- `src/hooks/`: `useFaqs`, `usePersonas`, `useDocumentos`, `useCalendario`, `useCuerpoDocente`.
- `src/constants/contrato.ts`: una bandera por recurso y `resolucionesValidadas()`.
- `src/constants/`: `transporte.ts` (colectivos y subte) y `docentes.ts` (Apto Médico), con la
  fuente en un comentario.
- `src/types/domain/sitio.types.ts`: `Persona`, `DocumentoInstitucional`, `EventoCalendario`,
  `DocenteDeCarrera`; `PlanDeEstudio` por año o por área.
- Páginas: `FaqPage`, `HomePage` (FAQ), `IngresantesPage`, `EstudiantesPage`,
  `InstitucionalPage`, `DocentesPage`, `CarreraDetallePage`/`ContenidoAcademico`, `ContactoPage`,
  `TutoriasPage`, `Footer`, `MapaBarrio`, `FaqAcordeon`.

## Fuera de alcance

- Novedades nuevas, fotos del carrusel y textos que el instituto todavía no envió.
- Escritura desde el panel (alta, edición, baja) y subida de archivos.
- Eventos de Tutoría (decisión abierta, §7).
- Envío de correos del formulario de contacto (SW-05).

## Referencias

IFTS N.º 12. (2026, 13 de noviembre). *Devolución de Edith — pendientes del sitio TEST*.
`docs/01_global/devolucion_edith_2026_11_13.md`.

IFTS N.º 12. (2026, 18 de noviembre). *Cruce del frontend con el swagger del backend*.
`docs/02_technical/cruce_swagger_frontend_2026_11_18.md`.

IFTS N.º 12. (2026, 20 de noviembre). *Plan de paridad con el artefacto*.
`docs/04_user_stories/HU-07/hu_07_plan_paridad.md`.

Equipo de Backend. (2026, 16 de noviembre). *API institucional IFTS N.º 12* [Swagger 2.0,
commit `85a849a`].
