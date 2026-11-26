---
tags:
  - acuerdo
  - edith
  - minuta
  - alcance
  - referencia-visual
  - hu-09
---

# Acuerdo de la reunión del 25/11: minuta, artefacto acordado y propuesta

> Documento de Capa 1 — Especificación. Contrasta la minuta de la reunión del 25/11/2026 y el
> artefacto acordado (versión 2 del sitio) con la propuesta de Frontend y UX/UI del mismo día.
> Fija qué se toma como alcance para la HU-09 y qué queda por confirmar.

Fecha: 2026-11-26 · Estado: borrador

## Resumen

La reunión aprobó la línea de la propuesta: sin cuentas nuevas, información pública organizada
por públicos, Moodle para lo sensible, sin círculos flotantes, Tutoría fuera del menú y plan de
estudios primero en cada carrera. Cambian tres cosas respecto de lo propuesto: el horario visible
es solo el vespertino (18:30 a 22:30 h), no hay «Cómo Ingresar» en la barra superior, y los
textos y datos del sitio (dirección, horario, correos, enlaces, bajadas) pasan a editarse desde
el panel («Datos del sitio»). El artefacto acordado pasa a ser la **referencia visual v3** del
repo.

## Fuente

- Minuta de la reunión del 25/11/2026 (1 página).
- Artefacto acordado: «IFTS N°12 · Instituto de Formación Técnica Superior», slug
  `0742d659-8400-4352-b2aa-e2e6190cdc24`, versión `1795655404-8b69`. Incluye las respuestas de la
  base de desarrollo del 25/11 y capturas del panel (`panel.html`).
- Propuesta: `docs/01_global/propuesta_frontend_uxui_2026_11_25.md`.
- Pedidos: `docs/01_global/devolucion_edith_2026_11_25.md`.

## 1. Lo que dice la minuta

| Acuerdo | Detalle |
|---|---|
| Diseño y estructura | Se eliminan elementos distractores del carrusel; la oferta se organiza por roles de usuario; el sitio tiene información abierta y los trámites sensibles quedan en el campus. |
| Información por públicos | Organizada por público, **sin credenciales**; Moodle reservado para datos sensibles. |
| Elementos flotantes | Se eliminan los círculos flotantes y los logotipos redundantes del carrusel principal. |
| Menú y preguntas frecuentes | Tutoría sale del menú principal; las preguntas frecuentes se reorganizan por rol. |
| Plan de estudios | Primer elemento destacado dentro de cada carrera. |
| Horario de atención | Solo la franja vespertina: **18:30 a 22:30 h**. |

**Próximos pasos de la minuta:** Edith envía un documento de correcciones con capturas y textos
sugeridos; gestiona el correo oficial de Tutoría; envía las preguntas frecuentes clasificadas por
rol, con un apartado para egresados; se coordina una reunión con las autoridades para presentar
la segunda versión; se ajusta la interfaz (sin círculos ni logos duplicados).

## 2. Contraste por tema

