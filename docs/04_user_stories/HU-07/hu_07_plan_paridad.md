# HU-07: Plan de paridad con el artefacto (fixes F1–F13)

Fecha: 2026-11-20 · Estado: borrador

## Resumen

D1–D6 se cerraron con `lint`, `build` y 395 tests en verde y con las medidas del contrato
cumplidas (H1, 44 px, pie de 12 px, sin desborde). Pero el sitio **no se parece al
artefacto**: tiene la paleta y las tipografías, y la estructura de las pantallas sigue siendo
la de antes. Este documento explica por qué, registra los dos fixes ya hechos (F1 y F2) y
deja las fichas F3–F13 para OpenCode.

Se comparó el repo (`feature/hu-07-capa-decorativa`, `d63e443`) contra el artefacto
(`1795021175-002d`) **con los mismos datos**: el build del repo se sirvió con las respuestas
de API que el artefacto traía congeladas, y se capturaron las 14 rutas a 1440 y 375 px con
«reducir movimiento». Las herramientas quedan en `scripts/paridad/`.

## 1. Revisión por fase

| Fase | Qué se hizo | Estado frente al artefacto |
|---|---|---|
| D1 Fundaciones | Paleta, tipografías propias, radios, sombras, «reducir movimiento», color por carrera y por página | ✅ Bien. Las tres familias cargan y el H1 mide lo mismo que en el artefacto (48 / 32 px). |
| D2 Piezas | Esferas, líneas, anillo, título revelado, aparición al scroll, badge, botón | 🟡 Construidas y con tests, pero **casi sin usar**: `TituloRevelado` y `AnilloDecorativo` no los usa nadie, las líneas solo están en el pie y las esferas solo dentro del carrusel. |
| D3 Header y pie | Piel de vidrio, pestañas, desplegable, menú móvil, buscador flotante, pie, mapa | ❌ Header con la estructura vieja (buscador como campo, menú en segunda fila, hamburguesa también en escritorio). Pie distinto: sin el bloque «Vení al 12», sin colectivos ni subte, y el mapa es una grilla genérica. **Header corregido en F2.** |
| D4 Inicio | Portada, accesos, tarjetas, franja del campus, telón | ❌ Portada sin etiqueta, chips, botones, líneas ni esferas. Accesos, tarjetas de carrera, «Todo a un clic» y FAQ con la maqueta vieja recoloreada. El telón sí está. |
| D5 Páginas internas | Encabezado, Instituto, Alumnos, ficha, FAQ, Tutoría, Docentes, Contacto, Novedades, tablas | ❌ Encabezado de página sin líneas ni esferas. Ficha con tabla de datos y tabla de materias, no la grilla de datos y las tarjetas por año. Instituto con la estructura vieja (Historia, Bedelía por año). |
| D6 Cierre | Mediciones de contrato | 🟡 Midió números (H1, 44 px, 12 px) pero **no comparó capturas lado a lado** (CA-07-12): por eso no detectó las diferencias. |

## 2. Causas raíz

1. **Las fichas daban el CSS, no el marcado.** La referencia `css/` trae reglas como
   `.hero .chips` o `.cc .idx`, pero no dice qué elementos hay ni en qué orden. OpenCode
   recoloreó los componentes existentes en vez de reconstruir la estructura. Ahora el
   marcado está en `documentacion/referencia_visual_v2/jsx/`.
2. **Unas 3.000 líneas de CSS fuera de `@layer`.** Las reglas sin capa pisan a las
   utilidades de Tailwind (`hidden`, `md:block`, `md:hidden`), así que los cambios por
   breakpoint no funcionaban. **Corregido en F1.**
3. **CA-07-01 («texto idéntico») y tests que fijan el texto exacto** obligaban a conservar la
   estructura vieja. Con esa regla la paridad era imposible: el artefacto cambia etiquetas de
   la piel («IFTS 12», «Lo que más se busca», «Todo a un clic», «Vení al 12»).
4. **El artefacto tiene contenido y datos que el repo no tiene.** Usa cinco recursos de API
   que el repo no consume (`/faqs`, `/personas`, `/documentos`, `/calendario`,
   `/cuerpo-docente`) y el contenido de la devolución de Edith para Instituto, Alumnos,
   Docentes (Apto Médico) y el pie (colectivos y subte). Eso no es piel: va a la HU-08
   propuesta en §5.
