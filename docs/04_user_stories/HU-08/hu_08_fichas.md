# HU-08: Fichas de implementación — Contenidos institucionales desde la API

Fecha: 2026-11-20 · Estado: en curso (A1–A3, B1–B3 y B7 implementadas; B4–B6 y B8 en pausa)

## Resumen

Fichas para OpenCode. Parte A (A1–A3): capa de datos, sin pantallas. Parte B (B1–B8): cada
página con contenido y estructura del artefacto en un solo paso. Valen la regla
`.opencode/rules/capa-decorativa.md` (§10 para la parte visual), los CA de `README.md`, los
endpoints de `hu_08_api.md` y los tipos de `hu_08_modelos_datos.md`.

**Prompt para OpenCode (una línea por ficha):**

> Implementá la ficha `<ID>` de `docs/04_user_stories/HU-08/hu_08_fichas.md`. Leé antes el
> README, `hu_08_api.md` y `hu_08_modelos_datos.md` de la HU-08 y respetá
> `.opencode/rules/capa-decorativa.md`. Mostrame el plan y los archivos antes de escribir código.

## Orden de trabajo (HU-07 y HU-08 juntas)

```
0. Integrar el bundle: docs/hu-08-contenidos-api (incluye herramientas) + fix F2 (incluye F1)
1. HU-07 F3  encabezado de página           ← la parte B lo necesita
2. HU-08 A1 → A2 → A3  (capa de datos)      ┐ en paralelo, ramas distintas:
   HU-07 F4, F5, F6, F7, F9 y F10 (plan)    ┘ no tocan los mismos archivos
3. HU-08 B1 … B8  (una página por rama)
4. HU-07 F13  cierre con las 14 rutas
```

Ramas: `feature/hu08-<id>-<tema>` desde `feature/hu-07-capa-decorativa` actualizada, merge
`--no-ff` local, sin push sin aprobación (regla §9 y §10).

## Tablero

| ID | Ficha | Depende de | Estado | Rama |
|---|---|---|---|---|
| A1 | Esquemas Zod y tipos de API | bundle | implementada (20/11/2026) | `feature/hu08-a1-esquemas-zod` |
| A2 | Servicios con paginación y filtro defensivo | A1 | implementada (20/11/2026) | `feature/hu08-a2-servicios` |
| A3 | Mappers, tipos de dominio, hooks y banderas | A2 | implementada (20/11/2026) | `feature/hu08-a3-mappers-hooks` |
| B1 | FAQ (página, Inicio, Ingresantes, Alumnos) | A3, F3 | implementada (20/11/2026) | `feature/hu08-b1-faq` |
| B2 | Instituto en cinco apartados | A3, F3 | implementada (20/11/2026) | `feature/hu08-b2-instituto` |
| B3 | Alumnos: calendario y preguntas | A3, F3, B1 | implementada (24/11/2026) | `feature/hu08-b3-alumnos` |
| B4 | Ingresantes | A3, F3, B1 | en pausa (pedidos del 25/11 a confirmar en la reunión) | — |
| B5 | Docentes y Apto Médico | A3, F3 | en pausa (pedidos del 25/11 a confirmar en la reunión) | — |
| B6 | Ficha de carrera: cuerpo docente y documentos | A3, F9, F10 | en pausa (pedidos del 25/11 a confirmar en la reunión) | — |
| B7 | Pie completo y Contacto: transporte y mapa | F3 | implementada (25/11/2026) | `feature/hu08-b7-pie-contacto` |
| B8 | Tutoría: material de apoyo | A3, F3 | en pausa (pedidos del 25/11 a confirmar en la reunión) | — |

> **Pausa 25/11/2026:** B4, B5, B6 y B8 quedan **en pausa**, no canceladas, por pedidos del
> 25/11 a confirmar en la reunión. Detalle en
> `docs/01_global/devolucion_edith_2026_11_25.md`.

---

## Parte A · Datos