| Tema | Propuesta del 25/11 | Minuta | Artefacto acordado | Para el repo |
|---|---|---|---|---|
| Acceso con usuario | Alternativa: sin cuentas; Moodle y SIU | Sin credenciales; Moodle para lo sensible | Alumnos y Docentes públicos, con accesos a Campus y SIU | ✅ Como la propuesta |
| Menú principal | Inicio, Institucional, Carreras, Novedades, FAQ, Contacto | Sin Tutoría | Igual a la propuesta; desplegables en Institucional y Carreras | ✅ |
| Barra superior | Alumnos, Docentes, Cómo Ingresar | — | Dirección, «Atención presencial: L a V · 18:30 a 22:30 h», Alumnos y Docentes | 🔄 **Sin «Cómo Ingresar»** |
| Página Ingresantes | Pasa a «Cómo Ingresar» | — | «Inscripción a las carreras» (`/ingresantes`), desde «Quiero inscribirme», el pie y el mapa del sitio | 🔄 Título nuevo, misma ruta |
| Tutoría | Desde Alumnos y el pie | Fuera del menú | Página con presentación e imagen; correo en Alumnos; también en Accesos rápidos y el pie | ✅ |
| Círculos | Eliminar | Eliminar | No hay esferas en ninguna página | ✅ |
| Líneas | Quietas | — | Quietas (no hay animación de líneas) | ✅ |
| Carrusel | — | Sin elementos distractores ni logos redundantes | Foto, etiqueta, título y controles | 🆕 Quitar logos del carrusel |
| Nombre | «IFTS N°12» en textos, «IFTS12» en la marca | — | Igual | ✅ |
| Horario | 10:00 a 12:30 y 18:30 a 21:00 en todo el sitio | **18:30 a 22:30 h** | «Lunes a viernes de 18:30 a 22:30 h» en barra, pie, Contacto y FAQ | 🔄 **Vale la minuta** |
| Pie | Sin formulario; «Atención presencial» | — | «Atención presencial», horario, correo «a confirmar»; sin formulario; columnas nuevas | ✅ |
| Transporte | Lista de Edith, sin subte B | — | **Agrega Subte B (Pueyrredón)** con una nota para combinar o caminar | ⚠️ A confirmar (ver §4) |
| Portada de Inicio | Título, bajada, botones y fotos | — | «Instituto de Formación Técnica Superior N°12», «Formación técnica superior, pública y de calidad.», «Ver carreras» y «Quiero inscribirme» | ✅ |
| Carreras en Inicio | «Contamos con cinco tecnicaturas…» | — | Título «Contamos con cinco tecnicaturas superiores» y la bajada; grilla 2 + 3 | ✅ |
| Orden de carreras | GP primero; el resto a confirmar | — | GP, AP, Políticas Culturales, AS, CDIA (campo `orden` de la API) | ✅ Lo define la API |
| Tarjetas de carrera | Sin número, «Más información», «Turno» | — | Igual; chips «Turno … · horario» y «Modalidad híbrida» (GP sin modalidad) | ✅ |
| Página Carreras | — | — | Suma la tabla «Turno, modalidad y horarios» | 🆕 |
| Ficha de carrera | «Plan de estudios» con plan y resolución | Plan de estudios primero | Plan de estudios primero; Presentación, Modalidad y horarios, Materias, Cuerpo docente; lateral con inscripción, consulta, índice y otras carreras | ✅ |
| Duración | Valor oficial de cada plan | — | Texto oficial por plan («3 años», «5 cuatrimestres»), sin convertir | ✅ |
| Institucional | Equipo pedagógico, Bedelía, Consejo; sin Nosotros | — | Siete apartados: Autoridades, Equipo pedagógico (Asesora, Tutora, JTP, ATP), Equipo de Bedelía, Consejo de Convivencia, Régimen de Estudios, Régimen de Convivencia, Enlaces de interés | ✅ |
| Alumnos | Calendario, Trámites (desplegables), FAQ | — | Calendario, Trámites (7 desplegables), FAQ «Todo sobre tu cursada», Contacto de Tutoría, Campus y SIU | ✅ |
| Docentes | Página informativa | — | Campus y SIU, «Apto Médico y otros trámites» (5 desplegables), Normativas y documentación | ✅ Más completo |
| FAQ por rol | — | Por rol, con egresados | Pestañas Todas, Alumnos, Ingresantes y un buscador; el panel ya tiene Docentes y Egresados | ✅ Las pestañas salen de los datos |
| Accesos de Inicio | Campus y SIU | — | «Accesos rápidos»: Campus, SIU, Calendario y mesas, Trámites, Tutoría | ✅ |
| Datos editables | Contenidos desde el panel | — | **«Datos del sitio»**: dirección, horario, correos, enlaces y bajadas se editan desde el panel (`/configuracion`) | 🆕 |
| Novedades por público | Criterio de publicación | Por públicos | Una sola página de Novedades | ✅ |

