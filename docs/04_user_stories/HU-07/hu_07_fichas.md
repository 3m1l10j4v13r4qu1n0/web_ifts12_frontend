# HU-07: Fichas de implementación — Capa decorativa v2

Fecha: 2026-11-19 · Estado: HU-07 cerrada (D0 a D6.5), tag `v1.12.0` creado sin push

## Resumen

Cada **fase** (D1 a D6) es una rama hija de `feature/hu-07-capa-decorativa`; cada ficha es un
**commit atómico** dentro de esa rama. La integración se hace con merge local `--no-ff` a la
rama de la HU, sin PR ni push (excepción en `.opencode/rules/capa-decorativa.md` §9). Cada
ficha dice qué hacer, con qué archivos, con qué referencia del artefacto y cómo se verifica.
Las reglas comunes (nombres, breakpoints, accesibilidad, checklist de verificación) están en
`.opencode/rules/capa-decorativa.md` y no se repiten acá. Los criterios de aceptación están en
`README.md` y los escenarios en `hu_07_pruebas.md`.

**Prompt para OpenCode (una línea por ficha):**

> Implementá la ficha `<ID>` de `docs/04_user_stories/HU-07/hu_07_fichas.md` respetando
> `.opencode/rules/capa-decorativa.md`. Antes de escribir código, mostrame el plan y los
> archivos que vas a tocar.

Las fichas de D3 en adelante se detallan al cerrar la fase anterior, con lo que se aprenda en
las primeras. D2, D3, D4 y D5 quedaron detalladas y cerradas el 20/11 (ver «Fase D3», «Fase D4» y
«Fase D5»). D6 se detalló al cerrar D5 y está en ejecución: ahí se hacen las mediciones finales
y se propone el tag, cuya versión confirma el usuario antes de crearla.

## Tablero

| ID | Ficha | Fase | Depende de | Estado | Rama / merge |
|---|---|---|---|---|---|
| D0.1 | Decisiones de diseño y enmienda del contrato visual | D0 | — | hecha (19/11) | — |
| D0.2 | Referencia visual dentro del repo | D0 | — | hecha (19/11) | — |
| D0.3 | Mapa de clases del build a componentes del repo | D0 | D0.2 | hecha (19/11) | — |
| D0.4 | Línea base del sitio actual | D0 | — | hecha (19/11) | — |
| D1.1 | Paleta en el `@theme` | D1 | D0.1 | hecha (20/11) | `feature/hu07-d1-fundaciones` → `8a06d5d..ff85eae` |
| D1.2 | Tipografías | D1 | D0.1 | hecha (20/11) | `feature/hu07-d1-fundaciones` → `ad161a6` |
| D1.3 | Forma y movimiento (radios, sombras, curvas, «reducir movimiento») | D1 | D1.1 | hecha (20/11) | `feature/hu07-d1-fundaciones` → `170d657`, `d8745a9` |
| D1.4 | Color por carrera y por página | D1 | D1.1 | hecha (20/11) | `feature/hu07-d1-fundaciones` → `f188d7a` |
| D1.5 | Estilos base (títulos, cuerpo, selección, foco) | D1 | D1.1, D1.2 | hecha (20/11) | `feature/hu07-d1-fundaciones` → `fcdc8e6` |
| D2.1 | Etiqueta (`Eyebrow`) con mark y color de sección accesible | D2 | D1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `2a9fcb5` |
| D2.2 | Enlace animado (variante `enlace` de `Button`) | D2 | D2.1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `bc1559d` |
| D2.3 | Chip y badge «a confirmar» (`Badge`) | D2 | D1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `92c066c` |
| D2.4 | Botón primario con degradé accesible | D2 | D1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `d4dc26e` |
| D2.5 | Aparición al scroll (`useAparicion` + `Revelar`) | D2 | D1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `8be8dde` |
| D2.6 | Título revelado con acento en degradado | D2 | D1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `33e7c57` |
| D2.7 | Líneas decorativas en SVG | D2 | D1 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `899763d` |
| D2.8 | Esferas como enlaces fijos | D2 | D2.4, D2.7 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `1dab0f2` |
| D2.9 | Anillo con trazo discontinuo | D2 | D2.7 | hecha (20/11) | `feature/hu07-d2-piezas-decorativas` → `cb5c6a2` |
| D3.1 | Barra de progreso de lectura | D3 | D2 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `3ef6e38` |
| D3.2 | Header de vidrio y marca | D3 | D2 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `47ea39c` |
| D3.3 | Pestañas de navegación | D3 | D3.2 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `a8a2c43` |
| D3.4 | Menú desplegable (infraestructura, sin ítems nuevos) | D3 | D3.3 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `9afd4a9` |
| D3.5 | Menú móvil con revelado | D3 | D3.2, D3.3 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `e62ced0` |
| D3.6 | Buscador flotante con Ctrl+K | D3 | D2 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `c68df33` |
| D3.7 | Botón «volver arriba» | D3 | D2 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `ba83b5e` |
| D3.8 | Pie marino y acceso «Administración» | D3 | D2 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `3e2d6d8` |
| D3.9 | Mapa esquemático del pie | D3 | D3.8 | hecha (20/11) | `feature/hu07-d3-chrome-y-navegacion` → `a27e744` |
| D4.1 | Portada clara con esferas fijas (sin insignia UPCN) | D4 | D3 | hecha (20/11) | `feature/hu07-d4-inicio` → `859e22f` |
| D4.2 | Carrusel marino e indicadores activos | D4 | D4.1 | hecha (20/11) | `feature/hu07-d4-inicio` → `beed4d7` |
| D4.3 | Accesos destacados y rápidos | D4 | D3 | hecha (20/11) | `feature/hu07-d4-inicio` → `1632fbe` |
| D4.4 | Tarjetas de carrera y novedades | D4 | D3 | hecha (20/11) | `feature/hu07-d4-inicio` → `60575f8` |
| D4.5 | Franja del campus | D4 | D3 | hecha (20/11) | `feature/hu07-d4-inicio` → `a0d2680` |
| D4.6 | Telón de entrada | D4 | D4.1 | hecha (20/11) | `feature/hu07-d4-inicio` → `caa9c0b` |
| D4.7 | Cierre y verificación de la fase D4 | D4 | D4.1–D4.6 | hecha (20/11) | documentación y merge local |
| D5.1 | Encabezado de página, migas y color por ruta | D5 | D3 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `d51c5c1` |
| D5.2 | Instituto y Alumnos | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `87a1280` |
| D5.3 | Ficha de carrera y calendario | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `63ce19b` |
| D5.4 | FAQ y acordeón | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `843d664` |
| D5.5 | Tutoría y Docentes | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `eae87b5` |
| D5.6 | Contacto | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `34f2dde` |
| D5.7 | Novedades y nota completa | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `6962123` |
| D5.8 | Tablas, estados y formularios compartidos | D5 | D2 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `a673849` |
| D5.9 | 404 y búsqueda | D5 | D5.1 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `7033681` |
| D5.10 | Cierre y verificación de la fase D5 | D5 | D5.1–D5.9 | hecha (20/11) | `feature/hu07-d5-paginas-internas` → `b0998df`, `86983b2` + documentación de cierre |
| D6.1 | Detalle de la ficha de cierre | D6 | D4, D5 | hecha (20/11) | `feature/hu07-d6-cierre` → documentación |
| D6.2 | Mediciones a 1440, 1024, 768 y 375 px | D6 | D6.1 | hecha (20/11) | `feature/hu07-d6-cierre` → `mediciones_d6.tsv` |
| D6.3 | Paridad visual y regresiones finales | D6 | D6.2 | hecha (20/11) | `feature/hu07-d6-cierre` → `bf286ea` + verificaciones |
| D6.4 | Rendimiento y cierre documental | D6 | D6.2, D6.3 | hecha (20/11) | documentación, snapshot y bitácora |
| D6.5 | Tag de la HU (versión confirmada por el usuario) | D6 | D6.4 | hecha (20/11) | `v1.12.0` (anotado, sin push) |

---

## Fase D0 · Decisiones y preparación

### D0.1 · Decisiones de diseño y enmienda del contrato visual

- **Objetivo:** dejar por escrito qué decide la HU-07, para que la auditoría no lo lea como
  desvío y para que las fichas siguientes no tengan que decidir sobre la marcha.
- **Tipo:** solo documentación (Capa 1). No hay código.
- **Archivos:** `docs/01_global/figma_v2_contrato_visual.md` (nueva sección al final) y esta
  ficha (completar la columna «Decisión»).
- **Quién decide:** el usuario. OpenCode redacta; no elige.

**Decisiones** (tomadas por el usuario el 19/11/2026; la recomendación era una propuesta, no
una decisión):

| # | Tema | Opciones | Recomendación | Decisión |
|---|---|---|---|---|
| 1 | Tipografías (ART-08) | Tres familias del artefacto / Source Sans 3 sola | Tres familias: es el diseño aprobado | **Tres familias** (confirma lo que ya dice el README): Plus Jakarta Sans en títulos, Source Sans 3 en texto y JetBrains Mono en etiquetas. |
| 2 | Paleta | Marino, azul y celestes del artefacto / acento único actual | Paleta del artefacto, con los límites de contraste de D1.1 | **Paleta del artefacto**, con los límites de contraste de CA-07-03 y los valores del Anexo B.1. |
| 3 | Color por carrera y por página | Sí (como el artefacto) / un solo color | Sí, con los valores del Anexo B | **Sí**, con los valores del Anexo B.3. |
| 4 | Telón: frecuencia | En cada visita a Inicio / una vez por sesión | Una vez por sesión: quien vuelve a Inicio no espera de nuevo | **Una vez por sesión** (decisión del usuario, 19/11/2026). Siempre solo en Inicio y ≤ 2,5 s (CA-07-06). |
| 5 | Ondas que quedan en el artefacto | El borde inferior del telón y la onda al pie de cada tarjeta de carrera son curvas | Cambiar ambas por líneas rectas o quitarlas (Edith pidió líneas) | **Quitar** (decisión del usuario, 19/11/2026): ni curva al pie del telón ni onda al pie de las tarjetas; se reemplazan por líneas rectas (CA-07-09). **Aclaración del usuario (20/11/2026):** el alcance es *solo* esos dos lugares. Las líneas finas onduladas del encabezado y del pie son el diseño aprobado del artefacto y se mantienen (`LineasDecorativas`, JSX `nv` en `documentacion/referencia_visual_v2/jsx/01b_lineas_y_destacados.js`), sin convertirlas en trazos rectos. |
| 6 | Esferas de la portada | Son **enlaces** que rotan entre destacados (turno de una carrera, modalidad, Tutoría, última novedad) / esferas solo decorativas | Enlaces **sin rotación automática** (cada esfera fija a un destino), porque la rotación sin botón de pausa choca con WCAG 2.2.2 y suma enlaces nuevos (excepción a CA-07-01) | **Enlaces con prioridad sobre la decoración** (decisión del usuario, 19/11/2026): cada esfera apunta a un destino fijo, sin rotación automática. |
| 7 | Insignia UPCN flotante en la portada | Mantener / quitar | Mantener, sin texto agregado (el logo ya está en el pie) | **Quitar** (decisión condicionada del usuario, 19/11/2026): se cumple «si choca con CA-07-01», porque hoy UPCN solo está en el pie (`src/components/layout/Footer.tsx:77`) y la insignia en la Home sería contenido nuevo (ART-10). El logo del pie se mantiene. |
| 8 | Buscador | Ventana flotante con Ctrl+K (artefacto) / desplegable actual | Ventana flotante que reusa la lógica de `BuscadorGlobal` y el enlace a `/buscar` | **Reutilizar la lógica actual** (decisión del usuario, 19/11/2026): ventana flotante con Ctrl+K sobre `BuscadorGlobal`, no la del build. |
| 9 | Fuentes | Google Fonts (artefacto) / archivos propios en `public/fonts` | Archivos propios: no depende de un tercero, no expone datos de visitantes y anda aunque Google esté bloqueado | **Archivos propios en `public/fonts`** (decisión del usuario, 19/11/2026), sin dependencias npm de ejecución (CA-07-10). |
| 10 | Botón «Administración» en el pie del artefacto | — | No se trae: rige I12 (panel solo por URL), ART-16 | **Traerlo igual** (decisión del usuario, 19/11/2026): enmiende la decisión 22/10 (I12) de panel solo por URL. Se implementa en D3 (pie) y queda registrado como excepción a CA-07-01. |

**Decisiones registradas el 19/11/2026 por el usuario.** Las filas 1 a 3 confirman lo que el
README ya daba por decidido; las demás son decisiones nuevas. La fila 10 enmiende la decisión
22/10 (I12) y por eso ART-16 deja de estar abierto cuando se implemente el pie.

**Enmienda aplicada:** `docs/01_global/figma_v2_contrato_visual.md`, sección «Enmienda
2026-11-19 — Piel visual v2 (HU-07)», con las 10 decisiones de arriba. No se duplica acá el
texto del contrato (regla de fuente única).

- **Listo cuando:** la tabla tiene las 10 decisiones tomadas, la enmienda está en el contrato
  con fecha, y `logsayer check` y `logsayer memory index` corren en verde.
- **Fuera de alcance:** reescribir el resto del contrato o el Figma.

### D0.2 · Referencia visual dentro del repo

- **Objetivo:** que OpenCode tenga la referencia en el repo, sin depender del artefacto.
- **Tipo:** solo archivos de consulta. No hay código.
- **Archivos:** copiar a `documentacion/referencia_visual_v2/` el paquete que acompaña esta
  HU:
  - `README.md` (índice y cómo leer los CSS);
  - `css/` (18 archivos: el `@layer components` del build, dividido por tema);
  - `capturas/` (14 rutas a 1440, 1024, 768 y 375 px con «reducir movimiento», dos capturas
    de Inicio con movimiento y `mediciones.tsv`).
- **Decisión de versionado:** las capturas pesan unos 16 MB. Recomendación: versionar `css/` y
  el `README.md`, y dejar `capturas/` en el Drive (`documentacion/driveFrontend/`, que no se
  versiona) con la ruta anotada en el `README.md`.
- **Listo cuando:** el `README.md` de la referencia está en el repo y cada ficha puede citar
  `css/<archivo>` sin ambigüedad.

### D0.3 · Mapa de clases del build a componentes del repo

- **Objetivo:** saber, antes de tocar código, qué componente de `src/` recibe cada pieza del
  build, y qué ya existe.
- **Tipo:** solo documentación. No hay código.
- **Archivos:** completar el **Anexo A** de esta ficha.
- **Instrucciones:**
  1. Para cada fila del Anexo A, buscar en `src/` el componente que hoy renderiza esa parte
     de la pantalla (la columna «Componente probable» es una suposición).
  2. Corregir la columna, marcar si el componente existe y anotar la ficha D2 a D5 que lo
     toca.
  3. Revisar si `src/styles/index.css` ya tiene las utilidades de
     `css/99_ya_en_el_repo.css` (`revelar`, `tarjeta-elevable`, `ola-capa`…). `ola-capa`
     corresponde a las olas viejas: anotar si se usa en algún componente.
  4. Si aparece una clase del build sin nombre en la regla (§4), proponer el nombre.
- **Listo cuando:** el Anexo A no tiene celdas «?» y cada fila tiene ficha asignada.
- **Estado (19/11/2026):** completado. El Anexo A tiene las 31 filas con componente real
  (`ruta:línea` verificada), existencia real (`sí`/`parcial`/`no`) y ficha corregida. Se
  documentan utilidades de `99_ya_en_el_repo.css` y propuestas de nombres para clases fuera
  del Anexo A. No se tocó `src/`.

