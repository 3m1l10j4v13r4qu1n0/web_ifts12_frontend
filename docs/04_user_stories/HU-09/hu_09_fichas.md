# HU-09: Fichas de integración y cierre

Fecha: 2026-11-26 · Estado: borrador

## Resumen

Fichas I1 a I8, más las subfichas I6-1 e I1b. I1 e I2 arman la rama de entrega en local; I3 la verifica
con el Backend; I4 es la coordinación con el profesor e Infra (sin código); I5 a I7 ocurren sobre
TEST. Ninguna ficha reescribe el código del profesor: si una prueba falla, se informa antes de
tocar nada.

**Prompt para OpenCode (una línea por ficha):**

> Implementá la ficha `<ID>` de `docs/04_user_stories/HU-09/hu_09_fichas.md`. Leé antes el README
> de la HU-09. Mostrame el plan y los comandos antes de ejecutar algo que cambie ramas o archivos.

## Calendario

| Fecha | Fichas |
|---|---|
| 26/11 – 27/11 | I1, I2, I3 |
| 27/11 – 30/11 | I4 (respuesta del profesor e Infra) |
| 30/11 – 2/12 | I1b (revisión del profesor del 28/11); despliegue en TEST (Infra); I5 |
| 3/12 – 16/12 | I6 (QA y correcciones), I7 (contenidos de Edith) |
| 17/12 – 19/12 | I8 (entrega) |

## Tablero

| ID | Ficha | Depende de | Estado |
|---|---|---|---|
| I1 | Rama de entrega con los 17 commits | — | hecha |
| I1b | Integración de la revisión del profesor del 28/11 (`d1954df`) | I6-1b | hecha |
| I2 | Documentación en un commit aparte | I1 | hecha |
| I3 | Verificación local con el Backend `ed66d37` | I1 | hecha |
| I4 | Acuerdo de despliegue con el profesor e Infra (0000112) | I3 | en curso, esperando el 0000112 |
| I5 | Correcciones de datos por el panel (AP, Apto Médico) | 0000112 | pendiente (0000113) |
| I6 | QA en TEST y correcciones | despliegue | pendiente |
| I6-1 | Espaciado de palabras en desplegables y títulos chicos | I3 | cerrada, mergeada |
| I7 | Contenidos de Edith (correcciones, preguntas por rol) | despliegue | pendiente |
| I8 | Entrega del 19/12 | I6, I7 | pendiente |

---

### I1 · Rama de entrega con los 17 commits

- **Objetivo:** una rama hija de la test del servidor con el código idéntico a `246f761`
  (CA-09-01, CA-09-02).
- **Antes:** árbol limpio; `spike/profesor-25nov` presente (bundle del 25/11);
  `git fetch infra` y confirmar que `infra/fix/integracion-test-20261031` sigue en `d1afcf8`. Si
  cambió, frenar y avisar.
- **Pasos:**
  ```bash
  git switch -c feature/administrable-20261125 infra/fix/integracion-test-20261031
  git cherry-pick -x c1c47fc..spike/profesor-25nov
  ```
  El `src` de `d1afcf8` es igual al de `c1c47fc`, así que no debería haber conflictos. Si aparece
  uno, `git cherry-pick --abort` y mostrarlo: no se resuelve sin revisión.
- **No usar** la rama local `fix/integracion-test-20261031` (`5fcafd4`): tiene commits que no están
  en el servidor (ver README). Tampoco se modifica.
- **Listo cuando:**
  - `git diff --stat spike/profesor-25nov HEAD -- . ':!docs' ':!inbox' ':!.opencode' ':!AGENTS.md'`
    sale vacío;
  - `git rev-list --count infra/fix/integracion-test-20261031..HEAD` da 17;
  - `git merge-base --is-ancestor infra/fix/integracion-test-20261031 HEAD` sale bien.
- **Fuera de alcance:** push, cambios en `src`.

### I1b · Integración de la revisión del profesor del 28/11

- **Objetivo:** llevar a la rama de entrega la revisión vigente del profesor (`d1954df`, rama
  `feature/revision-20261128`), conservando los cambios propios de I6-1/I6-1b. Pasa a ser la base
  de comparación de la HU (CA-09-01).
- **Antes:** árbol limpio sobre `feature/administrable-20261125` (incluido el commit del
  tablero); `frontend.bundle` verificado y punta traída como `spike/profesor-28nov`. La revisión
  desciende de `246f761` y agrega 4 commits (correcciones del 26/11, revisión del 28/11, panel
  vacío y carrusel con notas destacadas).
- **Pasos:**
  ```bash
  git switch -c fix/hu09-i1b-revision-28nov feature/administrable-20261125
  git cherry-pick -x 246f761..spike/profesor-28nov
  ```
  Si hay conflicto en `src/styles/diseno.css`, se muestra antes de resolver: queda el cambio del
  profesor y se reaplican `letter-spacing: normal` y `word-spacing: 0.1em` en las seis reglas de
  I6-1/I6-1b (`.h4`, `.q b`, `.fq > button, .fq > h3 > button`, `.cal .row b`, `.facts b`, `.dl b`).
  Si hay conflicto en cualquier otro archivo, `git cherry-pick --abort` y se informa sin resolver.