### A1 · Esquemas Zod y tipos de API

- **Objetivo:** validar la forma de los cinco recursos y corregir dos esquemas existentes.
- **Archivos:** `src/types/api/faq.schema.ts`, `persona.schema.ts`, `documento.schema.ts`,
  `calendario.schema.ts`, `cuerpo-docente.schema.ts` (nuevos); `novedad.schema.ts` y
  `contenido.schema.ts` (ajustes); tests en `src/__tests__/`.
- **Referencia:** `hu_08_api.md` (forma de cada registro) y `api_congelada.json` (datos reales).
- **Instrucciones:**
  1. `categoria`, `grupo`, `tipo` y `seccion` como `z.string()` en el esquema: la validación
     de valores conocidos va en el mapper (A3), para que un valor nuevo no rompa la lista.
  2. Campos de texto opcionales como `.nullable()`; `activo` y `fuente` presentes.
  3. `novedad.schema.ts`: `destacado` como `z.boolean().nullable()` (SW-03).
  4. `contenido.schema.ts`: en `zPlanPublico`, `anio` y `cuatrimestre` nulos, más `area`
     (texto nulo) y `orden`.
- **Listo cuando:** cada esquema parsea las respuestas reales de `api_congelada.json` (tests con
  esos datos), una novedad con `destacado: null` parsea, y el plan 5 parsea.
- **Fuera de alcance:** servicios y pantallas.
- **Cierre (20/11/2026):** exportados `zFaqApi`/`zPaginaFaqsApi`, `zPersonaApi`/`zPaginaPersonasApi`,
  `zDocumentoApi`/`zPaginaDocumentosApi` (más `zArchivoApi`), `zEventoCalendarioApi`/
  `zPaginaCalendarioApi` y `zDocenteDeCarreraApi`/`zPaginaCuerpoDocenteApi`. `fuente` es
  `.nullish()` en los cinco; `ciclo` acepta texto o número (A3 lo normaliza a texto);
  `categoria`, `grupo`, `tipo` y `seccion` son `z.string()` sin enum (A3 valida valores y descarta
  desconocidos y vacíos); sin `.strict()`. Datos de prueba en
  `src/__tests__/fixtures/hu08-api-congelada.json` (copia textual de `api_congelada.json`, fuente
  no versionada).

### A2 · Servicios con paginación y filtro defensivo

- **Objetivo:** una función por recurso, que recorra todas las páginas.
- **Archivos:** `src/api/services/contenido.service.ts` (o un archivo por recurso, siguiendo el
  patrón existente) y tests.
- **Instrucciones:**
  1. `listarFaqs()`, `listarPersonas()`, `listarDocumentos({ seccion, carreraId })`,
     `listarCalendario(ciclo?)`, `listarCuerpoDocente(carreraId)`, con `todasLasPaginas`.
  2. `listarDocumentos` y `listarCuerpoDocente` envían los parámetros **y** filtran la
     respuesta por `seccion` y `carrera_id` (SW-01, SW-02).
  3. Sin `try/catch`: los errores los maneja el interceptor (RN-13).
- **Listo cuando:** tests de paginación (2 páginas) y de filtro con una respuesta que mezcla
  carreras.
- **Cierre (20/11/2026):** `endpoints.contenido` registra las ocho lecturas públicas. El helper
  `todasLasPaginas` recibe el esquema de página (los `zPagina…` de A1) y `params` extra, y
  recorre las páginas con `size=100`. Funciones nuevas: `listarFaqs`, `listarPersonas`,
  `listarDocumentos({ seccion, carreraId })`, `listarCalendario(ciclo?)` y
  `listarCuerpoDocente(carreraId)`. Los filtros de documentos y cuerpo docente se envían y se
  vuelven a aplicar sobre la respuesta (SW-01/SW-02); `calendario` envía `ciclo` sin filtro
  defensivo (declarado en el swagger). Sin `try/catch`. 10 tests nuevos en
  `hu08-servicios.test.ts`: paginación de 2 páginas, rutas, filtros mixtos, propagación del
  error normalizado y rechazo de un `id` mal tipado en el borde.