#### Utilidades ya en el repo (`documentacion/referencia_visual_v2/css/99_ya_en_el_repo.css`)

Fuente: `99_ya_en_el_repo.css:2-41` (`ola-capa`, `ola-capa-lenta`, `entrada-suave`,
`zoom-lento`, `resplandor-flotante`, `revelar`/`revelar-visible`, `tarjeta-elevable`).

| Utilidad | ¿Existe en `src/styles/index.css` u otro archivo de `src/`? | Evidencia |
|---|---|---|
| `ola-capa` | No | No aparece en `src/styles/index.css:1-105` ni en búsquedas en `src/`. |
| `ola-capa-lenta` | No | Ídem. |
| `entrada-suave` | No | Ídem. |
| `zoom-lento` | No | Ídem. |
| `resplandor-flotante` | No | Ídem. |
| `revelar` / `revelar-visible` | No | Ídem (sin coincidencias de `revelar`). |
| `tarjeta-elevable` | No | Ídem (sin coincidencias de `tarjeta-elevable`). |

- **`ola-capa` en componentes:** no se usa en ningún componente de `src/` (búsquedas de
  `ola-capa`, `ola-capa-lenta` y `wave` sin usos de esa utilidad). Coincidencias de `ola`/`svg`
  encontradas son no relacionadas (`src/utils/mensajeDeConsulta.ts:14`,
  `src/pages/IngresantesPage.tsx:17`, `src/styles/index.css:12`,
  `src/components/ui/ModalBaja.tsx:16`, `src/components/ui/ModuloNoDisponible.tsx:23`).
  Coherente con D0.1 (quitar ondas): ninguna utilidad del 99 está portada ni usada.

#### Propuestas de nombres para clases del build no mapeadas en el Anexo A

No se agregan filas al Anexo A (solo propuestas). Clases detectadas en
`documentacion/referencia_visual_v2/css/`:

| Clase del build (archivo) | ¿Equivalente hoy en `src/`? | Nombre en español propuesto | Ficha sugerida | Nota |
|---|---|---|---|---|
| `.skip` (`03_primitivas.css:254,265`) | No encontrado | `EnlaceSaltarContenido` | D3 | Accesibilidad; si no existe, no se agrega en D1.5 (cambio de estructura). |
| `.sr` (`10_estados_formularios_tablas.css:60`) | Parcial (patrón `sr-only` de Tailwind en varios archivos) | `SoloLectoresPantalla` (utilidad/clase global) | D1/D2 | Útil si se portan utilidades de accesibilidad del build. |
| `.it` (`02_header_menu_buscador.css:149,152,165,169`) | Parcial (ítems en `src/components/layout/NavMenu.tsx:18-32`) | `ItemMenuNavegacion` | D3 | Subpieza del menú; hoy cubierta por `NavMenu`. |
| `.tag` (`04_inicio.css:162,186`) | Parcial (metadatos de slide en `src/components/ui/CarruselInstitucional.tsx:206-210`) | `EtiquetaDestacado` | D4 | Etiqueta visual del hero/slide. |
| `.cat` (`04_inicio.css:609`, `06_faq.css:105`, `03_primitivas.css:281,285`) | Parcial (`Badge`/filtros/tabs existentes) | `EtiquetaCategoria` | D4/D5 | Ya resuelto con `Badge`, filtros y tabs. |
| `.ph` (`04_inicio.css:581,587,593,596,623`) | Parcial (imagen en `CardNoticia`/`CarruselInstitucional`) | `ContenedorImagenNovedad` | D4/D5 | Contenedor de media integrado en componentes. |
| `.dm` (`10_estados_formularios_tablas.css:131,136,142,147`, `07_ficha_carrera_y_calendario.css:431`) | Parcial (pares dato/valor en `<dl>` de `CarreraDetallePage.tsx:160-181`) | `ParDatoValor` | D5 | Patrón de metadatos responsive. |
| `.orbx` (`08_tutoria_y_docentes.css:83`, `05_paginas_internas.css:220,230`) | No encontrado | `BloqueIconoDecorativo` | D2/D5 | Adorno/ícono decorativo, no portado. |
| `.addr` / `.subj` (`08_tutoria_y_docentes.css:43,50,58`) | Parcial (contenido en `src/pages/TutoriasPage.tsx:63-79`) | `DatoContactoTutorias` / `AsuntoCorreoTutorias` | D5 | Subpiezas del bloque `.mailbox` (fila de Tutoría). |
| `.glare` (`04_inicio.css:463,476`) | No encontrado | `BrilloTarjeta` (efecto decorativo) | D2/D4 | Efecto visual de `.cc`, no portado. |

#### Hallazgos del relevamiento

- **Ruta corregida:** `.sbtn/.so/.sbox/.sres` → componente real `src/components/layout/BuscadorGlobal.tsx:10` (no `components/ui/...`).
- **`.mega` no implementado:** `NavMenu` (`src/components/layout/NavMenu.tsx:15-36`) es plano; no hay mega-menú.
- **`[data-r]`, `.split`:** sin equivalente de revelado en `src/` (no hay `data-r`, `revelar` ni `useAparicion`; `split` solo en `src/utils/fecha.ts:11`). Marcado como `no`.
- **Rutas:** la ruta real es `/estudiantes` (`src/routes/AppRouter.tsx:28`), aunque la etiqueta de menú sea «Alumnos».
- **Piezas inline/parciales:** `.campus`, `.cal`, `.tut/.mailbox/.copy`, `.subnav/.bloque/.bh`, `.cd-hero/.facts/.toc/.plan/.yr/.mat/.dl` existen como contenido/secciones repartidas, no como componentes dedicados con esas clases.
- **`.apto`:** sin sección/bloque “Apto Médico” en `src/pages/DocentesPage.tsx` ni en `src/`.

### D0.4 · Línea base del sitio actual

- **Objetivo:** tener el «antes» para verificar CA-07-01 (sin cambios de contenido) y
  CA-07-10 (peso del bundle).
- **Tipo:** medición. No hay código del sitio; puede haber un script en `scripts/`.
- **Instrucciones:**
  1. Desde la rama base, `npm run build` y anotar el peso de `dist/assets/*.js` y `*.css`.
  2. Con `npm run dev`, capturar el texto visible (`innerText` de `header`, `main` y
     `footer`) de las rutas de `hu_07_pruebas.md` §3 y guardarlo como
     `documentacion/referencia_visual_v2/linea_base/<ruta>.txt`.
  3. Capturar las mismas rutas a 1440 y 375 px (el «antes» visual).
  4. Si se escribe un script (Playwright o Firefox headless, como en la auditoría del 18/11),
     dejarlo en `scripts/` para reutilizarlo en cada PR.
- **Listo cuando:** existen los `.txt` de todas las rutas, las capturas y la tabla de pesos
  en esta ficha.
- **Estado (19/11/2026):** completado. Captura realizada sobre la rama
  `feature/hu-07-capa-decorativa` (base `fix/integracion-test-20261031`, sin cambios en `src/`)
  con `npm run dev` y automatización vía `firefox-devtools` (navegación, `innerText` de
  `header`/`main`/`footer` y capturas de viewport). No se creó script adicional en `scripts/`.

#### Tabla de pesos del build (`npm run build`, 19/11/2026)

| Archivo (`dist/`) | Tamaño | Gzip | Nota |
|---|---:|---:|---|
| `index.html` | 1,07 kB | 0,58 kB | — |
| `assets/index-BvfqfUPy.css` | 39,82 kB | 8,00 kB | — |
| `assets/index-Cxxr-Gx3.js` | 543,76 kB | 158,47 kB | Aviso de chunk > 500 kB (preexistente). |

Build: Vite v8.3.5, 2194 módulos, `✓ built in 582ms`.

#### Artefactos de línea base

- **Texto visible (14 rutas, `hu_07_pruebas.md` §3):** `documentacion/referencia_visual_v2/linea_base/`
  → `inicio.txt`, `institucional.txt`, `carreras.txt`, `carrera-analisis-de-sistemas.txt`,
  `carrera-gestion-parlamentaria.txt`, `ingresantes.txt`, `estudiantes.txt`, `tutorias.txt`,
  `docentes.txt`, `noticias.txt`, `faq.txt`, `contacto.txt`, `buscar-carreras.txt`, `404.txt`.
  Formato: secciones `=== HEADER ===`, `=== MAIN ===`, `=== FOOTER ===` (captura a 1440 px).
- **Capturas «antes» (14 rutas × 1440 y 375 px, 28 PNG):**
  `documentacion/driveFrontend/referencia_visual_v2/linea_base/<ruta>-1440.png` y
  `<ruta>-375.png` (ruta en Drive, no versionada). Páginas con consumo de API sin backend muestran
  sus estados de carga reales al momento de la captura (p.ej. carreras/novedades/fichas), lo que
  forma parte del «antes».

---

## Fase D1 · Fundaciones

> Al terminar D1, el sitio cambia de colores y de tipografías **sin cambiar ninguna
> estructura**. Cada ficha de D1 es chica: si un PR toca más de `index.html`,
> `src/styles/index.css`, `src/constants/` y `src/hooks/`, se está adelantando a D2.

### D1.1 · Paleta en el `@theme`

- **Objetivo:** cargar la paleta del artefacto como tokens de Tailwind y reapuntar los
  tokens semánticos existentes para que los componentes actuales tomen la piel nueva sin
  tocarlos.
- **Archivos:** `src/styles/index.css` (`@theme`).
- **Referencia:** `css/00_base_y_tipografia.css` líneas 2–28 (variables `:root`) y
  `css/00a_theme_actual_del_repo_compilado.css` (tokens actuales que se reapuntan).
- **Instrucciones:**
  1. Agregar los tokens nuevos del **Anexo B.1** con los nombres en español que figuran ahí.
  2. Reapuntar los tokens existentes según el **Anexo B.2**. No borrar ningún token: puede
     haber componentes que lo usen.
  3. Agregar `--color-borde-control: #7f8ca2` para bordes de campos de formulario. El
     `--color-linea` del artefacto (`#d9e5ef`) da 1,28:1 y no sirve como borde de un campo
     (WCAG 1.4.11 pide 3:1). Se usa solo en tarjetas y separadores.
  4. No usar `celeste`, `celeste-claro`, `verde-ifts` ni `aguamarina` como color de texto
     normal sobre fondo claro (ver Anexo B.1).
  5. Los colores `seccion-*` (rojo, verde, ámbar, cian, naranja) **no se tocan** en esta
     ficha. D1.4 define los colores por sección nuevos; los viejos se retiran en D6 si nada
     los usa.
- **Restricciones:** sin cambiar clases en componentes; solo valores de tokens.
- **Listo cuando:**
  - `lint`, `build` y `test` en verde;
  - texto de las rutas igual a la línea base (CA-07-01);
  - a 1440 px, el sitio ya muestra textos en tinta `#0d1b33`, fondos hielo y acentos azules
    (captura antes/después en el PR);
  - ningún texto normal nuevo queda debajo de 4,5:1 (CA-07-03).
- **Fuera de alcance:** fuentes, sombras, radios, colores por sección.
- **Estado (20/11/2026):** completado en `ff85eae`. Se cargan los 19 tokens del Anexo B.1, se
  reapuntan los 8 del Anexo B.2 y se conservan los acentos por sección hasta D1.4/D6. Sin
  cambios en componentes.

### D1.2 · Tipografías

- **Objetivo:** Plus Jakarta Sans para títulos, Source Sans 3 para texto y JetBrains Mono para
  etiquetas, servidas según la decisión 9 de D0.1.
- **Archivos:** `index.html`, `public/fonts/` (si se sirven desde el sitio) y
  `src/styles/index.css`.
- **Referencia:** `index.html` del artefacto (pesos: Plus Jakarta Sans 500–800, Source Sans 3
  400–700 más itálica 400, JetBrains Mono 400 y 500) y `css/00_base_y_tipografia.css`
  líneas 23–25 (`--display`, `--body`, `--mono`).
- **Instrucciones:**
  1. Si se sirven desde el sitio: archivos `woff2` de los subconjuntos `latin` y
     `latin-ext` (cubren tildes y ñ), con `@font-face`, `font-display: swap` y
     `<link rel="preload">` de los dos archivos `latin` variables usados en todo el sitio
     (Source Sans 3 400–700 y Plus Jakarta Sans 500–800). Licencia
     SIL OFL en `public/fonts/LICENSE.txt`.
  2. Si se usa Google Fonts: copiar el `<link>` y los `preconnect` del artefacto.
  3. Tokens: `--font-sans` (Source Sans 3, ya existe), `--font-display` (Plus Jakarta Sans,
     nuevo) y `--font-mono` (JetBrains Mono, reemplaza el valor por defecto). Todos con
     respaldo de fuentes del sistema.
  4. **No** aplicar todavía la fuente de títulos a `h1`–`h4`: eso es D1.5.
- **Listo cuando:** en DevTools las tres familias figuran como cargadas; con la red bloqueada
  el texto se ve con la fuente del sistema (escenario 3); `build` informa el peso de las
  fuentes.
- **Fuera de alcance:** tamaños de títulos (los fija D1.5 con el tope de 48/32).
- **Estado (20/11/2026):** completado en `ad161a6` (formato en `c23f1ad`). Ocho `.woff2`
  variables (tres familias + itálica, `latin` y `latin-ext`), `LICENSE.txt` con las tres
  licencias SIL OFL 1.1, ocho `@font-face`, tres tokens de familia y dos `preload`. Se saca el
  `<link>` a Google Fonts: ya no hay terceros en la carga de fuentes.

### D1.3 · Forma y movimiento

- **Objetivo:** radios, sombras, curvas de animación y un único mecanismo de «reducir
  movimiento» para todo el sitio.
- **Archivos:** `src/styles/index.css` y `src/hooks/useMovimientoReducido.ts` (nuevo) con su
  test.
- **Referencia:** `css/00_base_y_tipografia.css` (`--r`, `--ease`, `--ease2`, `--shadow`,
  keyframes `float` y `fadeup`), `css/11_ajustes_responsive_y_movimiento.css` líneas 2–17 y
  `css/99_ya_en_el_repo.css`.
- **Instrucciones:**
  1. Tokens nuevos: `--radius-tarjeta: 20px`, `--radius-tarjeta-grande: 26px`,
     `--radius-pildora: 999px`, `--shadow-profunda: 0 18px 50px -22px #0b2c5e59`,
     `--ease-telon: cubic-bezier(.65, 0, .35, 1)`. **Corrección (20/11):** `--ease-suave` no
     existía en `src/`; se crea con el valor de `--ease` del artefacto.
  2. Keyframes: el `flotar` y el `entrada-suave` del repo equivalen a `float` y `fadeup` del
     artefacto. **Corrección (20/11):** D0.3 verificó que ninguno de los dos existe en `src/`
     (`99_ya_en_el_repo.css` es referencia, no código del repo), así que se crean en
     `index.css`; no hay duplicados.
  3. Regla global de «reducir movimiento» como la del artefacto (líneas 2–17 del archivo 11):
     duración mínima de transiciones y animaciones, una sola iteración, y `revelar` visible.
     Verificar que no pisa las reglas que ya tiene el repo.
  4. Hook `useMovimientoReducido()`: devuelve `true` si
     `matchMedia('(prefers-reduced-motion: reduce)')` coincide y se actualiza si el usuario
     cambia la preferencia. Seguro para tests (sin `window.matchMedia` devuelve `false`).
     Todas las fichas siguientes usan este hook.
- **Listo cuando:** tests del hook (coincide, no coincide, cambia en vivo, sin `matchMedia`);
  `lint`, `build` y `test` en verde; sin cambios visibles fuera de sombras y radios donde ya
  se usaban tokens.