Referencias: ✅ coincide con la propuesta · 🔄 cambia respecto de la propuesta · 🆕 nuevo ·
⚠️ a confirmar.

## 3. Cambios en el contrato de la API

El artefacto trae las respuestas de la base de desarrollo del 25/11. Respecto de la
`api_congelada.json` de la HU-08:

| Recurso | Cambio |
|---|---|
| `/configuracion` | **Nuevo.** 25 claves por grupo (`contacto`, `enlaces`, `inicio`, `inscripcion`, `institucional`, `alumnos`, `docentes`, `tutoria`). Vacío = «a confirmar». |
| `/carreras` | Nuevo campo `orden` (GP = 1). `modalidad` nula en GP. |
| `/faqs` | Categorías nuevas: `tramites` (7) y `tramites_docentes` (5); el esquema admite además `egresados`, `institucional` y `contacto`. |
| `/personas` | Grupos nuevos: `equipo_pedagogico`, `jtp`, `atp`, `bedelia` y `consejo_convivencia` (vacío). |
| `/documentos` | Sección nueva: `tramites`. |

Hay que confirmarlo con Backend antes de tocar los mappers: el sitio descarta los valores que no
conoce (CA-08-02), así que un valor nuevo que no esté en las dos puntas desaparece sin error.

## 4. Lo que queda por confirmar

1. **Subte B.** El artefacto agrega «Pueyrredón (Línea B)». La lista validada por Edith (§11 del
   13/11) no la incluye, y la minuta no lo menciona. Hasta que se confirme, el repo sigue **sin
   subte B** (CA-08-14, ART-10).
2. **Textos finales.** Edith va a mandar un documento con capturas y textos sugeridos. Como los
   textos pasan a «Datos del sitio», la mayoría se cambia desde el panel sin tocar código.
3. **Preguntas por rol y egresados.** Las manda Edith; se cargan desde el panel. Las pestañas de
   FAQ ya se arman según las categorías que tengan preguntas.
4. **Correo de Tutoría**, **modalidad de Gestión Parlamentaria** y **Consejo de Convivencia
   vigente**: datos del instituto, quedan «a confirmar».
5. **Panel.** El artefacto muestra capturas del panel con «Datos del sitio» y «Consultas
   recibidas». Hay que relevar si esas pantallas ya existen en el código del repo o en el de
   Backend.

## 5. Reglas de negocio a actualizar

- **RN-07:** el horario de atención visible pasa a ser lunes a viernes de 18:30 a 22:30 h
  (minuta del 25/11).
- **RN-08:** la barra superior muestra Alumnos y Docentes; Campus, SIU y Preinscripción van en
  sus secciones, en Accesos rápidos y en el pie.
- **RN-01:** el Campus se ve desde Inicio (franja del campus y Accesos rápidos).

## 6. Próximo paso

1. Cargar en el repo la **referencia visual v3**: capturas del artefacto acordado a 1440 y 375 px
   y `api_congelada_v3.json`, con el mismo esquema que la v2.
2. Escribir la **HU-09** con sus fichas a partir de esta tabla, sobre los componentes ya portados
   en HU-07 y HU-08, con el calendario de la propuesta (pantallas congeladas el 9/12, entrega el
   19/12).
3. Pedir a Backend la confirmación del contrato de la sección 3 para el 30/11.

## Referencias

IFTS12. (2026, 25 de noviembre). *Minuta de la reunión 25-11*.

IFTS N°12. (2026, 25 de noviembre). *IFTS N°12 · Instituto de Formación Técnica Superior*
[Artefacto acordado, versión 1795655404-8b69].

IFTS12. (2026, 25 de noviembre). *Propuesta de Frontend y UX/UI ante los pedidos del 25/11*.
`docs/01_global/propuesta_frontend_uxui_2026_11_25.md`.