- **Control:** `git diff --stat spike/profesor-28nov HEAD -- . ':!docs' ':!inbox' ':!.opencode'
  ':!AGENTS.md' ':!documentacion'` debe mostrar solo `diseno.css` y el guard de espaciado.
  Verificación: biome, tsc, vitest (236 del profesor más el guard propio) y build.
- **Verificación local:** Backend `208e658` en una copia de trabajo fuera del repo, migraciones
  0001 a 0005 y la carga indicada en `GUIA_ACTUALIZAR_TEST.md` del 28/11. Lista de control §5 más:
  índice y cuerpo docente ocultos y visibles desde el panel, `/faq?publico=` filtrando,
  `/graduados` y `/egresados`, convenio UPCN en la portada, horario hasta las 21:30 y el espacio
  corregido en «Boleto estudiantil» con la tipografía real. Capturas de página completa a 1440 y
  375 px (con movimiento reducido y `document.fonts.ready`) en un tar.
- **Resultado (30/11):** 4 cherry-picks limpios (`31a0e3d`, `45fa0f8`, `4de74c6`, `23bbb4d`) y
  ningún conflicto. El control contra `d1954df` da solo `src/styles/diseno.css` (73 inserciones y
  5 borrados, I6-1/I6-1b) y `src/__tests__/espaciado-desplegables.test.ts`. Biome, tsc, build y
  245 pruebas (236 del profesor + 9 del guard) en verde. Verificación local con Backend `208e658`:
  lista de control §5 y pedidos extra del 28/11 OK; 22 capturas a 1440/375 px en
  `/tmp/opencode/i1b_capturas.tar.gz`. Detalle en `hu_09_pruebas.md` §4.
- **Listo cuando:** documentación actualizada en un commit (README con base `d1954df`, I1b en el
  tablero, matriz del 28/11 en Capa 1, bitácora y estado) y merge `--no-ff` a
  `feature/administrable-20261125`.
- **Fuera de alcance:** push, PR, tag y cambios en `main`/`develop`.

### I2 · Documentación en un commit aparte

- **Objetivo:** que la rama de entrega tenga la documentación vigente, sin tocar código.
- **Antes:** `git diff --stat d1afcf8 spike/profesor-25nov -- docs` debe salir vacío (el profesor no
  tocó `docs/`). Si no, mostrarlo y frenar.
- **Traer de `feature/hu-07-capa-decorativa`** (`git checkout feature/hu-07-capa-decorativa -- <ruta>`),
  que tiene también la documentación de la test local que no se subió:
  - `docs/01_global/`: `devolucion_edith_2026_11_25.md`, `propuesta_frontend_uxui_2026_11_25.md`,
    `acuerdo_reunion_2026_11_25.md`, `consolidacion_feedback_2026_11_26.md`.
  - `docs/02_technical/cruce_swagger_frontend_2026_11_18.md` y
    `docs/06_audits/audit_2026-11-18-artefacto-web.md`.
  - `docs/04_user_stories/HU-03/` a `HU-08/`, con una cita en bloque debajo del H1 de cada README:
    «Superada por el paquete del 25/11 (HU-09). Se conserva como referencia.».
  - `documentacion/referencia_visual_v3/README.md` y `api_congelada_v3.json` (las capturas no se
    versionan).
- **Además:** `docs/04_user_stories/HU-09/` (esta HU), `AGENTS.md` y `.opencode/` (salvo
  `.opencode/rules/capa-decorativa.md`), `documentacion/ux_ui/pack_insumos_crud_0000077.md`,
  `project_state` y bitácora.
- **No traer:** `.opencode/rules/capa-decorativa.md` (describe componentes que ya no existen),
  `scripts/paridad/`, `documentacion/referencia_visual_v2/`.
- **Listo cuando:** el commit solo toca `docs/`, `documentacion/`, `AGENTS.md` y `.opencode/`;
  `logsayer check` en verde.

### I3 · Verificación local con el Backend `ed66d37`

- **Objetivo:** CA-09-03, CA-09-04 y CA-09-05 en local.
- **Pasos:**
  1. `npm ci`, `npx biome check src`, `npx tsc -b`, `npx vitest run`, `npm run build`.
  2. Backend del paquete del 25/11 en una copia de trabajo fuera del repo, con la base del
     paquete, migraciones 0001 a 0004 y `cargar_contenido_edith`. CORS con los puertos que se
     usen para el Front. Sin credenciales en archivos ni en la salida.
  3. Lista de control de `GUIA_ACTUALIZAR_TEST.md` §3 (salud, `apispec` con 39 rutas y 101
     operaciones, 25 datos del sitio, barra azul, 7 trámites de Alumnos y 5 de Docentes,
     descargas, panel con los dos roles, consulta registrada).
  4. Capturas de página completa a 1440 y 375 px con `reducedMotion: 'reduce'`, esperando a que no
     quede ningún «Cargando», de las 12 páginas de la referencia v3.