- **Fuera de alcance:** animaciones concretas (líneas, esferas, telón) y el hook de aparición
  al scroll (D2).
- **Estado (20/11/2026):** completado en `170d657` (hook, 5 tests verdes) y `d8745a9`
  (tokens, keyframes y regla global). `--ease-suave` no existía en `src/`: se crea con el valor
  de `--ease` del artefacto. La regla de movimiento reducido usa tres `!important`
  justificados con `biome-ignore` para ganar la cascada; `.sw` y `[data-r]` del artefacto no
  existen acá y se reemplazan por `.revelar` visible, que D2 usará.

### D1.4 · Color por carrera y por página

- **Objetivo:** tener en un solo lugar el color que el artefacto le da a cada carrera, a cada
  página y a cada categoría de FAQ, para que los componentes lo pasen como `--c`.
- **Archivos:** `src/constants/coloresSecciones.ts` (nuevo) y su test.
- **Referencia:** **Anexo B.3** (valores extraídos del bundle del artefacto).
- **Instrucciones:**
  1. Tres mapas: `COLOR_POR_CARRERA` (clave = slug, **los mismos slugs que
     `src/constants/cursadaCarreras.ts`**), `COLOR_POR_PAGINA` (clave = ruta del repo) y
     `COLOR_POR_CATEGORIA_FAQ` (clave = id interno de categoría; Alumnos sigue siendo
     `estudiantes`).
  2. Funciones `colorDeCarrera(slug)` y `colorDePagina(ruta)` con color por defecto (Anexo
     B.3) si la clave no existe.
  3. Es dato de presentación: no va en `cursadaCarreras.ts`, que es contenido del instituto.
- **Listo cuando:** test que cubre las 5 carreras, las páginas del Anexo B.3 y el valor por
  defecto; ningún componente lo usa todavía (lo usan D2 a D5).
- **Fuera de alcance:** aplicar los colores en pantalla.
- **Estado (20/11/2026):** completado en `f188d7a`; 6 tests verdes. Los cinco slugs coinciden
  con `cursadaCarreras.ts` (lo comprueba un test). Autoridades, Documentos y Privacidad del
  artefacto no son rutas del router: no se inventan. `colorDePagina` tolera barra final y rutas
  con parámetro (`/carreras/:id`). `contacto` se guarda en el mapa de FAQ aunque hoy no es un
  `FaqCategoria` del repo.

### D1.5 · Estilos base

- **Objetivo:** aplicar la piel a los elementos HTML base: títulos, cuerpo, selección de
  texto y foco.
- **Archivos:** `src/styles/index.css` (`@layer base`).
- **Referencia:** `css/00_base_y_tipografia.css` líneas 38–86 (cuerpo, títulos, `::selection`)
  y `css/03_primitivas.css` líneas 254–271 (`.skip`, `:focus-visible`);
  `css/90_correcciones_auditoria_v2.css` (tope de H1).
- **Instrucciones:**
  1. `body`: Source Sans 3, color tinta, `-webkit-font-smoothing: antialiased`. Tamaño: el
     artefacto usa 17 px en escritorio y 16 px en celular; aplicarlo solo si no rompe el
     ritmo de los componentes actuales (si rompe, dejar 16 px y anotarlo).
  2. `h1`–`h4`: Plus Jakarta Sans, `letter-spacing: -0.03em`, color marino,
     `line-height: 1.08`. **H1 con tope de 48 px en escritorio y 32 px en celular**
     (`clamp(32px, 4vw, 48px)`, como el archivo 90), no los 78–92 px del archivo 04.
  3. `::selection`: fondo celeste y texto blanco es solo decorativo (2,81:1); aceptable porque
     es un resaltado temporal, pero anotar la decisión.
  4. **Foco:** el artefacto usa contorno celeste de 3 px, que da 2,81:1 sobre blanco y no
     llega al 3:1. Usar **azul `#2f61d6`** (5,52:1) sobre fondos claros y **celeste claro
     `#8fd0f0`** (8,1:1) sobre fondos marinos (barra superior, pie, telón), con
     `outline-offset: 3px`.
  5. Si el enlace «Saltar al contenido» ya existe en el repo, solo tomar su piel (marino,
     píldora); si no existe, **no** agregarlo en esta ficha: es un cambio de estructura y va
     con D3.
- **Listo cuando:** escenarios 2, 5 y 10 (solo H1) de `hu_07_pruebas.md` pasan a 1440 y
  375 px; texto igual a la línea base; tests en verde.
- **Fuera de alcance:** `.eyebrow`, `.h2`, `.lead` y demás clases de componente (D2).
- **Estado (20/11/2026):** completado en `fcdc8e6`. `body` queda en 16 px (no 17) para no
  romper el ritmo del texto sin clase de tamaño; decisión permitida por la ficha. La regla de
  títulos va **fuera de `@layer`** a propósito: así el tope del H1 gana sobre `text-3xl`/
  `text-4xl`/`text-5xl` sin `!important`. El foco global es azul (5,52:1) con `offset: 3px`;
  el celeste claro para fondos marinos queda preparado bajo el atributo `data-fondo-marino`
  y se aplica en D2+ cuando se porten esas superficies. No se agrega «Saltar al contenido»:
  no existe hoy y es cambio de estructura (D3).

#### Cierre de D1 (20/11/2026)

Verificaciones sobre `feature/hu07-d1-fundaciones` (base `8a06d5d`):

| Comprobación | Resultado |
|---|---|
| `npm run lint` · `npm run build` · `npm run test` | verde (39 archivos, 300 tests) |
| Guard `anotaciones-no-renderizadas.test.ts` | verde, sin texto de diseño en pantalla |
| CA-07-01 · texto visible en `/` a 1440 px | `header`/`main`/`footer` idénticos entre la rama base y D1 (comparación con `innerText`, 12/42/28 líneas) |
| CA-07-02 · estilos computados en `/` | `h1` = Plus Jakarta Sans; `body` = Source Sans 3; tinta `#0d1b33` |
| CA-07-07 · H1 a 1440 / 375 px | 48 px / 32 px; `scrollWidth − innerWidth` = 0 en ambos |
| `logsayer check` · `logsayer process check` | sin avisos |

Pesos del build (CA-07-10, mismas condiciones que D0.4):

| Archivo (`dist/`) | Antes (D0.4) | Después (D1) | Delta |
|---|---:|---:|---:|
| `index.html` | 1,07 kB (0,58 gzip) | 1,20 kB (0,62 gzip) | +0,13 kB |
| CSS | 39,82 kB (8,00 gzip) | 43,89 kB (8,91 gzip) | +4,07 kB |
| JS | 543,76 kB (158,47 gzip) | 543,76 kB (158,47 gzip) | 0 |

No se agregó ninguna dependencia de npm: el CSS crece por los `@font-face` y los tokens, el
JS no se mueve. Las fuentes `woff2` (236 kB en `public/fonts/`) se sirven por separado, con
`preload` solo de los dos archivos usados desde el inicio.

---

## Fase D2 · Piezas decorativas reutilizables

Detallada el 20/11/2026 con lo aprendido en D1. Es la capa de primitivas: crea o ajusta
componentes de `src/components/ui/` y utilidades en `src/styles/index.css`, pero **no los
aplica todavía en pantallas completas** (D3 a D5). Las nueve fichas son commits separados de
`feature/hu07-d2-piezas-decorativas`, creada desde el merge de D1 (`c79191f`).

Reglas comunes de esta fase:

- Ninguna pieza agrega texto propio: todo lo que se renderice como texto viene por `children`
  o por props y ya existe en el sitio. El único elemento nuevo permitido es un ícono o punto
  decorativo con `aria-hidden="true"` (decisiones 5, 6 y 7 de D0.1).
- El color de sección entra por la variable CSS `--c`. La prop `color?: string` es opcional y
  no rompe las APIs actuales; el helper tipado `estiloColor` vive en `src/utils/estiloColor.ts`.
- Texto de color sobre fondo claro: `color-mix(in srgb, var(--c) 62%, var(--color-marino))`
  con fallback `var(--c)` (Anexo B.1). Sobre marino se usa `--color-celeste-claro`.
- Toda animación pasa por la regla global de D1.3: las piezas no definen su propio
  `@media (prefers-reduced-motion)` salvo para ocultar elementos puramente decorativos.
- Las piezas decorativas sin texto llevan `aria-hidden="true"` y `pointer-events: none`
  (CA-07-05). Las esferas son la excepción: son enlaces, decisión 6 de D0.1.

### D2.1 · Etiqueta (`Eyebrow`)

- **Objetivo:** que la etiqueta superior use JetBrains Mono, el mark de 24 × 2 px y el color
  de sección oscurecido, sin cambiar el texto actual.
- **Archivos:** `src/components/ui/Eyebrow.tsx`, `src/utils/estiloColor.ts` (nuevo),
  `src/styles/index.css` y `src/__tests__/eyebrow-v2.test.tsx`.
- **Referencia:** `css/00_base_y_tipografia.css:87-104`, `css/03_primitivas.css:278-300`,
  Anexo B.1 (regla del 62 %).
- **Instrucciones:**
  1. `display: inline-flex`, `gap: 10px`, `font-family: var(--font-mono)`, 12 px / 500,
     `letter-spacing: 0.18em`, `text-transform: uppercase`.
  2. Mark: 24 × 2 px, `background: currentColor`, `border-radius: 2px`, `aria-hidden`.
  3. Agregar prop opcional `color?: string` que setea `--c`; si no viene, se mantiene el
     mapeo actual de `seccion` (`ColorSeccion`). Texto: `color-mix(... 62%, marino)` con
     fallback `var(--c)`; dentro de `[data-fondo-marino]`, `var(--c)` es celeste claro.
  4. No tocar los llamados existentes: `seccion` sigue funcionando igual.
- **Listo cuando:** los tests cubren `seccion` y `color`; el texto del sitio no cambia y el
  contraste del texto es ≥ 4,5:1 con los cinco colores de sección del Anexo B.3.

### D2.2 · Enlace animado

- **Objetivo:** subrayado que se dibuja al pasar el mouse y flecha que se desplaza, sobre la
  variante `enlace` que ya existe en `Button`.
- **Archivos:** `src/components/ui/Button.tsx`, `src/styles/index.css` y
  `src/__tests__/boton-v2.test.tsx`.
- **Referencia:** `css/03_primitivas.css:73-102,239-241,278-300,326-334`.
- **Instrucciones:**
  1. Variante `enlace`: `font-weight: 700`, `inline-flex`, `gap: 8px`, sin subrayado por
     defecto. El subrayado es un `::after` de 2 px con `transform: scaleX(0)` y
     `transform-origin: 100 %`; al `:hover`/`:focus-visible` pasa a `scaleX(1)` con origen `0`,
     con `transition: transform 0.45s var(--ease-suave)`.
  2. Si el enlace contiene un `svg`, se traslada 4 px al hover con la misma curva.
  3. Agregar `color?: string` opcional con el mismo tratamiento del 62 % que D2.1; el valor
     por defecto sigue siendo azul.
  4. Sobre marino, el build usa celeste claro (`03_primitivas.css:326-334`): aplicarlo bajo
     `[data-fondo-marino]`.
- **Listo cuando:** no se agregó componente nuevo, los enlaces internos/externos siguen
  funcionando y el texto no cambia.

### D2.3 · Chip y badge «a confirmar»

- **Objetivo:** chips en píldora con punto de color y un tono `pendiente` para estados
  todavía no confirmados por el instituto.
- **Archivos:** `src/components/ui/Badge.tsx`, `src/styles/index.css` y
  `src/__tests__/badge-v2.test.tsx`.
- **Referencia:** `css/03_primitivas.css:103-143`, Anexo B.1 (tokens `--color-pendiente-*`).
- **Instrucciones:**
  1. Base: `border: 1px solid var(--color-linea)`, fondo blanco, color marino, radius
     `var(--radius-pildora)`, 14 px / 600, `gap: 8px`, punto de 8 px con fondo `--c`.
  2. Tono nuevo `pendiente`: fondo `#fff6dc`, borde `1px dashed #e9b949`, texto
     `#8a5a00` (5,49:1 sobre su fondo), JetBrains Mono 11 px / 500, uppercase,
     `letter-spacing: 0.06em`, punto ámbar de 6 px con parpadeo de 1,6 s. El punto es
     decorativo: `aria-hidden`.
  3. Con movimiento reducido el punto queda fijo y opaco (la regla global congela la
     animación, pero se fuerza `opacity: 1` para que no quede a medias).
  4. `color?: string` opcional para el punto del chip; `Badge` no trae textos nuevos.
- **Listo cuando:** los tests cubren los tonos nuevo y existente, y ningún badge nuevo se
  renderiza en las páginas durante D2.

### D2.4 · Botón primario con degradé accesible

- **Objetivo:** botón píldora marino con barrido de color al hover, sin bajar el contraste.
- **Archivos:** `src/components/ui/Button.tsx`, `src/styles/index.css` y
  `src/__tests__/boton-v2.test.tsx`.
- **Referencia:** `css/03_primitivas.css:1-69,242-276` y el aviso del Anexo B.1.
- **Instrucciones:**
  1. Variante `primario`: `min-height: 54px`, radius `var(--radius-pildora)`, fondo
     `var(--color-marino)`, texto blanco, 16 px / 700, `gap: 12px`, padding `0 24px`.
  2. El `:before` del build barría de azul a celeste `#4aa3d4` (2,81:1 con texto blanco).
     **Corrección:** terminar en petróleo `#1d7aa3` (4,81:1), es decir
     `linear-gradient(100deg, var(--color-azul), var(--color-petroleo))`.
  3. Hover: el degradé pasa de `translateX(-101 %)` a 0 en 0,55 s con `--ease-suave` y
     aparece la sombra `0 16px 36px -14px #2f61d6b3`. Foco según D1.5.
  4. Prop opcional `flecha?: boolean` (por defecto `false`): círculo blanco de 30 px con
     `ArrowRight` marino, `aria-hidden`, que se traslada 4 px al hover. Se activa donde el
     diseño lo pide, en D3 a D5, para no cambiar todos los botones de golpe.
  5. `disabled`: opacidad 0,55 y `cursor: not-allowed`; el estado `cargando` sigue mostrando
     «Cargando…».
- **Listo cuando:** los tests existentes de botones siguen verdes, el degradé completo da
  ≥ 4,5:1 con texto blanco y no se agregó texto.

### D2.5 · Aparición al scroll

- **Objetivo:** un único mecanismo de revelado al entrar en viewport, reutilizable por D3 a D5.
- **Archivos:** `src/hooks/useAparicion.ts` (nuevo), `src/components/ui/Revelar.tsx` (nuevo),
  `src/styles/index.css` y `src/__tests__/aparicion-al-scroll.test.tsx`.
- **Referencia:** `css/03_primitivas.css:149-169`, `css/99_ya_en_el_repo.css:19-29`.
- **Instrucciones:**
  1. `useAparicion(ref, opciones?)` crea un `IntersectionObserver` por elemento, con
     `threshold: 0.15` y `rootMargin: '0px 0px -40px 0px'` por defecto; al intersectar marca
     visible y desconecta el observador.
  2. Si `useMovimientoReducido()` es `true` o no hay `IntersectionObserver`, devuelve
     `true` desde el inicio: el contenido nunca queda oculto.
  3. Utilidades `.revelar` (opacidad 0, `translateY(18px)`, transición 0,6 s con
     `--ease-suave`) y `.revelar.visible`; variantes `revelar-izquierda`, `revelar-derecha`
     y `revelar-escala` equivalen a `[data-r="l|r|s"]` del build. D1.3 ya fuerza opacidad 1
     con movimiento reducido.
  4. `Revelar` es un `<div>` liviano que acepta `children`, `className`, `variante` y
     `retraso` (delay en ms, convertido a `transition-delay`). No agrega texto.