### A3 · Mappers, tipos de dominio, hooks y banderas

- **Objetivo:** que las páginas reciban tipos de dominio y no sepan de la API.
- **Archivos:** `src/api/mappers/contenido.mapper.ts`, `src/types/domain/sitio.types.ts`,
  `src/hooks/useFaqs.ts`, `usePersonas.ts`, `useDocumentos.ts`, `useCalendario.ts`,
  `useCuerpoDocente.ts`, `usePlanDeEstudio.ts` (si no existe), `src/constants/contrato.ts`,
  `.env.example`.
- **Instrucciones:**
  1. Tipos y reglas de mapeo de `hu_08_modelos_datos.md` (§1 y §2), incluidos descarte de
     inactivos y desconocidos, orden, PP y plan por año o área.
  2. Banderas: `faqsHabilitadas()`, `personasHabilitadas()`, `documentosHabilitados()`,
     `calendarioHabilitado()`, `cuerpoDocenteHabilitado()` y `resolucionesValidadas()`, con
     `VITE_*` y el mismo default que las existentes (encendidas en desarrollo y test, apagadas
     en producción; `resolucionesValidadas` apagada siempre por defecto). Documentarlas en
     `.env.example`.
  3. Hooks con TanStack Query (`staleTime` 5 min, `enabled` según la bandera), con la misma
     forma de estado que `useCarreras` (`datos`, `cargando`, `error`, `recargar`).
  4. `useFaqs` devuelve las FAQ locales (`mockFaqs`) cuando la bandera está apagada.
- **Listo cuando:** tests de mappers con los datos reales, de hooks con bandera apagada y
  encendida, y `lint`, `build` y `test` en verde. Ninguna página cambia todavía.
- **Cierre (20/11/2026):** implementada en `feature/hu08-a3-mappers-hooks` (commit `8cc3996`,
  merge local `da8afd8`). `src/api/mappers/contenido.mapper.ts` centraliza el descarte de
  inactivos, valores desconocidos y textos vacíos (aviso solo con `import.meta.env.DEV`), el
  orden con desempate por `id` numérico —también en calendario, ordenado por `fecha_desde`—, la
  precedencia de enlaces con resoluciones sin validar, el `ciclo` normalizado a texto, la
  marca de PP (`… (PP)` sin el prefijo) y el plan por año/cuatrimestre o por área. Tipos de
  dominio nuevos (`Persona`, `DocumentoInstitucional`, `EventoCalendario`, `DocenteDeCarrera`,
  `MateriaDelPlan` y `PlanDeEstudio`); `FaqItem` gana `orden` y `Carrera` gana `idApi` (pk
  numérica: el `id` sigue siendo el slug, las rutas no cambian y lo usa B6). Las FAQ locales y
  las de Contacto reciben `orden` por posición y `FaqAcordeon` reconoce la etiqueta `contacto`,
  sin cambiar textos esperados en tests. Seis banderas en `contrato.ts`, documentadas en
  `.env.example`: las cinco de módulos con el default de siempre y `resolucionesValidadas()`
  apagada en todos los entornos. Los hooks usan `EstadoContenido<T>` y `staleTime` de 5 min:
  `useFaqs` (con respaldo local cuando la bandera está apagada), `usePersonas`,
  `useDocumentos`, `useCalendario`, `useCuerpoDocente` y `usePlanDeEstudio`, que envuelve a
  `usePlanPublico` para compartir su clave (`['plan-publico', id]`) y su caché;
  `usePlanPublico` se retira en F10/B6. En `useDocumentos` la clave lleva `seccion` y
  `carreraId`, y `enabled = bandera && (seccion !== 'carreras' || carreraId !== undefined)`:
  Instituto pide sin `carreraId`, la ficha espera a tenerlo y `useCuerpoDocente` siempre lo
  exige. 26 tests nuevos: mappers con datos reales y resoluciones encendida/apagada, banderas,
  los tres casos de `useDocumentos` y el hook de plan. Suite en **454 tests en 76 archivos**;
  lint y build verdes. Ninguna página consume todavía estos hooks.