- **Listo cuando:** informe con cada resultado; capturas en un tar para la revisión visual.

### I4 · Acuerdo de despliegue con el profesor e Infra

- **Ticket Mantis 0000112** (Infra, Jimena Obella): despliegue en TEST. Se actualiza con los commits
  de la revisión del 28/11: Back `208e658` y Front con la punta de
  `feature/administrable-20261125` después de la I1b (el SHA se completa al subir la rama). Estado:
  en curso, esperando el despliegue.
- **Objetivo:** acordar quién sube la rama. La guía de Infra funciona tal cual: la test del
  servidor (`d1afcf8`) tiene el mismo `src` que la base del profesor. Aplicar los parches o usar
  nuestra rama da el mismo código.
- **Sin código.** Mensaje con el resultado de I1, I1b, I2 e I3 y la propuesta de subir
  `feature/administrable-20261125` a `infra`, para que Infra la despliegue sin aplicar parches.
- **Listo cuando:** despliegue de Infra; push solo con esa aprobación (CA-09-06).

### I5 · Correcciones de datos por el panel

- **Ticket Mantis 0000113** (Análisis, Melina Gramajo), depende del 0000112: corregir la resolución
  de AP (RESOL-2026-286-GCABA-MEDGC, con el expediente EX-2025-42215383-GCABA-SSPIE como
  procedencia) y publicar el PDF del Apto Médico en Documentos, sección docentes. Estado: pendiente.
- Documento de AP: título con RESOL-2026-286-GCABA-MEDGC; el expediente
  EX-2025-42215383-GCABA-SSPIE como procedencia.
- Apto Médico: subir `fuentes/Turno_Apto_Medico_Docente.pdf` en Documentos, sección docentes, y
  ajustar el texto del trámite.
- Lo hace quien tenga el usuario del panel en TEST; Frontend verifica en el sitio.

### I6 · QA en TEST y correcciones

- Plan 04 del paquete del 18/11 y lista de control de la guía, sobre TEST.
- Cada falla se registra con versión, pasos, esperado, observado y evidencia. Si es de Frontend,
  ficha propia `I6-n` en rama hija de la de entrega. Si es de datos, va al panel.

### I6-1 · Espaciado de palabras en desplegables y títulos chicos

- **Objetivo:** con Plus Jakarta Sans real, recuperar el espacio entre palabras en los títulos
  chicos: «Boletoestudiantil» en Alumnos › Trámites y «¿Cómoaccedoal Campus Virtual?» en las
  preguntas. Aplica al acordeón de FAQ y a los trámites de Alumnos y Docentes.
- **Ramas:** `fix/hu09-i6-1-espaciado-desplegables` y su continuación
  `fix/hu09-i6-1b-espacio-palabras`, desde `feature/administrable-20261125`.
- **Cambio:** `letter-spacing: normal` en `.fq > button, .fq > h3 > button`, `.h4`, `.q b`,
  `.cal .row b`, `.facts b` y `.dl b`, más `word-spacing: 0.1em` en I6-1b. Los H1/H2 grandes
  conservan el negativo; `.yr h4` (20 px), `.lc b`, `.mmenu a` y los selectores sin render quedan
  afuera.
- **Medición del espacio en «Boleto estudiantil»:** 2,75 px a 375 y 2,7 px a 1440 al inicio;
  3,0 px tras I6-1 (ancho nativo del glifo, con `word-spacing: 0`) y 4,64 px a 375 / 4,89 px a
  1440 tras I6-1b (rango pedido: 4,5–5,5 px).
- **Enlace «Contacto» en Alumnos › Trámites:** con `document.fonts.ready` (63 caras, `loaded`), el
  `<a class="lnk">` tiene texto «Contacto», color `color(srgb 0.0869 0.3622 0.5364)`, 15 px,
  `opacity: 1`, `visibility: visible` y caja de 61×24 px. No se corrigió: no hay fallo de DOM ni
  de tipografía. Captura del renglón en `detalle-contacto-*.jpg`.
- **Listo cuando:** `npx biome check src`, `npx tsc -b`, `npx vitest run` (226 pruebas) y
  `npm run build` pasan; capturas antes/después de Inicio, Alumnos, FAQ y Docentes a 1440 y 375 px
  con todas las tipografías cargadas (`document.fonts.ready` + `check`) y `reducedMotion: 'reduce'`.
- **Evidencia:** `/tmp/opencode/i6_1b_antes_despues.tar.gz` (carpetas `antes/` y `despues/`). Merge
  `--no-ff` a la rama de entrega, sin push.

### I7 · Contenidos de Edith

- Documento de correcciones con capturas y preguntas por rol con egresados: se cargan desde el
  panel. Solo lo que no sea editable genera una ficha `I7-n`.

### I8 · Entrega del 19/12

- Rama, SHA, cambios por archivo (`git diff --stat` contra test), cómo levantarla, pruebas hechas
  y pruebas pendientes, lista de pendientes del instituto.
- `logsayer audit run --hu HU-09`.