- **Listo cuando:** los tests cubren visible/inicial, movimiento reducido y sin
  `IntersectionObserver`; ningún elemento de D2 queda con opacidad 0 de forma permanente.

### D2.6 · Título revelado con acento

- **Objetivo:** tamaño y acento en degradado para los títulos de sección que D4 y D5 adoptarán.
- **Archivos:** `src/components/ui/TituloRevelado.tsx` (nuevo), `src/styles/index.css` y
  `src/__tests__/titulo-revelado.test.tsx`.
- **Referencia:** `css/00_base_y_tipografia.css:105-120` y `css/03_primitivas.css:170-185`.
- **Instrucciones:**
  1. `TituloRevelado` renderiza `<h2>` con `clamp(32px, 4.4vw, 54px)`, peso 800 y tracking
     `-0.03em`, usando `var(--font-display)`.
  2. Prop opcional `acento?: ReactNode`: se envuelve en `<em>` con
     `background-image: linear-gradient(100deg, var(--color-azul), var(--color-petroleo), var(--color-aguamarina))`,
     `background-clip: text` y `color: transparent`.
  3. **Corrección:** el degradado del build termina en celeste `#4aa3d4` (2,81:1), que no
     alcanza el mínimo de 3:1 para texto grande. Se reemplaza por petróleo y aguamarina,
     ambos ≥ 4,2:1. Si el navegador no soporta `background-clip: text`, se usa un fallback
     con `@supports not` en color azul.
  4. No se porta `.sw`/`.split` (slide vertical por palabra): inserta spans y cambiaría el
     texto accesible, además de no existir en `src/`. Queda registrado como decisión de D2.
- **Listo cuando:** el test verifica el `<h2>`, el `<em>` y que el CSS no contiene
  `#4aa3d4` en el degradado del acento.

### D2.7 · Líneas decorativas en SVG

- **Objetivo:** franjas de líneas animadas para la portada, el encabezado de ficha y el pie.
- **Archivos:** `src/components/ui/LineasDecorativas.tsx` (nuevo), `src/styles/index.css` y
  `src/__tests__/lineas-decorativas.test.tsx`.
- **Referencia:** `css/12_lineas_y_esferas.css:1-46,58-98,342-351`.
- **Instrucciones:**
  1. SVG con cuatro capas: `.lf-brisa` (130 s, reversa), `.lf-medio` (68 s, reversa),
     `.lf-frente` (52 s) y `.lf-luz` (12 s, `stroke-dasharray: 26 974`), además de
     `.lf-capa` con `lf-desliza` de 96 s.
  2. Contenedor `.lineas`: `pointer-events: none`, altura 240 px, máscara degradada arriba
     y abajo; variante `tono="oscuro"` para el pie con drop-shadow celeste claro.
  3. `aria-hidden="true"` en el SVG y en las capas. Los `path` son **rectas o polilíneas**,
     no ondas: la decisión 5 de D0.1 quitó las curvas del pie del telón y de las tarjetas.
  4. Con movimiento reducido, `.lf-luz` y `.lf-capa` se ocultan y el resto queda quieto.
- **Listo cuando:** el test comprueba `aria-hidden`, las cuatro capas y que no hay curvas
  (`C`/`Q`) en los `d` del SVG.

### D2.8 · Esferas como enlaces fijos

- **Objetivo:** esferas celeste y verde con textos provistos por las páginas, cada una con un
  destino fijo y sin rotación automática.
- **Archivos:** `src/components/ui/Esferas.tsx` (nuevo), `src/styles/index.css` y
  `src/__tests__/esferas.test.tsx`.
- **Referencia:** `css/12_lineas_y_esferas.css:104-264,273-341` y decisión 6 de D0.1.
- **Instrucciones:**
  1. `Esfera` renderiza un `<a>` (interno con `Link`, externo con `rel="noopener noreferrer"`)
    con `href`, `etiqueta` (`<small>`), `descripcion` (`<em>`), `titulo` (`<b>`) y `tono`
    (`celeste`/`verde`). Todo el texto viene por props: el componente no inventa contenidos.
  2. Gradiales radiales del artefacto, `float` de 8 s / 7 s con desfase, brillo cónico
    `spin` de 9 s (`aria-hidden`), escala 1,06 al hover/foco y entrada `esfera-entra`.
  3. `Esferas` contenedor posiciona 200 px / 150 px, pasa a `flex` debajo de 1020 px y
    reduce a 168/138 px (150/126 px debajo de 380 px). Sin rotación de contenidos.
  4. Con movimiento reducido: animaciones off, brillo oculto, enlaces intactos.
- **Listo cuando:** los tests verifican los `href`, que no hay temporizadores ni rotación y
  que los textos provistos son los únicos nodos de texto. Los destinos concretos se eligen en
  D4 con datos que ya existen en la Home.

### D2.9 · Anillo con trazo discontinuo

- **Objetivo:** anillo decorativo que acompaña a las esferas en la portada.
- **Archivos:** `src/components/ui/AnilloDecorativo.tsx` (nuevo), `src/styles/index.css` y
  `src/__tests__/anillo-decorativo.test.tsx`.
- **Referencia:** `css/03_primitivas.css:224-235` y `css/12_lineas_y_esferas.css:259-264,322-324`.
- **Instrucciones:**
  1. `<div aria-hidden="true">` de 270 × 270 px, `border: 2.5px dashed #4aa3d48c`,
     `border-radius: 50%`, `pointer-events: none` y animación `spin` de 40 s lineal.
  2. Oculto debajo de 1020 px y sin animación con movimiento reducido.
  3. Se usa junto a `Esferas` en D4; D2 no lo agrega a ninguna página.
- **Listo cuando:** el test comprueba `aria-hidden`, el tamaño y que no aparece en ninguna
  ruta durante D2.

#### Cierre de D2 (20/11/2026)

Verificaciones sobre `feature/hu07-d2-piezas-decorativas` (base `c79191f`, merge de D1):

| Comprobación | Resultado |
|---|---|
| `npm run lint` · `npm run build` · `npm run test` | verde (47 archivos, 324 tests) |
| Guard `anotaciones-no-renderizadas.test.ts` | verde; los `d` de los SVG pasaron a `M 0 …` con espacio porque el guard confundía `M0` con un código de mockup (`736a998`) |
| CA-07-01 · texto visible | sin cambios: ninguna pieza se aplicó en rutas; todo el texto de las nuevas piezas viene por `children`/props |
| CA-07-04 · movimiento reducido | `Revelar`/`useAparicion` devuelven visible sin `IntersectionObserver` o con la preferencia activa; las piezas decorativas no animan |
| CA-07-05 · decoración oculta | mark, brillo de esferas, líneas y anillo llevan `aria-hidden="true"`; las esferas son enlaces con destino fijo (decisión 6) |
| Contraste del degradado | botón termina en petróleo `#1d7aa3` (4,81:1) y el acento del título en azul → petróleo → aguamarina (≥ 4,2:1); verificado en el CSS compilado, sin `#4aa3d4` |
| `logsayer check` · `logsayer process check` | sin avisos (ver detalle abajo) |

Pesos del build (CA-07-10, mismas condiciones que D0.4 y D1):

| Archivo (`dist/`) | Antes (D1) | Después (D2) | Delta |
|---|---:|---:|---:|
| `index.html` | 1,20 kB (0,62 gzip) | 1,20 kB (0,62 gzip) | 0 |
| CSS | 43,89 kB (8,91 gzip) | 52,86 kB (11,02 gzip) | +8,97 kB |
| JS | 543,76 kB (158,47 gzip) | 543,85 kB (158,57 gzip) | +0,09 kB |

Sin dependencias nuevas (CA-07-10). El CSS crece por las nueve utilidades; el JS, por los
cuatro componentes nuevos, el hook y el helper de color.

Correcciones aplicadas al cerrar la fase (commits separados de las nueve fichas):

- `736a998` separa los comandos de trazado del SVG (`M 0` en vez de `M0`) para no disparar el
  guard anti-anotaciones; el dibujo es idéntico.
- `5899a02` quita los dos tests que leían `src/styles/index.css` con `import.meta.glob('?raw')`:
  Vitest devuelve contenido vacío para CSS (comprobado también con `?inline`). El test de
  `Esferas` conserva su `import.meta.glob` sobre un `.tsx`, que sí devuelve el código. El
  degradado, el trazo del anillo y sus media queries se verifican contra `dist/assets/*.css`.
- `c84717d` registra las nueve fichas detalladas (el detalle se escribió antes de crear la rama
  y quedó pendiente de commit).

Decisiones tomadas en D2, además de las correcciones de contraste:

- No se porta `.sw`/`.split` (slide por palabra): inserta spans y cambiaría el texto accesible.
- El degradé del botón y del acento se corrige respecto del artefacto para cumplir WCAG AA.
- Las esferas tienen **`href` fijo** y no rotan; los textos los proveen las páginas en D4.
- `Revelar` es un `<div>` que no modifica la estructura de sus `children`.

---

## Fase D3 · Chrome y navegación

Detallada el 20/11/2026 sobre la base del merge de D2 (`5c14a4d`). Es la fase en la que la piel
llega a la estructura que ya existe: las nueve piezas son el header y todo lo que cuelga de él,
los controles flotantes y el pie. La rama es `feature/hu07-d3-chrome-y-navegacion`, hija de
`feature/hu-07-capa-decorativa`; una ficha por commit.

**Captura base (CA-07-01).** Antes de tocar nada se capturó el `textContent` de `header` y
`footer` con `renderConRouter` (`src/test-utils.tsx`) y mocks fijos de carreras y novedades.
El archivo quedó en `/tmp/opencode/d3-texto-base.txt` (fuera del repo):

- `header`: `Misiones 26, C1083 ABB, CABA · lunes a viernes de 9:00 a 13:00 y de 18:30 a 22:30` +
  `Campus Virtual Moodle` + `SIU · Autogestión` + `Inscripción GCBA` + `Buscar en el sitio` +
  `Abrir menú` + `Inicio Instituto Carreras Ingresantes Alumnos Tutoría FAQ`.
- `footer`: `IFTS N.º 12`, el organismo, dirección y horario, `Mapa del sitio` con sus ocho
  enlaces, `Servicios` (`Constancias`, `Calendario académico`), `Plataformas externas` con tres
  enlaces, `¿Tenés dudas? Escribinos` con los campos del formulario, el copyright y
  `Sitio en construcción: los contenidos institucionales se validan con el equipo de UX/UI.`

**Única excepción autorizada a CA-07-01:** la decisión 10 de D0.1 pide mostrar «Administración»
en el pie. Hoy ese enlace está detrás de `VITE_MOSTRAR_ACCESO_ADMIN` y por eso no aparece en la
captura. Al cerrar D3 se compara el texto descontando ese único agregado; cualquier otra
diferencia es regresión. El enlace **no** se agrega al header (`header.test.tsx:48-55` lo prohibe).

Reglas comunes de la fase:

- Los breakpoints del artefacto (1560/1240/1020/900/640/560) **no se copian**: se traducen a
  los del repo (`sm:` = 768, `md:` = 1024) según `capa-decorativa.md` §6. Los nombres del build
  (`.topbar`, `.hbar`, `.mega`, `.mmenu`, `.burger`, `.sbtn`, `.so`, `.progress`, `.totop`) se
  renombran al vocabulario del repo (§5).
- Todo lo que sea adorno (barras, anillos, líneas, pulso del pin, ondas descartadas) lleva
  `aria-hidden="true"` y `pointer-events: none`. La información y los enlaces siguen siendo los
  mismos nodos de texto y de `<a>` de hoy.
- Las áreas táctiles no bajan de 44 × 44 px. Los cambios de color sobre marino usan
  `[data-fondo-marino]` (D1.5) para que el foco sea celeste claro.
- No se portan las ondas del pie (`09:8-12`) ni los textos de calles/subte del mapa
  (`09:99-173,293-392`). No se trae el `98_obsoleto_no_portar.css`.

### D3.1 · Barra de progreso de lectura

- **Objetivo:** la franja de 3 px arriba de todo que indica el avance de lectura, sin anunciarse
  a lectores de pantalla ni ocupar foco.
- **Archivos:** `src/components/ui/BarraProgreso.tsx` (nuevo), `src/App.tsx`,
  `src/styles/index.css` y `src/__tests__/barra-progreso.test.tsx`.
- **Referencia:** `css/01_barra_de_progreso.css:2-12` ( único selector `.progress`).
- **Instrucciones:**
  1. `<div aria-hidden="true" className="barra-progreso">` con un hijo
     `.barra-progreso-relleno`; `position: fixed`, `top: 0`, `left: 0`, `height: 3px`,
     `width: 100%`, `z-index: 80`, `transform-origin: 0`, fondo
     `linear-gradient(90deg, var(--color-marino), var(--color-azul), var(--color-celeste))`.
     El celeste acá es decorativo (no va sobre texto), permitido por Anexo B.1.
  2. Suscribirse a `scroll` con `passive: true` y a `resize`; calcular
     `scrollY / (document.documentElement.scrollHeight - innerHeight)`, acotar a `[0, 1]` y
     aplicar `transform: scaleX(...)`. Reiniciar al cambiar de ruta montándola con
     `key={pathname}` en `App.tsx` (`Contenido` ya tiene el `useLocation`).
  3. Sin transición (o `transition: none`) con `prefers-reduced-motion`; la regla global de D1.3
     ya congela animaciones, así que no se agrega una regla nueva salvo que haga falta.
  4. Montarla en `App.tsx` **solo** en la rama no-admin, antes de `<Header />`. No se monta en
     `/admin*`.
- **Listo cuando:** el test verifica `aria-hidden`, que no tiene descendants con texto, que el
  relleno empieza en `scaleX(0)` y que el componente no aparece en rutas `/admin`.

### D3.2 · Header de vidrio y marca

- **Objetivo:** darle al header el fondo semitransparente con desenfoque, el estado «sólido» al
  desplazarse y la marca con círculo y sombra, sin tocar una sola palabra ni un `href`.
- **Archivos:** `src/components/layout/Header.tsx`, `src/styles/index.css` y
  `src/__tests__/header-v2.test.tsx` (nuevo).
- **Referencia:** `css/02_header_menu_buscador.css:2-45` (topbar), `:46-75` (header sticky y
  `.solid`/`.hbar`), `:76-94,103-143,344-351` (marca, logos y ajustes chicos).
- **Instrucciones:**
  1. Mantener el orden de nodos actual. Cambiar clases Tailwind por clases propias
     `topbar-v2`, `header-v2`, `header-v2-solid`, `hbar-v2`, `marca-v2`, `escudo-v2`,
     `marca-v2-nombre`, `marca-v2-detalle`. Conservar `sticky top-0 z-40` y los `alt`.
  2. Header: `backdrop-filter: blur(16px) saturate(1.5)`, fondo `#ffffffdb`, borde inferior
     transparente → `var(--color-borde-suave)` y sombra suave en el estado sólido; las alturas
     82 px → 68 px se traducen a `min-height` para no achicar el área táctil de 44 px.
  3. Estado sólido por `scrollY > 24` con un `useEffect` (limpieza del listener incluida) que
     alterna la clase `header-v2-solid`. Con movimiento reducido, sin transición de altura.
  4. Marca: círculo blanco de 52 → 44 px bajo `sm:`, `box-shadow` de dos capas, giro de −10° y
     escala 1,05 al hover/foco; decoración con `aria-hidden`. Ocultar el separador y el logo UPCN
     del header en pantallas chicas **solo si hoy ya no se renderizan** (hoy el header no tiene
     UPCN: no agregarlo).
  5. `data-fondo-marino` en la topbar para el foco celeste.
  6. **Fuera de alcance:** el enlace «Saltar al contenido» (`.skip`) no se agrega: sería texto
     nuevo y CA-07-01 lo prohíbe; se revisará en D6 si QA lo pide.