---

## Parte B · Páginas

Para todas: estructura según el JSX indicado (`documentacion/referencia_visual_v2/jsx/`), CSS
dentro de `@layer components`, encabezado con el componente de F3, mensajes de proceso donde
falte el dato, tests actualizados y comparación con `scripts/paridad/` a 1440 y 375 px.

### B1 · FAQ

- **JSX:** `09_faq.js` (`dS` acordeón, `bS` página) y la sección FAQ de `07_inicio.js` (`ES`).
- **Datos:** `useFaqs()`; Inicio muestra 4 destacadas (2 de Ingresantes y 2 de Alumnos, como el
  artefacto); Ingresantes y Alumnos muestran su categoría.
- **CA:** 08-08, 08-09, 08-16. Reemplaza la FAQ de Inicio de HU-07 F7 y la parte FAQ de F12.
- **Ojo:** las respuestas con dato pendiente (14, 16–20 y 6, 8 de los datos al 16/11) tienen que
  avisar qué falta (ART-11). Si el texto de la API no lo dice, el aviso se agrega en el
  componente según una lista de ids pendientes en `constants/`, con la fuente.
- **Cierre (20/11/2026):** implementada en `feature/hu08-b1-faq` (commit `e44db0d`, merge
  local `379a561`). `FaqAcordeon` reproduce el marcado del artefacto (`faq-lista` >
  `faq-item` > `h3 > button` y `section.faq-respuesta`, oculta con `hidden`) con los nombres en
  español de la regla §4; cada línea no vacía de la respuesta es un párrafo. Las URLs solo se
  convierten en enlace si están cargadas en `ENLACES` (RN-10), así que las FAQ 1 y 5 siguen como
  texto hasta que el instituto valide Moodle y SIU. `FaqPage` abre en «Todas» (decisión P1),
  filtra por perfil y busca en pregunta y respuesta, y solo ofrece los perfiles con datos.
  Inicio toma 2 FAQ de Ingresantes y 2 de Alumnos por `orden`; Ingresantes y Alumnos filtran su
  categoría. Los ocho textos pendientes ya traen el aviso en la API: no hizo falta una lista de
  ids. Tests: 24 específicos de FAQ, 3 de datos reales en las cuatro páginas y ajustes en los
  mocks de `contenido.service`; `lint`, `build` y `test` en verde (469 tests en 80 archivos),
  paridad a 1440 y 375 px sin desborde y con H1 de 48/32 px.
- **Ajuste de paridad de B1 (24/11/2026, rama `fix/hu08-b1-faq-ajustes`):** las migas pasan a
  «Inicio › Preguntas frecuentes», como en el resto de las páginas; en «Todas» las preguntas se
  agrupan por bloque completo (Alumnos primero, Ingresantes después) y dentro de cada bloque
  por `orden`; las pestañas quedan en «Todas · Alumnos · Ingresantes». Solo cambian `FaqPage` y
  `faq-page.test.tsx`: el mapper y las demás vistas (Inicio, Ingresantes y Alumnos) conservan
  su orden. Verificado con 480 tests, lint y build en verde y paridad de la ruta 11 repetida a
  1440/375 px (H1 48/32 px, desborde 0).
  **La diferencia de orden contra el artefacto es intencional** (aprobación del usuario,
  24/11/2026): la API entrega las FAQ ordenadas por categoría y el artefacto solo respeta el
  orden de llegada de los registros, sin agruparlos. Por eso «Todas» muestra los bloques
  completos en lugar de intercalar los ids 18–20 de Alumnos después de Ingresantes.