5. **El cierre no tenía una comparación visual.** Ahora `scripts/paridad/` genera una página
   con el artefacto y el repo lado a lado.

## 3. Decisiones

| # | Decisión | Estado |
|---|---|---|
| P1 | **Enmienda de CA-07-01.** La piel puede usar los textos de interfaz del artefacto (títulos de sección, etiquetas, botones, marca). Los **datos institucionales** siguen las RN-10 y RN-11: URLs, nombres, correos y fechas solo con fuente. | Decisión del usuario (20/11/2026). |
| P2 | **Contenido nuevo fuera de la HU-07.** Lo que depende de los cinco recursos de §2.4 o de contenido de Edith que el repo no tiene va en la **HU-08** (`docs/04_user_stories/HU-08/`). Las páginas afectadas se arman una sola vez, con contenido y diseño juntos, en sus fichas B1–B8. | Decisión del usuario (20/11/2026). |
| P3 | La decisión 7 de D0.1 (sin insignia UPCN en la portada) **se mantiene**; la portada sigue sin la insignia. La decisión 5 **se aclara el 20/11**: «sin ondas» alcanza solo al borde inferior del telón y a la onda al pie de las tarjetas de carrera (siguen como líneas rectas). Las líneas finas onduladas del encabezado y del pie son diseño aprobado y se reproducen en F3 desde `jsx/01b_lineas_y_destacados.js`; ya no son una diferencia aceptada. | Vigente, aclarada el 20/11/2026. |

## 4. Fixes

### Hechos (ramas listas para revisar)

| Fix | Rama | Qué cambia | Verificación |
|---|---|---|---|
| — | `chore/hu07-paridad-herramientas` (desde `feature/hu-07-capa-decorativa`) | Marcado de referencia (`documentacion/referencia_visual_v2/jsx/`), respuestas de API congeladas (`api_congelada.json`), `scripts/paridad/` y este plan. Sin cambios en `src/`. | Probado contra el build del repo. |
| F1 | `fix/hu07-f1-capas-css` (desde `feature/hu-07-capa-decorativa`) | Toda la capa decorativa dentro de `@layer components`; el color de los títulos pasa a `@layer base`. | 395 tests en verde. La hamburguesa ya no aparece en escritorio. |
| F2 | `fix/hu07-f2-header` (desde F1) | Header con la estructura del artefacto: barra superior con íconos, una sola fila con marca, pestañas, desplegables de Carreras (API) e Instituto, botón Buscar que abre la ventana flotante y hamburguesa solo debajo de 1024 px. Se quitan 32 reglas viejas sin uso. | 400 tests en verde; captura a 1440, 1024, 768 y 375 px igual al artefacto (Campus y SIU atenuados por RN-10). |

**Orden de merge** en `feature/hu-07-capa-decorativa`: `docs/hu-08-contenidos-api` (contiene
las herramientas y la especificación de la HU-08) → `fix/hu07-f2-header` (contiene F1).

### Fichas para OpenCode (F3–F13)

> **Actualización 20/11/2026 (decisión P2):** la FAQ de F7, F8, F11, F12 y el cuerpo docente de F10
> **pasan a la HU-08** (fichas B1–B8 de `docs/04_user_stories/HU-08/hu_08_fichas.md`), para no
> diseñar dos veces las páginas que cambian de contenido. Siguen en esta HU: **F3, F4, F5, F6,
> F7 (solo «Todo a un clic»), F9, F10 (sin cuerpo docente) y F13**. El orden de trabajo conjunto está en la HU-08.

Cada ficha es una rama `fix/hu07-f<n>-<tema>` desde `feature/hu-07-capa-decorativa` con F1 y
F2 ya integrados. Para todas valen la regla `.opencode/rules/capa-decorativa.md` (incluido
el §10 nuevo) y este procedimiento:

1. Leer el **JSX** de referencia indicado y el CSS del mismo componente.
2. Reescribir la **estructura** del componente del repo siguiendo el JSX (elementos, orden y
   clases), con datos del repo e íconos de `lucide-react`. No recolorear lo viejo.
3. El CSS nuevo va dentro de `@layer components`. Se borran las reglas que quedan sin uso.
4. Ajustar los tests a la estructura nueva (P1). No borrar tests de comportamiento (teclado,
   foco, estados de carga y error, RN-10).