- **Listo cuando:** el texto capturado de `header` es byte a byte igual al de la base y los tests
  existentes de `header.test.tsx` siguen verdes.

### D3.3 · Pestañas de navegación

- **Objetivo:** convertir las 7 pestañas del Mapa V3 en píldoras con estado activo, sin cambiar
  etiquetas, rutas ni el orden.
- **Archivos:** `src/components/layout/NavMenu.tsx`, `src/styles/index.css` y
  `src/__tests__/nav-menu-v2.test.tsx` (nuevo).
- **Referencia:** `css/02_header_menu_buscador.css:144-180,328-343`.
- **Instrucciones:**
  1. Clases `nav-v2`, `nav-v2-item`, `nav-v2-activo`; píldora de 999 px, padding 10 × 14 px,
     15,5 px / 600, fondo transparente → `var(--color-hielo)` en hover y marino + blanco en
     activo. El `aria-current="page"` de `NavLink` queda intacto.
  2. Punto o chevron decorativo (`aria-hidden`) solo en ítems que declaren subítems; nunca en
     los siete actuales, que son planos (Mapa V3).
  3. Bajo `sm:` el menú se oculta (hoy ya pasa con `md:hidden` en el header) y lo reemplaza el
     menú móvil de D3.5. Usar la equivalencia de la regla §6: el corte del artefacto en 1240 px
     pasa al `md:` del repo (1024 px).
  4. No se crea `EnlaceSaltarContenido` ni se cambia `MENU_PRINCIPAL`.
- **Listo cuando:** los tests comprueban el estado activo, la ausencia de chevrons en las 7
  pestañas y que `navegacion-v3.test.tsx` sigue verde.

### D3.4 · Menú desplegable (infraestructura, sin ítems nuevos)

- **Objetivo:** tener el componente del mega-menú listo para cuando UX/UI defina subítems, sin
  inventar hoy ningún enlace.
- **Archivos:** `src/components/ui/MenuDesplegable.tsx` (nuevo), `src/components/layout/NavMenu.tsx`,
  `src/styles/index.css` y `src/__tests__/menu-desplegable.test.tsx` (nuevo).
- **Referencia:** `css/02_header_menu_buscador.css:181-238`.
- **Instrucciones:**
  1. `MenuDesplegable({ items }: { items: readonly ItemNavegacion[] })` renderiza una lista
     absoluta bajo el ítem padre: fondo blanco, radius 20 px, borde suave, sombra, `min-width:
     380px`, `padding: 10px`, y el puente invisible de 14 px para mantener el hover (`:before`).
  2. Se muestra con `:hover`/`:focus-within` del padre (no solo `:hover`, para teclado). Sin
     JavaScript de apertura: los enlaces interiores siguen siendo `<NavLink>`/`<a>` reales.
  3. Agregar a `ItemNavegacion` un campo opcional `subitems?: readonly ItemNavegacion[]`. Ningún
     ítem de `MENU_PRINCIPAL` lo usa: el componente queda montado pero vacío en el sitio.
  4. Los textos de prueba vienen todos por props; el componente no trae copy del artefacto.
- **Listo cuando:** el test usa datos de prueba para verificar el `focus-within`, los `href` y el
  `aria-hidden` del adorno; el texto visible de `/` no cambia ni aparece ningún subítem nuevo.

### D3.5 · Menú móvil con revelado

- **Objetivo:** el revelado circular del panel móvil, conservando el focus trap y el cierre con
  `Escape` que ya funcionan.
- **Archivos:** `src/components/layout/MobileMenu.tsx`, `src/components/layout/Header.tsx` (solo
  la clase del botón), `src/styles/index.css` y `src/__tests__/menu-movil-v2.test.tsx` (nuevo).
- **Referencia:** `css/02_header_menu_buscador.css:239-335` (burger), `:361-420,560-563` (panel
  y enlaces); decisión 6 de D0.1 para las barras del ícono (sin giro extra).
- **Instrucciones:**
  1. Botón `boton-menu-v2`: 46 × 46 px, círculo, borde suave, fondo blanco, tres barras de
     18 × 2 px marino. El estado abierto cruza las barras; la etiqueta «Abrir menú» sigue en
     `sr-only` y el `aria-expanded` intacto.
  2. Panel `mmenu-v2`: animación `mmenu-revelar` de 0,7 s con `--ease-suave`, de
     `circle(0% at calc(100% - 46px) 80px)` a `circle(150% …)`. Se usa `@keyframes` y no una
     transición con `body.menu` porque el panel se monta ya abierto desde el portal (no hay
     frame inicial con el círculo en 0). Mantener el portal a `document.body`, el
     `role="dialog"` y el focus trap actuales.
  3. Enlaces de 28 → 40 px con `clamp(28px, 8vw, 40px)` y peso 800, sin cambiar textos ni
     orden. El menú móvil sigue teniendo solo buscador + 7 pestañas: no se le agregan los
     accesos externos (sería texto nuevo en esa vista).
  4. Con `prefers-reduced-motion`: `clip-path: none` explícito (no depender solo de la regla
     global) y sin desplazamiento de los enlaces, para que nada quede invisible.
- **Listo cuando:** los tests cubren apertura, `Escape`, focus trap y que con movimiento reducido
  el panel no usa `clip-path` que lo oculte; el texto del menú es el mismo de la base.

### D3.6 · Buscador flotante con Ctrl+K

- **Objetivo:** la ventana flotante con el atajo de teclado, reutilizando la lógica y los textos
  de `BuscadorGlobal` (decisión 8 de D0.1).
- **Archivos:** `src/components/layout/BuscadorGlobal.tsx` (props opcionales),
  `src/components/layout/BuscadorFlotante.tsx` (nuevo), `src/App.tsx`, `src/styles/index.css` y
  `src/__tests__/buscador-flotante.test.tsx` (nuevo).
- **Referencia:** `css/02_header_menu_buscador.css:239-269` (pista `kbd`), `:423-559` (capa,
  caja, resultados, cerrar y «ver todos»); decisión 8 de D0.1.
- **Instrucciones:**
  1. `BuscadorGlobal` acepta `variante?: 'inline' | 'flotante'` (por defecto `inline`) y
     `autoEnfocar?: boolean` (por defecto `false`). La lógica de búsqueda, `SUGERENCIAS_MAX`,
     los `role="combobox"` y el enlace a `/buscar?q=` no se duplican. Los 7 tests actuales siguen
     pasando sin cambios.
  2. `BuscadorFlotante` escucha `Ctrl+K`/`Cmd+K` en `window` (con `preventDefault`), abre la
     capa con fondo `#0b2c5e59` + `backdrop-filter: blur(10px)`, `z-index: 85`, caja blanca de
     720 px y foco automático en el `input`. `Escape` cierra y devuelve el foco al elemento
     previo. No se agrega la pista `kbd` visible del artefacto: sería texto nuevo en el header;
     el atajo se anuncia con `aria-keyshortcuts` en el campo de la ventana.
  3. Caja y resultados con las clases del repo `buscador-capa`, `buscador-caja`,
     `buscador-resultados`, `buscador-cerrar` (§5). Botón de cerrar de 44 × 44 con `aria-label`
     «Cerrar buscador». Sin bucle de foco: el panel no es modal (sigue siendo un `combobox`).
  4. Montar el controlador en `App.tsx` solo en la rama no-admin, una única vez (no dentro de
     `Header`, para que no se duplique en el menú móvil).
  5. Con movimiento reducido, sin transform de entrada; la capa aparece directamente.
- **Listo cuando:** el test simula Ctrl+K, verifica foco, resultado, enlace a `/buscar`, `Escape`
  y que el buscador inline del header sigue funcionando; `buscador-global.test.tsx` queda verde.

### D3.7 · Botón «volver arriba»

- **Objetivo:** el control flotante circular con anillo de progreso que aparece al desplazarse.
- **Archivos:** `src/components/ui/VolverArriba.tsx` (nuevo), `src/App.tsx`,
  `src/styles/index.css` y `src/__tests__/volver-arriba.test.tsx` (nuevo).
- **Referencia:** `css/10_estados_formularios_tablas.css:27-57` (`.totop`).
- **Instrucciones:**
  1. `<button type="button" aria-label="Volver arriba">` de 54 × 54 px, `position: fixed`,
     `bottom/right: 22px`, `z-index: 30`, círculo blanco, borde suave y sombra. SVG circular
     `aria-hidden="true"` con `transform: rotate(-90deg)`.
  2. Aparece cuando `scrollY > 600` (opacidad 1, sin `transform`); el anillo refleja el avance de
     lectura. `onClick` llama a `window.scrollTo({ top: 0, behavior })` con `behavior: 'auto'` si
     `useMovimientoReducido()` (D1.3) es `true`, si no `'smooth'`.
  3. Se monta en `App.tsx` solo en la rama no-admin. En pantallas chicas sigue a 22 px del borde
     y no tapa el formulario del pie (se verifica en D6).
  4. El foco sigue la regla de D1.5; con `data-fondo-marino` detrás, celeste claro.
- **Listo cuando:** el test comprueba el `aria-label`, el umbral de aparición, el destino del
  scroll y que no haya texto visible nuevo.

### D3.8 · Pie marino y acceso «Administración»

- **Objetivo:** el pie con degradado marino, líneas rectas en lugar de ondas y el botón
  «Administración» siempre visible (decisión 10, excepción documentada a CA-07-01).
- **Archivos:** `src/components/layout/Footer.tsx`, `src/styles/index.css` y
  `src/__tests__/footer-v2.test.tsx` (nuevo).
- **Referencia:** `css/09_pie_y_mapa.css:2-7,13-98,174-216,219-285` y decisión 10 de D0.1.
- **Instrucciones:**
  1. `<footer data-fondo-marino class="pie-v2">` con
     `background: linear-gradient(180deg, var(--color-marino), #071d40)`, texto `#cfe0f2` y
     `margin-top` propio. Quitar `bg-slate-900`. La grilla actual de 4 columnas se mantiene como
     equivalente del `.fgrid` (1,2/1/1,2 → 2 columnas en `sm:` y 1 en base).
  2. En lugar de `.waves` (ondas, decisión 5) se usa `LineasDecorativas` de D2.7 con
     `tono="oscuro"`, `aria-hidden`, posicionada arriba del pie. No se dibuja ninguna curva.
  3. Los títulos de columna pasan a JetBrains Mono 11 px / 500 con tracking 0,2 em y celeste
     claro; los enlaces mantienen su texto y su `href` y ganan hover blanco. El formulario
     `FormularioConsulta` sigue con su título «¿Tenés dudas? Escribinos» y sus etiquetas; se
     ajustan colores y contraste bajo `[data-fondo-marino]` sin cambiar textos.
  4. Reemplazar el bloque condicionado por `VITE_MOSTRAR_ACCESO_ADMIN` por el enlace directo a
     `/admin/login` con texto «Administración» y clase `pie-v2-admin` (píldora, borde claro,
     ≥ 40 px de alto). Actualizar el comentario que hoy cita la decisión I12 del 22/10 para que
     diga que la decisión 10 de D0.1 la enmienda y que ART-16 cierra acá.
  5. El logo UPCN del pie se mantiene (decisión 7). No se agrega la insignia flotante.
- **Listo cuando:** el texto de `footer` capturado coincide con la base **salvo** por el agregado
  de «Administración», y los tests existentes del formulario y de navegación siguen verdes.

### D3.9 · Mapa esquemático del pie

- **Objetivo:** un mapa decorativo del barrio sin traer calles, estaciones ni contenido del
  artefacto.
- **Archivos:** `src/components/ui/MapaBarrio.tsx` (nuevo), `src/components/layout/Footer.tsx`,
  `src/styles/index.css` y `src/__tests__/mapa-barrio.test.tsx` (nuevo).
- **Referencia:** `css/09_pie_y_mapa.css:134-173,286-300,393-431` (solo geometría, pin y pulso;
  **no** los textos de `:99-133,293-392`).
- **Instrucciones:**
  1. SVG `aria-hidden="true"` con `aspect-ratio: 4/3`, fondo hielo, radius 22 px, manzanas y
     avenidas como rectas y rectángulos en gris azulado. Sin nombres de calles, sin subte, sin
     URLs ni datos nuevos.
  2. Pin decorativo en azul con `drop-shadow` y pulso; el pulso se oculta con movimiento
     reducido. La dirección real ya está en el texto del pie (`DIRECCION_INSTITUTO`): no se
     duplica.
  3. Se monta dentro de `Footer`, en la columna que hoy ocupa el formulario o al lado, sin
     desplazar los enlaces existentes. En `sm:` pasa a ocupar todo el ancho.
  4. El componente no recibe props de contenido; si en el futuro se quiere un mapa real, se
     decide con contenido validado del instituto (no acá).
- **Listo cuando:** el test verifica `aria-hidden`, la ausencia de texto en el SVG, la geometría
  sin curvas y que el texto del pie no cambia respecto de D3.8.

#### Cierre de D3 (20/11/2026)

Verificaciones sobre `feature/hu07-d3-chrome-y-navegacion` (base `5c14a4d`, merge de D2):

| Comprobación | Resultado |
|---|---|
| `npm run lint` · `npm run build` · `npm run test` | verde (56 archivos, 351 tests) |
| Guard `anotaciones-no-renderizadas.test.ts` | verde; el mapa usa `M 0 …` con espacio y solo comandos `M`/`L` |
| CA-07-01 · texto visible | verificado contra `/tmp/opencode/d3-texto-base.txt`: `header` byte a byte igual y `footer` idéntico salvo el agregado de «Administración» (única excepción autorizada) |
| CA-07-04 · movimiento reducido | sin transiciones en header, pestañas, menú, buscador, pie y botón; el panel móvil no usa `clip-path` que oculte, el pulso del mapa se oculta y «Volver arriba» hace `scrollTo({ behavior: 'auto' })` |
| CA-07-02/03 · foco y contraste | `data-fondo-marino` en topbar y pie; los adornos del menú, las líneas, el anillo y el mapa son `aria-hidden`; «Administración» y los enlaces del pie tienen áreas ≥ 44 px |
| `logsayer check` · `logsayer process check` | sin avisos (ver detalle en la bitácora) |
| Sin dependencias nuevas | ninguna; el JS crece por los componentes y el CSS por las nueve fichas |

Pesos del build (CA-07-10, mismas condiciones que D0.4, D1 y D2):

| Archivo (`dist/`) | Antes (D2) | Después (D3) | Delta |
|---|---:|---:|---:|
| `index.html` | 1,20 kB (0,62 gzip) | 1,20 kB (0,62 gzip) | 0 |
| CSS | 52,86 kB (11,02 gzip) | 65,66 kB (13,27 gzip) | +12,80 kB |
| JS | 543,85 kB (158,57 gzip) | 549,68 kB (158,78 gzip) | +5,83 kB |

Las nueve fichas son commits separados: `3ef6e38`, `47ea39c`, `a8a2c43`, `9afd4a9`,
`e62ced0`, `c68df33`, `ba83b5e`, `3e2d6d8` y `a27e744`.

Decisiones tomadas en D3 además de las ya registradas en cada ficha:

- El «volver arriba» queda `aria-hidden` y fuera del orden de foco mientras no está visible;
  por eso su test lo consulta por clase en ese estado y por rol recién cuando aparece.
- El mapa es decorativo y no duplica la dirección: lleva el texto real del pie, sin nombres de
  calles ni estaciones, con pulso desactivado si el sistema pide reducir movimiento.