- **Corrección del build de paridad (24/11/2026):** el comando de `scripts/paridad/README.md`
  enciende ahora las cinco banderas de HU-08 (`VITE_FAQS_HABILITADAS`,
  `VITE_PERSONAS_HABILITADAS`, `VITE_DOCUMENTOS_HABILITADOS`, `VITE_CALENDARIO_HABILITADO` y
  `VITE_CUERPO_DOCENTE_HABILITADO`) y deja `VITE_RESOLUCIONES_VALIDADAS=false`; antes el build
  de producción caía al default apagado y la captura de `/faq` mostraba `mockFaqs`. El botón de
  la pregunta del acordeón pasa a `line-height: 1.35` para los renglones dobles en celular
  (verificado: 22,275 px a 375 y 25,65 px a 1440). Repetida la paridad de las rutas 11 y 07 a
  1440/375 px con los datos de la API congelada: H1 48/32 px y desborde 0 en las cuatro
  capturas. Revisadas además las capturas de B2 (20/11) y B3 (24/11): ambas sí muestran datos de
  la API (autoridades del artefacto y 16 FAQ reales), no mocks.
- **Cierre (24/11/2026):** aprobación visual del usuario sobre los tres ajustes, incluida la
  diferencia de orden con el artefacto (intencional, ver nota más arriba). Merge local `--no-ff`
  `e9d45cd` de `fix/hu08-b1-faq-ajustes` a `feature/hu-07-capa-decorativa`, sin push; lint, build
  y 480 tests en verde después del merge. HU-08 sigue abierta con B4–B8 pendientes.

### B2 · Instituto en cinco apartados

- **JSX:** `14_instituto.js` (`jS`, `AS`); `01_piezas_compartidas.js` (`pv` menú secundario,
  `hv` bloque, `mv` lateral, `gv` tarjeta, `_v` descarga).
- **Datos:** `usePersonas()` agrupado (Autoridades: `autoridades`, `consejo_directivo`; Plantel:
  el resto), `useDocumentos({ seccion: 'institucional' })`.
- **Constantes:** `SECCIONES_INSTITUTO` pasa a los cinco apartados de Edith (actualiza el
  desplegable del header del fix F2 y sus tests).
- **Mensajes de proceso:** Nosotros, Régimen de Estudios y Enseñanza; Enlaces de interés con
  «enlace oficial a confirmar».
- **CA:** 08-10, 08-15, 08-16. Reemplaza la parte Instituto de HU-07 F11.
- **Cierre (20/11/2026):** implementada en `feature/hu08-b2-instituto` (commit `9e27258`).
  `InstitucionalPage` reemplaza los cinco bloques viejos por seis: los cinco apartados de Edith
  más «Enlaces de interés», con el marcado del artefacto (`instituto-subnav`, `instituto-bloque`,
  `instituto-lateral`, `instituto-card`, `instituto-grupo`, `instituto-descarga`). `SubnavSecciones`
  resalta la sección visible con `IntersectionObserver` y sigue navegando sin él (jsdom y
  navegadores viejos); el `top` acompaña la altura real del header (70/82/68 px).
  Autoridades = `autoridades` + `consejo_directivo` y Plantel = el resto de `/personas`, con las
  etiquetas y colores de `OS`/`kS` en `constants/instituto.ts` (el cargo solo en Asesoría
  pedagógica, según `AS`). `/documentos?seccion=institucional` separa Estudios (sin PDF:
  mensaje de proceso) de Convivencia (los dos documentos reales); por CA-08-15
  `resolucionesValidadas()` solo quita el enlace a las resoluciones de `carreras`, así que las
  institucionales conservan el suyo. Nosotros y Enlaces siguen con mensajes de proceso, sin URLs
  inventadas. `SECCIONES_INSTITUTO` pasa a los cinco apartados y actualiza el desplegable del
  fix F2. Tests nuevos de estructura, datos reales de punta a punta y subnav con/sin observer;
  `lint`, `build` y `test` en verde (**478 tests en 82 archivos**), paridad a 1440 y 375 px sin
  desborde y con H1 de 48/32 px. Capturas en `documentacion/referencia_visual_v2/paridad/` a la
  espera del visto bueno visual antes del merge local.
  **Ajustes posteriores a la revisión visual (20/11/2026, commit `906e8ac`):** las tarjetas de
  Nosotros y Enlaces pasan el color al ícono sobre `color-mix(in srgb, <color> 12%, #fff)` con
  resplandor radial en la esquina (antes fondo sólido e ícono blanco); el punto de cada grupo
  del Plantel toma su color de `OS`; «preguntas frecuentes» usa `lnk-v2` (negrita) y va a `/faq`;
  `DescargaDocumento` muestra «formato · KB» desde `tamanoBytes` y su botón circular gira -45°
  en hover; y `.phero-v2` reserva 150 px abajo en < 48 rem para que las líneas no se corten con
  el subnav. Paridad repetida a 1440 y 375 px sin desborde y con H1 de 48/32 px.