5. **Listo cuando** `scripts/paridad/` muestra la ruta igual al artefacto a 1440 y 375 px,
   salvo las diferencias de P2 y P3, y siguen en verde `lint`, `build` y `test`.

**Prompt para OpenCode:**

> Implementá la ficha `F<n>` de `docs/04_user_stories/HU-07/hu_07_plan_paridad.md`
> respetando `.opencode/rules/capa-decorativa.md`. Antes de escribir código, mostrame qué
> elementos del JSX de referencia vas a reproducir y en qué componentes.

| Ficha | Pantalla | JSX de referencia | CSS de referencia | Datos en el repo | Rutas a comparar | Estado |
|---|---|---|---|---|---|---|
| F3 | Encabezado de página interno: migas, etiqueta, título, bajada, **líneas** abajo y **esferas** a la derecha | `01_piezas_compartidas.js` → `fv`, `nv`, `U_`/`H_` | `05_paginas_internas.css` (`.phero`), `12_lineas_y_esferas.css` | `EncabezadoPagina`; esferas con destino fijo (decisión 6) | 02, 03, 06–13 | — |
| F4 | Portada de Inicio: etiqueta «Ministerio de Educación · GCBA», título con «N.º 12» en degradé, bajada, chips (cantidad de carreras y turnos), botones «Conocé las carreras» y «Quiero inscribirme», carrusel con barras arriba y controles abajo a la derecha, esferas y líneas | `07_inicio.js` → `ES` (hasta `campus`) y `SS` | `04_inicio.css` (`.hero`, `.feat`, `.fs`, `.fbar`, `.fnav`) + `90_` | `useCarreras` (cantidad), `cursadaCarreras.ts` (turnos), slider de la API | 01 | en pausa (pedidos del 25/11 a confirmar en la reunión) |
| F5 | Inicio: franja del campus, «Lo que más se busca» (tarjetas con ícono, título, texto y enlace) y «Novedades del último mes» con su vacío | `07_inicio.js` → `ES` (`campus`, primer `sec`), `01_piezas` → `gv`, `Cv`, `yv` | `04_inicio.css` (`.campus`, `.cards`, `.card`), `00_` (`.shead`, `.h2 em`) | `AccesosDestacados`, `FranjaCampus`, `useNovedades` | 01 | en pausa (pedidos del 25/11 a confirmar en la reunión) |
| F6 | Inicio y Carreras: tarjetas de carrera con ícono, número contorneado, «Tecnicatura superior en», nombre, descripción, turno y «Ver carrera»; grilla 2 + 3 | `07_inicio.js` → `iS`; `08_carreras_y_ficha.js` → `sS` | `04_inicio.css` (`.cgrid`, `.cc`) | `CardCarrera`, `colorDeCarrera`, `cursadaCarreras.ts`; líneas en lugar de onda (P3) | 01, 03 | en pausa (pedidos del 25/11 a confirmar en la reunión) |
| F7 | Inicio: «Todo a un clic» (accesos con ícono de color). La FAQ de Inicio («Respuestas sobre ingreso, cursada y trámites») pasa a HU-08 B1 | `07_inicio.js` → `oS`, resto de `ES`; `09_faq.js` → `dS` | `04_inicio.css` (`.quick`, `.q`), `06_faq.css` | `AccesosRapidos`, `FaqAcordeon`, `mockFaqs` | 01 | en pausa (pedidos del 25/11 a confirmar en la reunión) |
| ~~F8~~ → HU-08 B7 | Pie: «Vení al 12» con dirección, horario y correo; colectivos y subte; mapa SVG del barrio; columnas; formulario; logos, «Administración» y leyenda | `05_pie.js` → `tb`; `03_mapa_del_barrio.js` → `uy` | `09_pie_y_mapa.css` | `Footer`, `MapaBarrio`, `FormularioConsulta`. Las líneas de colectivo y el subte son contenido de la devolución de Edith §11: constante con fuente, sin subte B (ART-10) | todas | derivada a HU-08 |
| F9 | Ficha de carrera, parte 1: portada con ícono y «Carrera 0N», chips; grilla de datos (`.facts`); secciones numeradas; lateral oscuro «¿Querés inscribirte?» | `08_carreras_y_ficha.js` → `nS`, `tS` | `07_ficha_carrera_y_calendario.css` | `CarreraDetallePage`, `cursadaCarreras.ts`, datos del plan | 04, 05 | en pausa (pedidos del 25/11 a confirmar en la reunión) |
| F10 | Ficha de carrera, parte 2 (el cuerpo docente pasa a HU-08 B6): plan en tarjetas por año y cuatrimestre (o por área), descargas, «Otras carreras» con color | `08_carreras_y_ficha.js` → `Jx`, `Yx`, `Kx`, `_v` | `07_ficha_carrera_y_calendario.css` (`.plan`, `.yr`, `.mat`, `.dl`) | `obtenerPlanPublico` (ya existe en `contenido.service.ts`). Cuerpo docente: HU-08 | 04, 05 | en pausa (pedidos del 25/11 a confirmar en la reunión) |
| ~~F11~~ → HU-08 B2, B3 y B4 | Instituto, Alumnos e Ingresantes: menú secundario fijo, bloques con lateral, tarjetas, tarjetas oscuras de conducción, calendario | `14_instituto.js`, `12_alumnos.js`, `13_ingresantes.js`; `01_piezas` → `pv`, `hv`, `mv` | `05_paginas_internas.css`, `07_` (`.cal`) | Páginas actuales; lo que necesite `/personas`, `/documentos` o `/calendario` queda con mensaje de proceso (P2) | 02, 06, 07 | derivada a HU-08 |
| ~~F12~~ → HU-08 B1, B5, B7 y B8 | FAQ, Tutoría, Docentes y Contacto | `09_faq.js` → `bS`; `16_tutoria.js`; `11_docentes.js`; `10_contacto.js` | `06_faq.css`, `08_tutoria_y_docentes.css`, `10_` | Páginas actuales; FAQ desde `mockFaqs` hasta la HU-08 | 08, 09, 11, 12 | derivada a HU-08 |
| F13 | Novedades, nota, búsqueda, 404 y cierre: comparación de las 14 rutas a 1440, 768 y 375 px, mediciones, limpieza de CSS y piezas sin uso | `15_novedades_y_nota.js`, `17_busqueda_404_privacidad.js` | `10_estados_formularios_tablas.css` | — | todas | en pausa (pedidos del 25/11 a confirmar en la reunión) |