- El pie conserva el logo UPCN. La insignia flotante de portada queda para D4.
- Se mantuvo el texto base del header y del footer con un test que lo fija (`header-v2.test.tsx` y
  `footer-v2.test.tsx`), además de la comparación final contra el archivo capturado antes de D3.

---

## Fase D4 · Inicio (detalle previo a la implementación)

Rama: `feature/hu07-d4-inicio`, hija de `feature/hu-07-capa-decorativa` en `b0c34b7`. Antes de
tocar `src/` se capturó el `textContent` de `<main>` en `/tmp/opencode/d4-texto-base.txt` con las
novedades apagadas y prendidas, slider vacío y las dos carreras fijas de `test-utils.tsx`. La
captura es la referencia de CA-07-01: al cerrar D4 debe dar idéntica en ambos estados.

Reglas que mandan en toda la fase: se conservan texto, rutas, enlaces y datos; los adornos van
con `aria-hidden` y fuera del foco; no se portan breakpoints del build (1560/1400/1240/1020/900/
640/560) ni se usan los del repo (768/1024) como excusa para meter texto nuevo; no hay ondas, no
se anima `sheen` ni rotación de esferas, y no se portan selectores de `98_obsoleto_no_portar.css`.

### D4.1 · Portada clara con esferas fijas

- La sección `aria-label="Novedades destacadas"` pasa a la piel clara del artefacto: fondo hielo
  con dos gradientes radiales quietos (`--color-celeste-claro` y `--color-menta` con baja opacidad)
  y degradado a hielo. Nada de `sheen` animado.
- El `h1` usa la familia display con `clamp` y marino; el subtítulo usa tinta 2. El orden del DOM
  (`h1`, subtítulo, slide, controles) no cambia: solo se acomoda en dos columnas desde 1024 px.
- Se agrega un contenedor `Esferas enPortada` con adornos decorativos sin texto, `aria-hidden` y
  sin foco. No se agrega la insignia flotante de UPCN (decisión 7 de D0.1, ART-10).
- **Listo cuando:** el texto de la portada es idéntico al capturado, no hay insignia nueva, las
  esferas no rotan y no son enfocables.

### D4.2 · Carrusel marino e indicadores activos

- El set de novedades adopta la tarjeta marina del artefacto: radio grande, imagen de fondo con
  degradado oscuro abajo y la etiqueta (`fecha`/`etiquetaContenido`) en mono sobre paño claro.
- Los indicadores dejan de ser botones visualmente vacíos: cada uno lleva una barra interior que
  marca el activo y los ya vistos. El área de toque sigue siendo de 44 px y el `aria-current` sigue
  reflejando el slide activo. No se activa `autoAvanceMs` (decisión vigente: sin autoplay).
- Controles anterior/siguiente y el contador «Slide N de M» se reapuntan a la piel sin cambiar
  etiquetas ni deshabilitarlos distinto de hoy.
- **Listo cuando:** un test comprueba el indicador activo, el `aria-current`, el área de toque y
  que el texto del carrusel no cambia.

### D4.3 · Accesos destacados y rápidos

- Destacados: tarjetas marinas con borde interior claro y flecha decorativa; rápidos: tarjetas
  claras con borde de línea y realce al hover/foco. Se usa `Revelar` al entrar en pantalla.
- Los ítems con `href === ''` siguen deshabilitados y con el mismo texto. No se agregan accesos
  nuevos ni se reordenan los siete rápidos.
- **Listo cuando:** el texto de ambas listas es el de la captura y las tarjetas mantienen sus
  enlaces y estados deshabilitados.

### D4.4 · Tarjetas de carrera y novedades

- `CardCarrera`: se le pasa `--c` con `colorDeCarrera(slug)` (Anexo B.3); la franja y el punto son
  decorativos, el texto del turno sigue legible en `--color-marino-2`.
- `CardNoticia`: mantiene `Badge` para fecha y categoría, con copete a tres líneas y superficie
  hielo; el llamado «Leer nota completa» sigue siendo texto, no un enlace anidado.
- Las tarjetas se envuelven en `Revelar` sin modificar el `textContent`.
- **Listo cuando:** un test verifica el color por slug (incluido el default) y que el texto de las
  tarjetas sigue igual.

### D4.5 · Franja del campus

- La franja inline de `HomePage` adopta la piel v2 (fondo hielo 2, borde de línea, CTA azul), con
  una regla recta decorativa. Sigue renderizándose solo cuando `ENLACES.moodle !== ''`.
- **Listo cuando:** un test con el enlace presente fija el texto y el destino, y comprueba que no
  se agrega la franja cuando el enlace está vacío.

### D4.6 · Telón de entrada

- Componente nuevo `src/components/ui/Telon.tsx`, montado desde `App.tsx` **solo en `/`**. Usa
  `useMovimientoReducido()`: con la preferencia activa no se monta (CA-07-04).
- Una vez por sesión: `sessionStorage` con una clave propia; al montar se marca y nunca se repite
  en esa sesión. Se desmonta solo, a los 2 500 ms como máximo (CA-07-06), con el temporizador
  limpio al desmontar.
- `aria-hidden="true"`, `pointer-events: none`, sin foco y sin texto nuevo: solo los logos que ya
  existen en `public/` y formas rectas. El degradado azul → marino y el brillo radial son
  decorativos. No se porta `.caricia` ni la animación de trazos (queda fuera del alcance).
- **Listo cuando:** los tres tests de `hu_07_pruebas.md` (montaje solo en inicio, no con movimiento
  reducido, desmonte a ≤ 2 500 ms con timers falsos) estén verdes, más el de una sola vez por sesión.

### D4.7 · Cierre y verificación

- `npm run lint` · `npm run build` · `npm run test`, guard anti-anotaciones, `logsayer check` y
  `logsayer process check`, pesos del build y comparación de la Home contra
  `/tmp/opencode/d4-texto-base.txt` en los dos estados.
- Sin dependencias nuevas ni cambios en `develop`/`main`; merge local `--no-ff` a
  `feature/hu-07-capa-decorativa` al cerrar.

### Cierre de D4 (20/11/2026)

Verificaciones sobre `feature/hu07-d4-inicio` (base `b0c34b7`):

| Comprobación | Resultado |
|---|---|
| `npm run lint` · `npm run build` · `npm run test` | verde (62 archivos, 370 tests) |
| Guard `anotaciones-no-renderizadas.test.ts` | verde; el trazo del telón usa `M 0 80 L 1440 80` con espacio |
| CA-07-01 · texto visible | idéntico en `/tmp/opencode/d4-texto-base.txt` (novedades apagadas y prendidas), con los mismos 7 accesos rápidos, 3 destacados, 2 carreras y 2 novedades de las fixtures |
| CA-07-02/03 · tipografías y contraste | display en títulos, sans en texto y mono en etiquetas; el h1 es marino sobre hielo, el turno de carrera es marino 2 y los paños marinos llevan texto blanco o celeste claro |
| CA-07-04 · movimiento reducido | sin `sheen`, sin rotación de esferas, sin transiciones en accesos/tarjetas/franja y el telón no se monta |
| CA-07-05 · decoración invisible | esferas, reglas, franjas de color, barras de indicadores y telón con `aria-hidden`, sin foco ni texto nuevo |
| CA-07-06 · telón | cinco tests: solo en `/`, no con movimiento reducido, desmonte a 2 500 ms con timers falsos, una vez por sesión y sin elementos enfocables |
| CA-07-09/10 · ondas y dependencias | cero coincidencias de `sheen`/`upbadge`/`wave`/`onda` en el CSS del build; ninguna dependencia npm nueva |
| `logsayer check` · `logsayer process check` | sanos; el aviso de `indice_al_dia` se resuelve regenerando el índice al cerrar |

Pesos del build (mismas condiciones que D0.4–D3):

| Archivo (`dist/`) | Antes (D3) | Después (D4) | Delta |
|---|---:|---:|---:|
| `index.html` | 1,20 kB (0,62 gzip) | 1,20 kB (0,62 gzip) | 0 |
| CSS | 65,66 kB (13,27 gzip) | 74,76 kB (14,89 gzip) | +9,10 kB |
| JS | 549,68 kB (158,78 gzip) | 550,27 kB (159,35 gzip) | +0,58 kB |

Las seis fichas son commits separados: `859e22f`, `beed4d7`, `1632fbe`, `60575f8`, `a0d2680` y
`caa9c0b`, más `ac698fb` con el detalle previo. Decisiones tomadas al implementar:

- La portada usa esferas **decorativas** (`span` con `aria-hidden`): las esferas **enlace** de D2.8
  siguen disponibles, pero poner textos nuevos en la portada habría violado CA-07-01. Tampoco se
  portó la insignia flotante (decisión 7 de D0.1).
- Los indicadores del carrusel ganaron una barra interior con estado activo/visto sin activar
  autoplay; el área de toque sigue siendo de 44 px.
- `CardCarrera` toma el color del Anexo B.3 desde `carrera.id` (que ya es el slug de navegación)
  y `CardNoticia` conserva el llamado como texto para no anidar un `<a>` dentro del `<a>` de la
  tarjeta en el listado.
- La franja del campus pasó de bloque inline a componente `FranjaCampus` con `href` por props;
  sigue condicionada a `ENLACES.moodle !== ''`, así que no aparece en condiciones normales de test.
- El telón decide la ruta por `useLocation` además de montarse en el layout público de `App.tsx`.
  Marca la sesión en `sessionStorage` al montar y limpia su temporizador al desmontar.

---

## Fase D5 · Páginas internas (detalle previo a la implementación)

Rama: `feature/hu07-d5-paginas-internas`, hija de `feature/hu-07-capa-decorativa` en `77054ad`.
Antes de tocar `src/` se capturó el `textContent` de `<main>` de las 13 rutas internas en
`/tmp/opencode/d5-texto-base.txt` (mismas fixtures de carreras y novedades que en D4, novedades y
contacto habilitados, `/buscar?q=carreras` y una ruta inexistente). Esa captura es la referencia
de CA-07-01: al cerrar D5 debe dar idéntica en las 13 rutas.

Reglas que mandan en toda la fase: se conservan texto, rutas, enlaces, estados y datos; los
adornos van con `aria-hidden` y fuera del foco; no se portan breakpoints del build
(1560/1400/1240/1020/900/640/560) ni sus nombres genéricos (`.phero`, `.bloque`, `.sq`, …); no
hay ondas, `sheen`, insignia flotante ni selectores de `98_obsoleto_no_portar.css`. Los colores
de página y categoría salen de `src/constants/coloresSecciones.ts` (Anexo B.3) y se pasan por
`--c` con `estiloColor`. La tipografía display es para títulos, sans para texto y mono para
etiquetas; el color de acento se oscurece cuando toca texto (CA-07-03).

### D5.1 · Encabezado de página, migas y color por ruta

- `EncabezadoPagina` pasa a banda clara con degradado radial quieto y `--c` de
  `colorDePagina(ruta)`; el H1 usa `font-display` con `clamp`, el breadcrumb va en píldoras y el
  eyebrow conserva el texto y el color de sección vigente. La ruta se lee con `useLocation()`
  para no agregar props a las 13 páginas que ya lo usan.
- Se permiten adornos fijos (`AnilloDecorativo` u `Esferas` sin texto) siempre que sean
  `aria-hidden` y no roten. **No se porta `.subnav`**: no hay ítems nuevos y el menú principal ya
  cubre la navegación; agregar una barra con anclas sería texto nuevo.
- **Listo cuando:** un test fija el texto del encabezado y de las migas en tres rutas de colores
  distintos, y comprueba `--c` y que el adorno no es enfocable.

### D5.2 · Instituto y Alumnos

- `InstitucionalPage` y `EstudiantesPage`: bloques con separadores rectos, títulos display,
  notas de proceso en paño claro, tarjetas de autoridades/carrera con borde y foto/avatar
  decorativo, y grillas de nombres como píldoras. Se usa `Revelar` al entrar en pantalla.
- Sin nombres de autoridades, bedeles ni docentes nuevos: los bloques existentes siguen siendo
  mensajes de proceso. Sin "Apto Médico" ni secciones del export que hoy no existen (`.apto`).
- **Listo cuando:** el texto de `/institucional` y `/estudiantes` sigue idéntico al de la captura
  y las tablas siguen con sus estados vacíos/PENDIENTE.

### D5.3 · Ficha de carrera y calendario

- `CarreraDetallePage`: hero con el color de `/carreras`, grilla de datos oficiales, índice
  lateral sticky con línea de acento, bloques con separadores y tarjetas de plan por año.
  `ContenidoAcademico` y `TablaAdmin` mantienen su contenido y sus estados vacíos.
- El calendario de `EstudiantesPage` usa la piel de tabla (cabecera en mono, filas destacadas),
  sin cambiar fechas PENDIENTE ni agregar filas.
- **Listo cuando:** el texto de `/carreras/:id` y `/estudiantes` no cambia y el color aplicado
  corresponde a la ruta.

### D5.4 · FAQ y acordeón

- `FaqPage`: pestañas de segmento como píldoras (`Tabs`), buscador interno con borde de control,
  acordeón `FaqAcordeon` con superficie hielo, ícono de apertura decorativo y bajada con transición
  sin ocultar contenido cuando hay movimiento reducido. Color de categoría por
  `COLOR_POR_CATEGORIA_FAQ` pasado por `--c`.
- Sin preguntas ni respuestas nuevas; se mantienen los tres segmentos y los dos estados vacíos.
- **Listo cuando:** el texto de `/faq` es idéntico y el acordeón sigue accesible por teclado.

### D5.5 · Tutoría y Docentes

- `TutoriasPage`: tarjeta de correo con dirección y asunto existentes, botón de copiar con el
  mismo texto y adorno esférico fijo; `DocentesPage`: tarjetas de acceso con `--c` de la página,
  lista de nombres en píldoras y comunicados como mensaje de proceso.
- El color de Docentes es marino (`#0b2c5e`) y el de Tutoría verde agua (`#1e8a7e`). No se
  agrega el bloque "Apto Médico" del artefacto (no existe en el repo).
- **Listo cuando:** el texto de `/tutorias` y `/docentes` no cambia y el correo/Asunto siguen
  siendo los mismos.

### D5.6 · Contacto

- `ContactoPage` y `FormularioConsulta`: rejilla de dos columnas, campos con borde/foco del
  artefacto (sin cambiar etiquetas ni mensajes de error), casilla de privacidad y mensaje de
  éxito con el mismo texto. La ubicación y el mapa siguen como mensaje de proceso sin URL inventada.
- **Listo cuando:** el texto de `/contacto` es idéntico y el formulario conserva validación y
  `fieldset disabled` cuando el módulo está apagado.

### D5.7 · Novedades y nota completa

- `NoticiasPage`: encabezado con color de `/noticias`, barra de filtros y chips derivados de los
  datos, grilla de tarjetas e indicador de resultados en mono. `NotaCompletaPage`: columna de
  contenido a `75ch`, historial/shared en el costado y bloques con línea de acento.
- El módulo apagado sigue mostrando `ModuloNoDisponible` y la ruta no da 404; no se inventan
  adjuntos ni categorías.
- **Listo cuando:** el texto de `/noticias` y de la nota completa no cambia con el módulo prendido.

### D5.8 · Tablas, estados y formularios compartidos

- `TablaAdmin`, `Estado`, `Paginacion`, `FormField`, `Tabs`, `Badge` y `Button` adoptan la piel
  v2: tablas con cabecera mono, estados con borde discontinuo e ícono decorativo, paginación en
  píldoras (área táctil de 44 px) y campos con foco visible. Los formularios admin siguen
  deshabilitados y sin backend real.