### B3 · Alumnos

- **JSX:** `12_alumnos.js` (`_S`, `.cal`).
- **Datos:** `useCalendario()` (mesas resaltadas), `useFaqs()` categoría `estudiantes`,
  `useDocumentos({ seccion: 'estudiantes' })` para «Otros trámites».
- **CA:** 08-09, 08-11, 08-16. Reemplaza la parte Alumnos de F11.
- **Cierre (24/11/2026):** implementada en `feature/hu08-b3-alumnos` (commits `9db130d`,
  `2ae26e4`, `fd178ad`) con merge local `66fdc86` (`--no-ff`) en
  `feature/hu-07-capa-decorativa`, sin push. `EstudiantesPage` toma el marcado de
  `12_alumnos.js`: subnav de cuatro anclas, `ul.cal` con `.row.key` para mesas y estado vacío
  del artefacto. El calendario viene de `useCalendario()`, las FAQ de `useFaqs()` categoría
  `estudiantes` y los documentos de `useDocumentos({ seccion: 'estudiantes' })`; las mesas
  integradas no tienen sección ni tabla propia. «Otros trámites» y las plataformas muestran
  mensajes de proceso, sin enlaces de Moodle/SIU hasta validar `ENLACES` (RN-10).
  `TarjetaInstitucional` acepta `href`/`accion` opcionales y `.faq-item-titulo button` pasa a
  Source Sans 3 negrita con interletrado normal en Alumnos, `/faq` e Inicio (estilo calculado
  verificado a 1440 px: 19 px). Nuevo test de recorrido real API → esquema → mapper → hook → UI
  con el fixture congelado y un evento del swagger señalado como ejemplo; se retiraron dos
  expectativas de HU-07 D5 que fijaban la tabla vieja. Lint, build y 479 tests en verde después
  del merge; paridad de las rutas 07 y 11 a 1440/375 px sin desborde y H1 de 48/32 px, revisada
  y aprobada por el usuario. `/calendario` sigue congelado vacío: no hay fechas oficiales para
  mostrar.

### B4 · Ingresantes

- **JSX:** `13_ingresantes.js` (`DS`).
- **Datos:** `useFaqs()` categoría `ingresantes`, `useDocumentos({ seccion: 'ingresantes' })`.
  Enlace de preinscripción solo con `ENLACES.inscripcion` (RN-10, ART-02).
- **CA:** 08-08, 08-09, 08-16. Reemplaza la parte Ingresantes de F11.

### B5 · Docentes y Apto Médico

- **JSX:** `11_docentes.js` (`pS`, `.apto`).
- **Datos:** `APTO_MEDICO` y `CONTENIDOS_DOCENTES` (`constants/docentes.ts`, fuente §9),
  `useDocumentos({ seccion: 'docentes' })`.