> **Pausa 25/11/2026:** F4, F5, F6, F7, F9, F10 y F13 quedan **en pausa**, no canceladas, por
> pedidos del 25/11 a confirmar en la reunión. Detalle en
> `docs/01_global/devolucion_edith_2026_11_25.md`.

## 5. HU-08 propuesta: contenidos institucionales desde la API

Lo que el artefacto muestra y el repo no puede mostrar con piel sola. Fuente técnica:
`docs/02_technical/cruce_swagger_frontend_2026_11_18.md` (los cinco recursos existen en el
swagger del 16/11).

| Recurso | Pantallas | Qué agrega |
|---|---|---|
| `GET /faqs` | Inicio, Ingresantes, Alumnos, FAQ, buscador | Las 20 preguntas con respuesta de Edith, en lugar de `mockFaqs` |
| `GET /personas` | Instituto | Equipo de conducción y plantel administrativo (ART-13: unificar nombres antes) |
| `GET /documentos` | Instituto, fichas, Docentes, Ingresantes, Alumnos | Normativa, resoluciones y planes en PDF (solo validados: CA-06-06) |
| `GET /calendario` | Alumnos, Inicio | Calendario con mesas destacadas (CA-05-10) |
| `GET /cuerpo-docente` | Fichas de carrera | Docentes por carrera y materia |

También entran en la HU-08 los contenidos de la devolución de Edith que el artefacto ya
muestra: Instituto en cinco subapartados (Mapa V3 §3), Apto Médico en Docentes (ART-03) y
los temas que faltan en Alumnos (ART-09). Se especifica con el formato de HU-03 a HU-06.

## Referencias

IFTS N.º 12. (2026, 18 de noviembre). *IFTS N.º 12 · Vista previa v2* [Artefacto web,
versión `1795021175-002d`]. https://claude.ai/artifact/DtCfnn3GdmtYkCLbix8mPb

IFTS N.º 12. (2026, 18 de noviembre). *Cruce del swagger con el frontend*.
`docs/02_technical/cruce_swagger_frontend_2026_11_18.md`.

IFTS N.º 12. (2026, 18 de noviembre). *Auditoría del artefacto web (v1)*.
`docs/06_audits/audit_2026-11-18-artefacto-web.md`.