- **Listo cuando:** los tests actuales de esas primitivas siguen verdes y no aparece texto nuevo.

### D5.9 · 404 y búsqueda

- `PaginaNoEncontrada` y `BusquedaPage`: ilustración/ícono decorativo `aria-hidden`, resultados
  agrupados con separadores rectos, chips de secciones en píldoras y paginación de la ficha D5.8.
  El formulario de búsqueda mantiene `?q` y los accesos directos.
- **Listo cuando:** el texto de `/buscar?q=carreras` y de la ruta inexistente es idéntico.

### D5.10 · Cierre y verificación

- `npm run lint` · `npm run build` · `npm run test`, guard anti-anotaciones, `logsayer check` y
  `logsayer process check`, pesos del build y comparación de las 13 rutas contra
  `/tmp/opencode/d5-texto-base.txt`. Sin dependencias nuevas ni cambios en `develop`/`main`;
  merge local `--no-ff` a `feature/hu-07-capa-decorativa` al cerrar.

### Cierre de D5 (20/11/2026)

Verificaciones sobre `feature/hu07-d5-paginas-internas` (base `77054ad`):

| Comprobación | Resultado |
|---|---|
| `npm run lint` · `npm run build` · `npm run test` | verde (71 archivos, 395 tests) |
| Guard `anotaciones-no-renderizadas.test.ts` | verde; los trazos de SVG van con espacio (`M 0 …`) para no confundirse con `M0` |
| CA-07-01 · texto visible | idéntico en las 13 rutas contra `/tmp/opencode/d5-texto-base.txt` (comparación final tras D5.9; el ajuste de breakpoints de D5.10 es solo CSS) |
| CA-07-03/05 · color y decoración | colores de `colorDePagina()` y `COLOR_POR_CATEGORIA_FAQ` (Anexo B.3) pasados por `--c` con `estiloColor`; adornos `aria-hidden`, sin foco ni texto nuevo |
| CA-07-04 · movimiento reducido | sin `sheen` ni rotación de esferas; las transiciones nuevas tienen su `@media (prefers-reduced-motion: reduce)` |
| CA-07-09/10 · ondas y dependencias | cero `wave`/`onda`/`sheen`/`upbadge` renderizados; ninguna dependencia npm nueva |
| Breakpoints y nombres | cero cortes 1560/1400/1240/1020/900/640/560 en `src/`: los dos `1020px` heredados de D2 pasaron a `< 1024px` (rango `sm`) y los tres `640px` de D5 pasaron a `< 768px` (estilo base), según la regla §5. Queda un corte `380px` heredado de D2.9, a revisar con la medición a 375 px de D6. El único `.upbadge` literal es el guard que verifica que no se renderice |
| `logsayer check` · `logsayer process check` | sanos tras regenerar el índice y refrescar el snapshot |

Pesos del build (mismas condiciones que D0.4–D4):

| Archivo (`dist/`) | Antes (D4) | Después (D5) | Delta |
|---|---:|---:|---:|
| `index.html` | 1,20 kB (0,62 gzip) | 1,20 kB (0,62 gzip) | 0 |
| CSS | 74,76 kB (14,89 gzip) | 90,92 kB (17,36 gzip) | +16,16 kB |
| JS | 550,27 kB (159,35 gzip) | 554,25 kB (161,97 gzip) | +3,98 kB |

Las diez fichas son commits separados: `d51c5c1`, `87a1280`, `63ce19b`, `843d664`,
`eae87b5`, `34f2dde`, `6962123`, `a673849` y `7033681`, más `150b7c3` con el detalle previo y
`b0998df` y `86983b2` con la corrección de breakpoints. Decisiones tomadas al implementar:

- No se portó `.subnav` ni se agregó el botón de copiar en Tutoría: ambos habrían sido texto
  nuevo y chocarían con CA-07-01.
- `Badge` y `Button` no se tocaron en D5.8: D2 ya dejó `chip-v2`, `btn-v2` y el foco global; solo
  se agregó `.btn-v2:focus-visible` en CSS.
- La lupa de búsqueda va en un contenedor `relative` con `aria-hidden="true"`; el mantenimiento
  de `?q` se verificó con una sonda `useSearchParams` dentro del test.
- El marco del 404 usa un `span` decorativo sin foco. El logo UPCN del pie se mantiene y la
  insignia flotante de portada no se trae (decisión 7 de D0.1).
- Las sondas temporales de captura/comparación se borraron antes del cierre: el build no incluye
  imports de `node:fs` ni tipos de Node.

---

## Fase D6 · Cierre de la HU

Rama: `feature/hu07-d6-cierre`, hija de `feature/hu-07-capa-decorativa` en `a4fa497`. Acá se corren
todas las verificaciones que las fichas D1–D5 dejaron para el final, sin tocar `develop`/`main`, sin
push y sin PR. El método de medición es el de `hu_07_pruebas.md` §3: 14 rutas × 4 anchos.

### D6.1 · Detalle de la ficha de cierre

- Solo documentación (Capa 1): detalle las cinco fichas siguientes y complete el tablero. No hay
  código del sitio.
- **Listo cuando:** el tablero no tenga filas D6 «a detallar» y la rama esté creada desde la
  punta de `feature/hu-07-capa-decorativa`.

### D6.2 · Mediciones a 1440, 1024, 768 y 375 px

- Medir en el navegador las 14 rutas de `hu_07_pruebas.md` §3 sobre el servidor de desarrollo, con
  «reducir movimiento» activo para que el telón no tape el contenido: H1, fuente computada de
  títulos/cuerpo/etiquetas, `scrollWidth − innerWidth`, tamaño mínimo de controles, texto mínimo
  del pie, columnas de los accesos rápidos y estado del menú en cada corte.
- Volcar los resultados en `docs/04_user_stories/HU-07/mediciones_d6.tsv` (Capa 1, versionado).
- Revisar el corte `380px` heredado de D2.9 contra la medición a 375 px: se conserva solo si evita
  un desborde; si no, se lleva al estilo base del repo.
- **Listo cuando:** no hay desborde horizontal en ninguna ruta ni ancho, el H1 respeta 48/32 px,
  los controles miden ≥ 44 px, el pie ≥ 12 px y los accesos rápidos van en 2 columnas a 375 px.

### D6.3 · Paridad visual y regresiones finales

- Comparar jerarquía, colores, tipografías y efectos contra la referencia del artefacto (D0.2) y
  contra la línea base de texto de D0.4/D5, salvo las diferencias que exigen CA-07-03 a CA-07-09.
- Correr el guard de anotaciones, los tests de navegación V3, horarios, header, menú móvil y
  buscador, y revisar la consola del navegador en las rutas medidas.
- **Listo cuando:** no hay regresiones de texto, foco ni teclado, y la consola no muestra errores
  propios del sitio.

### D6.4 · Rendimiento y cierre documental

- Informar pesos finales de `dist/` frente a la línea base de D0.4, confirmar que `package.json`
  no tiene dependencias nuevas, correr `npm run lint` · `npm run build` · `npm run test`,
  `logsayer check` · `logsayer process check`, y registrar la decisión sobre el corte `380px`.
- Marcar D6.1–D6.5 en el tablero, agregar el cierre con su tabla de verificaciones, regenerar
  `logsayer memory index`, refrescar `docs/project_state.md` y registrar `logsayer log add`.
- **Listo cuando:** todo está en verde y la documentación refleja el estado final del código.

### D6.5 · Tag de la HU

- Crear un **único** tag anotado con versión semver, **después** de confirmar la versión exacta con
  el usuario. Sin push. Si el usuario no la confirma, la HU queda cerrada en código y el tag queda
  explícitamente pendiente.
- **Listo cuando:** existe el tag acordado, o está registrada la espera de confirmación.

### Cierre de D6.2 y D6.3 (20/11/2026)

Mediciones finales en `docs/04_user_stories/HU-07/mediciones_d6.tsv`: 14 rutas × 4 anchos, sin
desborde horizontal en ninguna combinación, H1 de 48 px a 1440 / 40.9375 a 1024 / 32 a 768 y 375,
Fuente del cuerpo y Plus Jakarta Sans en títulos en todas, pie ≥ 12 px, 0 controles bajo 44 px y
accesos rápidos en 2 columnas a 375. Las mediciones se hicieron con firefox-devtools porque este
equipo no tiene Chromium para Playwright; el telón se inhibió con `sessionStorage` para no tapar el
contenido. Correcciones aplicadas, cada una en su commit:

| Commit | Corrección |
|---|---|
| `4a4558d` | H1 de portada limitado a 48 px |
| `59c661a` | Texto del pie de 11 a 12 px |
| `84209ec` | Accesos rápidos en 2 columnas en base y 3 desde 768 px |
| `a556c6e` | Áreas táctiles de 44 px: buscador, formulario, «Ver todas…», migas y pie |
| `1f8840f` | Retiro del corte 380 px heredado de D2.9 (sin elementos en el sitio) |
| `01b6fef` | Enlace de correo de Tutoría elevado a 44 px |
| `bf286ea` | H1 de páginas internas igualado al artefacto (`clamp(32px, 4vw, 48px)`) |

El checkbox de privacidad sigue en 20×20 px porque su `<label>` mide 44 px de alto y es el área
táctil real; no se agrandó el input (sería un cambio visual sin ganancia de accesibilidad).

Paridad y regresiones: los tokens de color del artefacto están presentes en `src/styles/index.css`
y las tres familias tipográficas coinciden; el H1 y el desborde de las 56 mediciones
igualan los de `documentacion/referencia_visual_v2/capturas/mediciones.tsv` (48/40,96/32/32 y 0).
Verde el guard de anotaciones y los tests de navegación V3, horarios, header, menú de escritorio y
móvil, buscador, esferas, anillo, portada y telón (51 tests puntuales). Recorrido por SPA de las
7 pestañas del menú sin errores en consola; el servidor de desarrollo no registró errores de HMR.
La única diferencia de H1 contra la referencia es el 404, que no tiene H1: no se agregó texto por
CA-07-01. Las capturas del artefacto viven en el Drive, no en el repo, así que la paridad es
estructural (CSS + mediciones), no pixel a pixel.

### Cierre de D6.4 (20/11/2026)

Verificaciones finales sobre `feature/hu07-d6-cierre`:

| Comprobación | Resultado |
|---|---|
| `npm run lint` · `npm run build` · `npm run test` | verde (71 archivos, 395 tests) |
| Guard anti-anotaciones | verde; ninguna nota de UX/UI renderizada |
| Guard de breakpoints y nombres | cero cortes del build en `src/`, sin clase genérica del artefacto renderizada |
| CA-07-01 · texto | sin cambios de texto visible en las 14 rutas (solo estilos y `min-h-11`) |
| CA-07-07/08 · contrato visual | 56/56 combinaciones sin desborde, H1 y pie dentro del tope, 0 controles chicos (excepto el checkbox con label de 44 px), 2 columnas de accesos a 375 |
| CA-07-10 · dependencias | `package.json` y `package-lock.json` sin cambios desde `a4fa497` |
| `logsayer check` · `logsayer process check` | sanos tras regenerar el índice y refrescar el snapshot |
| Consola y HMR | sin errores al recorrer por SPA las 7 pestañas del menú; el dev server no registró errores de HMR |

Pesos del build (mismas condiciones que D0.4–D5):

| Archivo (`dist/`) | Línea base (D0.4) | Final (D6) | Delta |
|---|---:|---:|---:|
| `index.html` | 1,07 kB (0,58 gzip) | 1,20 kB (0,62 gzip) | +0,13 kB |
| CSS | 52,86 kB (11,02 gzip) | 91,05 kB (17,34 gzip) | +38,19 kB |
| JS | 543,85 kB (158,57 gzip) | 554,33 kB (161,99 gzip) | +10,48 kB |

El incremento se reparte entre las fases D1–D5 según sus respectivas tablas de cierre; D6 solo
sumó +0,13 kB de CSS y +0,08 kB de JS por los ajustes de tamaño. No se agregaron dependencias: los
estilos nuevos salen del CSS propio y las clases de tamaño mínimo usan utilidades de Tailwind ya
presentes.

### Cierre de D6.5 (20/11/2026)

El usuario confirmó la versión `v1.12.0` (minor, porque HU-07 es una entrega nueva y el último tag
era `v1.11.0` de la Fase 10). Tag **anotado**, creado sobre el commit final de
`feature/hu-07-capa-decorativa`, con mensaje corto en español y **sin push**, según
`.opencode/rules/versionado-fases.md`. La rama sigue en local, sin PR y sin merge a
`develop`/`main`: el modo test mantiene ambas congeladas.

---

## Anexo A · Mapa de clases del build a componentes del repo (completado en D0.3)

Relevamiento verificado (19/11/2026) con evidencia `ruta:línea` en `src/`. Sin cambios de código.