- **Buscador:** sumar la sección de Apto Médico al índice (`/docentes#apto-medico`).
- **CA:** 08-12, 08-16. Reemplaza la parte Docentes de F12.

### B6 · Ficha de carrera: cuerpo docente y documentos

- **JSX:** `08_carreras_y_ficha.js` (`Qx` cuerpo docente, `_v` descargas en `nS`).
- **Datos:** `useCuerpoDocente(carreraId)`, `useDocumentos({ seccion: 'carreras', carreraId })`.
- **Requisito:** el `id` numérico de la carrera tiene que llegar al dominio (hoy el `id` de
  dominio es el slug): agregar `idApi` a `Carrera` en el mapper, sin romper las rutas.
- **CA:** 08-13, 08-15, 08-16. Completa HU-07 F10.

### B7 · Pie completo y Contacto: transporte y mapa

- **JSX:** `05_pie.js` (`tb`, `.cinfo`, `.lines`, `.subte`), `03_mapa_del_barrio.js` (`uy`),
  `10_contacto.js` (`fS`).
- **Datos:** `LINEAS_COLECTIVO` y `ESTACIONES_SUBTE` (`constants/transporte.ts`, fuente §11);
  dirección y horario de `navegacion.ts`. Correo institucional: «a confirmar» (§11).
- **Mapa:** portar el SVG del barrio; el texto alternativo describe la ubicación (como el
  `aria-label` del artefacto) y hay enlace «Abrir en Google Maps». Sin subte B.
- **CA:** 08-14, 08-16. Reemplaza a HU-07 F8 y a la parte Contacto de F12.
- **Estado:** implementada y cerrada el 25/11/2026 en `feature/hu08-b7-pie-contacto`, con merge
  local `--no-ff` a `feature/hu-07-capa-decorativa` y sin push.
- **Implementación:** `Footer.tsx` arma el pie completo (contacto, 36 colectivos, subte A y H,
  mapa, columnas, isologotipos y formulario oscuro); `ContactoPage.tsx` trae el encabezado F3,
  el formulario y las tres cajas; `MapaBarrio.tsx` porta el SVG con «Esquema orientativo»
  alineado a la derecha (`text-anchor: end`, `x=412` en un viewBox de 420); `transporte.ts`
  concentra el listado validado. Los isologotipos son los PNG blancos de `public/img/diseno/`,
  sin filtros, a 46 px, con 28 px de separación y opacidad 0,95. Las ondas son el primer hijo
  del `<footer>` y están dentro del fondo marino, antes del `.wrap`.
- **Diferencias intencionales respecto del artefacto (aprobadas en la revisión visual):**
  - La dirección incluye el código postal: «Misiones 26, C1083 ABB, CABA» (V3 §10).
  - El subte H se nombra «Plaza Once», como validó Edith (§11); no se agrega el subte B.
  - Campus Virtual Moodle y SIU se muestran como «· enlace a confirmar» mientras no haya URL
    oficial en `ENLACES`: no se inventan enlaces (RN-10).
  - La esfera verde del encabezado queda fija a Tutoría (decisión 6 de D0.1), sin rotación.
- **Verificación:** tres revisiones visuales de las rutas 01 y 12 a 1440 y 375 px, con capturas
  y logos en `b7-pie-contacto-paridad-20261125.tar.gz`. Lint, build y 486 tests en verde.

### B8 · Tutoría: material de apoyo

- **JSX:** `16_tutoria.js` (`zS`, `.mailbox`).
- **Datos:** `useDocumentos({ seccion: 'tutorias' })`; vacío → el estado vacío actual que deriva
  a la comunidad del campus. El canal de correo sigue en `constants/tutorias.ts`.
- **CA:** 08-16. Reemplaza la parte Tutoría de F12.

## Referencias

IFTS N.º 12. (2026, 20 de noviembre). *Plan de paridad con el artefacto*.
`docs/04_user_stories/HU-07/hu_07_plan_paridad.md`.