| Pieza del build (archivo CSS) | Componente REAL en `src/` (ruta:línea) | ¿Existe? | Ficha | Nota corta si corrigió algo |
|---|---|---:|---|---|
| `.topbar` (02) | `src/components/layout/Header.tsx:21-49` (`<header>` sticky; barra superior `bg-slate-900` con `UBICACION_HEADER` y `ACCESOS_EXTERNOS`) | parcial | D3 | No es componente dedicado: la “topbar” vive dentro de `Header`. |
| `header.main`, `.hbar`, `.brand` (02) | `src/components/layout/Header.tsx:21` (`<header>`), `:51-63` (bloque de marca/logos `Link to="/"` con `logoCABA.png` e `IFTS12.jpg`), `:81-88` (barra de navegación) | parcial | D3 | No hay clases `.hbar/.brand` ni componente separado; la estructura de cabecera está integrada en `Header`. |
| `.nav`, `.mega` (02) | `src/components/layout/NavMenu.tsx:15-36` (lista `<ul>` de `NavLink`), usado en `src/components/layout/Header.tsx:86` | parcial | D3 | `.nav` tiene equivalente funcional (menú horizontal). **No hay `.mega`** ni mega-menú desplegable en `src/` (solo ítems planos). |
| `.mmenu`, `.burger` (02) | Burger: `src/components/layout/Header.tsx:69-78` (botón `Menu`, `aria-controls="menu-principal-mobile"`). Menú móvil: `src/components/layout/MobileMenu.tsx:18`, `:105-136` (`dialog`/`nav`, portal, `NavMenu` + `BuscadorGlobal`) | parcial | D3 | Repartido: el botón “burger” está en `Header` y el panel móvil es `MobileMenu` (componente dedicado). No hay clases `.mmenu/.burger`. |
| `.sbtn`, `.so`, `.sbox`, `.sres` (02) | `src/components/layout/BuscadorGlobal.tsx:10`, `:54-67` (`input type="search" role="combobox"`), `:70-108` (panel de resultados/sugerencias + enlace “Ver todos los resultados”). Uso: `src/components/layout/Header.tsx:66`, `src/components/layout/MobileMenu.tsx:131` | sí | D3 | **Corrección de ruta:** el componente probable decía `components/ui/BuscadorGlobal.tsx`; en realidad está en `src/components/layout/BuscadorGlobal.tsx`. No hay clases `.sbtn/.so/.sbox/.sres`, pero el componente dedicado existe. |
| `.progress` (01) | No encontrado en `src/` (búsqueda sin coincidencias de `progress` de barra/UI en componentes/páginas) | no | D3 | Correcto: no existe `BarraProgreso` ni equivalente. |
| `.totop` (10) | No encontrado en `src/` (búsqueda sin coincidencias de `totop`) | no | D3 | Correcto: no existe `VolverArriba` ni equivalente. |
| `footer`, `.fgrid`, `.fcols`, `.fbot`, `.fform` (09) | `src/components/layout/Footer.tsx:82` (`<footer>`), `:84-124` (grid/columnas de enlaces), `:127` (renderiza `FormularioConsulta`), `:149-166` (bloque inferior). Formulario: `src/components/ui/FormularioConsulta.tsx:35`, `:119-286` | parcial | D3 | `Footer` y `FormularioConsulta` existen como componentes dedicados; la estructura/semántica de clases `.fgrid/.fcols/.fbot/.fform` del build no está implementada como tal (usa Tailwind). |
| `.mapa-once`, `.mo-*` (09) | No encontrado en `src/` (búsqueda sin coincidencias de `mapa-once`/`mo-`) | no | D3 | Correcto: no existe `MapaBarrio` ni equivalente. |
| `.btn` (03) | `src/components/ui/Button.tsx:9-17` (props/variantes), `:36-74` (render botón/enlace, variantes `primario/secundario/fantasma/enlace`, estados) | sí | D2 | Correcto. Componente dedicado con variantes; sin clase CSS `.btn`. |
| `.lnk` (03) | Variante de enlace en `src/components/ui/Button.tsx:27`, `:33`, `:49-66` (`variante="enlace"` / `href`) + enlaces inline ad-hoc en páginas/componentes | parcial | D2 | No hay componente `enlace-animado` nuevo ni clase `.lnk`. El equivalente real hoy es la variante `enlace` de `Button` (y enlaces comunes). |
| `.chip`, `.tbd` (03) | `src/components/ui/Badge.tsx:4-17`, `:22-34` (etiqueta/chip con tonos) | parcial | D2 | `.chip`/badge tiene equivalente dedicado (`Badge`). `.tbd` (estado “a confirmar” visual del build) no aparece como componente/clase específica en `src/`. |
| `.eyebrow` (00) | `src/components/ui/Eyebrow.tsx:4-18`, `:26-36` | sí | D2 | Correcto. |
| `[data-r]`, `.split` (03) | No encontrado como patrón de aparición/reveal en `src/` (no hay `data-r`, `revelar`, `useAparicion`). Única coincidencia textual de `split`: `src/utils/fecha.ts:11` (`iso.split('-')`, no relacionado) | no | D2 | **Corrección:** la tabla lo marcaba “parcial”; no hay utilidad de revelado ni hook de aparición equivalente en `src/`. |
| `.lineas`, `.lf-*` (12) | No encontrado en `src/` (búsqueda sin coincidencias de `lineas`/`lf-`) | no | D2 | Correcto. |
| `.esferas`, `.esfera*` (12) | No encontrado en `src/` (búsqueda sin coincidencias de `esferas`/`esfera`) | no | D2 | Correcto. |
| `.hero`, `.feat`, `.fs`, `.fbar`, `.fnav` (04) | Portada/carrusel: `src/pages/HomePage.tsx:81-93` (`CarruselInstitucional`), `src/components/ui/CarruselInstitucional.tsx:146`, `:179-305` (sección hero `aria-label="Novedades destacadas"`, slide actual, controles anterior/siguiente `:243-260`, indicadores `:263-281`, pausa/reanudar opcional `:225-241`). Home arma slides en `src/pages/HomePage.tsx:28-30,52-74` | parcial | D4 | Existe componente dedicado `CarruselInstitucional` usado en `HomePage`; no reproduce literalmente `.feat/.fs/.fbar/.fnav` del build (autoplay/progreso visual distintos). |
| `.quick`, `.q` (04) | `src/components/ui/AccesosRapidos.tsx:5-11`, `:9-65` (lista de accesos). Uso en Home: `src/pages/HomePage.tsx:214-220` | sí | D4 | Correcto. Componente dedicado. |
| `.cgrid`, `.cc` (04) | Tarjeta: `src/components/ui/CardCarrera.tsx:5-30`. Grilla/listado en `src/pages/HomePage.tsx:200-207` y páginas de carreras (`src/pages/CarrerasPage.tsx`) | sí | D4 | Correcto (equivalente por componente + grilla contenedora). |
| `.news`, `.ncard` (04, 10) | Tarjeta: `src/components/ui/CardNoticia.tsx:6-48`. Listados en `src/pages/HomePage.tsx:148-153`, `src/pages/NoticiasPage.tsx:234-245` | sí | D4, D5 | Correcto. |
| `.campus` (04) | Sección inline en Home: `src/pages/HomePage.tsx:95-113` (`aria-label="Acceso al campus virtual"`, CTA a `ENLACES.moodle`) | parcial | D4 | Existe como bloque/sección de contenido, no como componente dedicado ni clase `.campus`. |
| `.telon*` (13) | No encontrado en `src/` (búsqueda sin coincidencias de `telon`) | no | D4 | Correcto. |
| `.phero`, `.crumbs` (05) | `src/components/layout/EncabezadoPagina.tsx:5-13`, `:20-44` (banda de encabezado, breadcrumb opcional, eyebrow, H1, descripción). `src/components/ui/Breadcrumb.tsx:4-10`, `:14-43`. Usos: p.ej. `src/pages/CarrerasPage.tsx:25`, `src/pages/NoticiasPage.tsx:116,135`, `src/pages/FaqPage.tsx:58`, `src/pages/InstitucionalPage.tsx:71`, `src/pages/EstudiantesPage.tsx:67`, `src/pages/DocentesPage.tsx:55`, `src/pages/TutoriasPage.tsx:8`, `src/pages/IngresantesPage.tsx:42`, `src/pages/ContactoPage.tsx:38` | sí | D5 | Correcto como equivalentes funcionales dedicados (`EncabezadoPagina`/`Breadcrumb`), sin clases `.phero/.crumbs`. |
| `.subnav`, `.bloque`, `.bh` (05) | Estructura de secciones/bloques en páginas internas: `src/pages/InstitucionalPage.tsx:84-223` (`<section>` + bloques), `src/pages/EstudiantesPage.tsx:88-182`, `src/pages/IngresantesPage.tsx:68-137`, `src/pages/DocentesPage.tsx:69-201`, `src/pages/TutoriasPage.tsx:23-105` | parcial | D5 | No hay subnavegación interna `.subnav` ni componentes/patrón `.bloque/.bh` dedicados en `src/` (búsqueda sin clases); sí hay secciones de contenido equivalentes. |
| `.faq`, `.fq`, `.ftabs` (06) | Acordeón: `src/components/ui/FaqAcordeon.tsx:16-23`, `:21-75`. Página con tabs/filtro: `src/pages/FaqPage.tsx:16-20` (segmentos), `:71` (`<Tabs ...>`), `:86` (`<FaqAcordeon ...>`). Componente de pestañas en repo: `src/components/ui/Tabs.tsx` | sí | D5 | Equivalente funcional: `FaqAcordeon` + `Tabs` (ftabs) + `FaqPage`. Sin clases `.faq/.fq/.ftabs`. |
| `.cd-hero`, `.facts`, `.toc`, `.plan`, `.yr`, `.mat`, `.dl` (07) | Detalle: `src/pages/CarreraDetallePage.tsx:97-118` (hero/encabezado de ficha), `:122-149` (presentación), `:160-181` (“Datos oficiales” tipo ficha/facts en `<dl>`), `:215-258` (plan de estudios/descarga), `:347-366` (TOC lateral “En esta carrera”). Académico: `src/components/ui/ContenidoAcademico.tsx:15-55` (materias en tabla), `:57-72` (cuerpo docente) | parcial | D5 | No hay clases/componentes homónimos; la ficha existe repartida entre `CarreraDetallePage` y `ContenidoAcademico` con estructura equivalente parcial. |
| `.cal` (07) | Calendario en `src/pages/EstudiantesPage.tsx:14-62` (datos), `:88-164` (sección + `<table>` “Calendario académico” con filas destacadas) | parcial | D5 | Existe como contenido/tabla dentro de la página, no como componente dedicado `.cal`. |
| `.tut`, `.mailbox`, `.copy` (08) | `src/pages/TutoriasPage.tsx:23-50` (presentación), `:56-88` (contacto con equipo, correo `ENLACE_CORREO_TUTORIAS`), `:96-104` (datos institucionales) | parcial | D5 | Contenido presente en la página, pero sin estructura/componentes `.tut/.mailbox/.copy` ni acción de copiado. |
| `.apto` (90) | No encontrado en `src/pages/DocentesPage.tsx` ni en `src/` (búsqueda “Apto Médico/apto” sin coincidencias funcionales en UI) | no | D5 | No hay sección/bloque “Apto Médico” implementado. |
| `.rtable`, `.empty`, `.alerta`, `.pager`, `.form` (10) | Tabla admin: `src/components/ui/TablaAdmin.tsx:26-63`. Vacío/error/carga/alertas de estado: `src/components/ui/Estado.tsx:23-98`, `:113-138`. Paginación: `src/components/ui/Paginacion.tsx:11-60`. Formularios/campos: `src/components/ui/FormField.tsx:27-118` y usos (p.ej. `src/pages/AdminCrudPanel.tsx:138-187`, `src/pages/AdminLoginPage.tsx:121-143`) | sí | D5 | Componentes dedicados equivalentes a la intención (`TablaAdmin`, `Estado`, `Paginacion`, `FormField`), sin clases `.rtable/.empty/.alerta/.pager/.form`. |
| `.toast` (10) | `src/components/ui/Toast.tsx:6-18`, `:24-50` | sí | D5 | Correcto. |

## Anexo B · Valores extraídos del artefacto

### B.1 · Paleta (tokens nuevos)

Contraste calculado con la fórmula de WCAG 2.2 sobre blanco `#ffffff` y sobre hielo
`#f2f8fc`.

| Token nuevo | Variable del build | Valor | Sobre blanco | Sobre hielo | Uso permitido como texto normal |
|---|---|---|---|---|---|
| `--color-marino` | `--navy` | `#0b2c5e` | 13,67 | 12,76 | Sí |
| `--color-marino-2` | `--navy2` | `#123d80` | 10,47 | 9,78 | Sí |
| `--color-azul` | `--blue` | `#2f61d6` | 5,52 | 5,16 | Sí |
| `--color-petroleo` | `--teal` | `#1d7aa3` | 4,81 | 4,49 | Sobre blanco sí; sobre hielo **no** (4,49) |
| `--color-aguamarina` | `--aqua` | `#1e8a7e` | 4,21 | 3,93 | **No** (solo texto grande o íconos) |
| `--color-verde-ifts` | `--green` | `#22a650` | 3,16 | 2,95 | **No** (íconos con 3:1 solo sobre blanco) |
| `--color-celeste` | `--celeste` | `#4aa3d4` | 2,81 | 2,62 | **No** (decorativo) |
| `--color-celeste-claro` | `--cel2` | `#8fd0f0` | 1,69 | 1,58 | **No** sobre claro; **sí** sobre marino (8,1) |
| `--color-menta` | `--mint` | `#d3f2e6` | — | — | Fondo |
| `--color-hielo` | `--ice` | `#f2f8fc` | — | — | Fondo |
| `--color-hielo-2` | `--ice2` | `#e4f1f9` | — | — | Fondo |
| `--color-tinta` | `--ink` | `#0d1b33` | 17,19 | 16,05 | Sí |
| `--color-tinta-2` | `--ink2` | `#2b3a55` | 11,42 | 10,66 | Sí |
| `--color-apagado` | `--muted` | `#5d6c86` | 5,31 | 4,96 | Sí |
| `--color-linea` | `--line` | `#d9e5ef` | 1,28 | 1,20 | Borde de tarjeta y separador, **no** de campo |
| `--color-borde-control` | (nuevo) | `#7f8ca2` | 3,40 | 3,18 | Borde de campos de formulario |
| `--color-pendiente-fondo` | `.tbd` | `#fff6dc` | — | — | Fondo del badge «a confirmar» |
| `--color-pendiente-borde` | `.tbd` | `#e9b949` | — | — | Borde punteado del badge |
| `--color-pendiente-texto` | `.tbd` | `#8a5a00` | 5,93 | 5,53 | Sí (5,49 sobre su fondo) |

**Etiquetas y enlaces de color:** el build los oscurece con
`color-mix(in srgb, <color> 62%, #0b2c5e)` (`css/03_primitivas.css` líneas 278–334). Mantener
esa regla para que cualquier color de sección llegue a 4,5:1.

**Aviso para D2:** el botón del build pasa a un degradé azul → celeste al pasar el mouse, con
texto blanco. Sobre el extremo celeste el texto da 2,81:1. En D2, terminar el degradé en
petróleo `#1d7aa3` (4,81:1) o en azul.

### B.2 · Tokens existentes que se reapuntan

| Token del repo | Valor actual | Valor nuevo | Motivo |
|---|---|---|---|
| `--color-texto` | `#333` | `#0d1b33` (tinta) | Texto general |
| `--color-texto-suave` | `#666` | `#5d6c86` (apagado) | 5,31:1, sigue pasando |
| `--color-borde-suave` | `#dedfda` | `#d9e5ef` (línea) | Tarjetas y separadores |
| `--color-fondo` | `#f1f2ec` | `#f2f8fc` (hielo) | Fondos de sección |
| `--color-fondo-alt` | `#ebebeb` | `#e4f1f9` (hielo 2) | Fondos alternos |
| `--color-acento-600` | `#2563eb` | `#2f61d6` (azul) | Acento principal |
| `--color-acento-700` | `#1d4ed8` | `#123d80` (marino 2) | Hover |
| `--color-acento-800` | `#1e40af` | `#0b2c5e` (marino) | Activo y títulos |

`--color-borde` (`#ccc`, 1,61:1) queda como está para no romper nada, pero los campos de
formulario pasan a `--color-borde-control` en D5.

### B.3 · Color por carrera, por página y por categoría

Extraído del bundle `assets/index-v2.js` del artefacto.

**Por carrera** (clave del artefacto → usar el slug equivalente de `cursadaCarreras.ts`):

| Carrera | Color |
|---|---|
| Administración Pública | `#2f61d6` (azul) |
| Políticas Culturales | `#1e8a7e` (aguamarina) |
| Análisis de Sistemas | `#1d7aa3` (petróleo) |
| Ciencia de Datos e IA | `#22a650` (verde) |
| Gestión Parlamentaria | `#0b2c5e` (marino) |
| Por defecto | `#4aa3d4` (celeste) |

**Por página** (encabezado, etiqueta y detalles):

| Página | Color |
|---|---|
| Instituto, Ingresantes, FAQ | `#2f61d6` |
| Carreras, Novedades, Búsqueda, Autoridades | `#1d7aa3` |
| Alumnos, Tutoría, Documentos | `#1e8a7e` |
| Docentes, Contacto, Privacidad | `#0b2c5e` |
| Por defecto | `#1d7aa3` |

**Por categoría de FAQ:** ingresantes `#2f61d6`, estudiantes (Alumnos) `#3d8fc4`, docentes
`#0b2c5e`, institucional `#1d7aa3`, contacto `#4aa3d4`.

**Líneas animadas** (para D2): versión clara con capas brisa `#cfe8f5`→`#8fd0f0`, fondo
`#8fd0f0`→`#c6e7f6`, medio `#4aa3d4`→`#2f61d6`, frente `#123d80`→`#1d7aa3` y luz `#2f9be0`.
Versión oscura con brisa `#1d7aa3`→`#2f61d6`, fondo `#2f61d6`→`#123d80`, medio
`#4aa3d4`→`#8fd0f0`, frente `#8fd0f0`→`#cfe8f5` y luz `#ffffff`.

## Referencias

IFTS N.º 12. (2026, 18 de noviembre). *IFTS N.º 12 · Vista previa v2* [Artefacto web,
versión `1795021175-002d`]. https://claude.ai/artifact/DtCfnn3GdmtYkCLbix8mPb

W3C. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*.
https://www.w3.org/TR/WCAG22/
