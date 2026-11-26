---
tags:
  - consolidacion
  - feedback
  - profesor
  - edith
  - backend
  - qa
  - hu-09
---

# Consolidación del feedback al 26/11: paquete del 18/11 + reunión del 25/11

> Documento de Capa 1 — Especificación. Ordena el paquete de apoyo del profesor del 18/11
> (`IFTS12_Apoyo_Emilio_2026-11-18/`) contra lo decidido después: la reunión del 25/11, su
> minuta y el artefacto acordado (referencia visual v3). Dice qué sigue vigente, qué quedó
> superado, a quién le toca y qué va a la HU-09. No modifica el paquete.

Fecha: 2026-11-26 · Estado: borrador

## Resumen

El paquete del 18/11 sigue siendo válido en tres frentes: las **fuentes institucionales** (PDF de
resoluciones, Apto Médico, textos completos de Edith), las **verificaciones de Backend** (los
filtros y booleanos que sospechábamos rotos funcionan) y el **plan de pruebas** para QA. Lo que
quedó superado es la estructura del sitio: el menú de siete entradas y la v2 como referencia,
reemplazados por lo acordado el 25/11. De las 14 correcciones (F01–F14), el artefacto acordado ya
resuelve siete; quedan cuatro para la HU-09 y tres para otros equipos.

## 1. Cómo tratar el paquete

- **No editarlo ni moverlo.** Trae `SHA256SUMS`: es evidencia de lo revisado el 18/11. Se cita
  desde nuestros documentos; no se reescribe.
- **Los documentos `originales_emilio/` son copias de los nuestros** (`auditoria_artefacto_web_v1.md`
  y `cruce_swagger_frontend_2026_11_18.md`). Las respuestas del profesor se aplican en nuestros
  originales (sección 6), no en las copias.
- **Orden de precedencia de las fuentes**, de mayor a menor:
  1. Minuta del 25/11 y artefacto acordado (`acuerdo_reunion_2026_11_25.md`).
  2. «Modificaciones» de Edith del 25/11 (`devolucion_edith_2026_11_25.md`).
  3. Paquete del profesor del 18/11 y las precisiones del 16/11 que incluye.
  4. Devolución de Edith del 13/11 (`devolucion_edith_2026_11_13.md`).
  5. Documentos anteriores (contrato visual, auditorías de septiembre y octubre).

## 2. Correcciones F01–F14

| ID | Tema | Estado al 26/11 | Acción | Equipo |
|---|---|---|---|---|
| F01 | Resoluciones disponibles | ✅ El artefacto acordado publica planes y resoluciones como descargas. ⚠️ En el repo, CA-08-15 las bloquea con «PDF pendiente de validación institucional». | Cambiar CA-08-15: publicar las resoluciones con número verificado; dejar «a confirmar» solo la asignación a plan o cohorte. | Front (HU-09) · Análisis |
| F02 | Número de resolución de AP | ❌ El artefacto todavía dice «Plan 2025 (EX-2025-42215383-GCABA-SSPIE)». | El título del documento de AP pasa a RESOL-2026-286-GCABA-MEDGC; el expediente queda como procedencia. Es dato del panel. | Backend · Análisis |
| F03 | PDF del Apto Médico | ❌ Sigue anunciado como pendiente en el artefacto y en el repo, pero el PDF existe (`fuentes/Turno_Apto_Medico_Docente.pdf`). | Subirlo por el módulo de Documentos (sección docentes) y enlazarlo. Lo pendiente es solo la URL oficial de MiBA. | Análisis (carga) · Front (HU-09) |
| F04 | Constancia de examen | ✅ El artefacto restituye el circuito completo (Administración, firma docente, Recepción, 7 días hábiles). | Verificar que la carga en `/faqs` (categoría `tramites`) sea la misma. | Análisis · QA |
| F05 | Pase a otro IFTS | ✅ Restituido en Trámites. | Igual que F04. | Análisis · QA |
| F06 | CIPER | ✅ El artefacto dice «Visita CIPER». | Nada; las rutas de imagen siguen con «cipper». | — |
| F07 | Anclas del pie | ⚠️ El pie cambió en la reunión; hay que revisar las anclas nuevas (Calendario, Trámites, Tutoría). | Probar ancla, foco y recarga en la ficha de pie de la HU-09. | Front · QA |
| F08 | Dirección del pie | ✅ «Misiones 26, C1083 ABB, CABA» en el repo (B7) y en el artefacto. Pasa a «Datos del sitio». | Nada. | — |
| F09 | Privacidad | 🟡 El pie ya no tiene formulario: queda un solo formulario (Contacto) con la casilla. El texto sigue «pendiente de aprobación». | Texto aprobado o quitar la casilla: decide el instituto. | Análisis |
| F10 | Calendario | ✅ El artefacto dice «Calendario pendiente de confirmación». | Usar el mismo texto en el repo; Análisis ubica el archivo y el ciclo. | Front · Análisis |
| F11 | Contenidos administrables | ✅ Resuelto con «Datos del sitio» (`/configuracion`): textos, enlaces y contactos se editan desde el panel. Mostrar `fecha_actualizacion` de los documentos sigue pendiente. | Hook de configuración y fecha en las descargas (HU-09). | Front · Backend |
| F12 | Administración real | 🟡 El artefacto muestra capturas del panel con 15 módulos (los 13 + Datos del sitio + Consultas). No acredita login, permisos ni persistencia. | Integrar y probar en el entorno conectado (plan 04). | Back · Front · QA |
| F13 | Diseño | ✅ El diseño vigente es el del artefacto acordado (v3). | La HU-09 parte de lo portado en HU-07 y HU-08. | Front · UX/UI |
| F14 | Acceso a Administración | ✅ Botón discreto «Administración» en el pie (repo B7 y artefacto). | Nada. | — |

## 3. Hallazgos ART-01–ART-17

| ID | Estado al 26/11 |
|---|---|
| ART-01 Navegación | **Superado.** El menú de siete entradas pasó a seis más la barra superior (Alumnos, Docentes). |
| ART-02 Preinscripción | Abierto. El artefacto usa una URL de preinscripción que necesita fuente (RN-10). |
| ART-03 Apto Médico | Abierto: ver F03. |
| ART-04 Resoluciones | Parcial: ver F01 y F02. |
| ART-05 PDFs relativos | El artefacto incluye los PDF; en la aplicación integrada se suben por el panel. QA recorre las descargas. |
| ART-06 Telón | Abierto para QA (primera carga, salto, movimiento reducido). |
| ART-07 H1 | Abierto: se mide en el cierre de la HU-09 (48 px o menos en escritorio, 32 px o menos a 375). |
| ART-08 Tipografías | Cerrado por decisión: tres familias, las del diseño elegido. |
| ART-09 Temas de Alumnos | Resuelto en Trámites (F04, F05); faltan los correos de Bedelía. |
| ART-10 Textos sin fuente | **Sigue abierto.** El artefacto vuelve a agregar el subte B con indicaciones para caminar o combinar, sin fuente. El repo sigue sin subte B. |
| ART-11 Rutas SIU | Abierto (dato del instituto). |
| ART-12 Punto final en URL SIU | La URL del artefacto no tiene el punto; queda en la regresión de QA. |
| ART-13 Nombres | Abierto para Sabaz, Ezcurra y Derderián. ⚠️ Muciaccia figura como «Secretario Académico» sin «(Turno Noche)», que fue la precisión del 16/11. |
| ART-14 Carrera inexistente | Abierto para QA. |
| ART-15 Panel Carreras | Abierto para QA en la aplicación conectada. |
| ART-16 Acceso Administración | Cerrado (F14). |
| ART-17 Becas | **Cerrado por la reunión:** Becas, Boleto y Título quedan como trámites en Alumnos. |

## 4. Backend: lo que cambia en nuestra documentación

| Punto | Lo que dice el paquete | Qué hacemos |
|---|---|---|
| SW-01 y SW-02 | `/documentos` y `/cuerpo-docente` **sí** filtran (probado). | Marcarlos como no reproducidos en el cruce de Swagger. El filtro defensivo de la HU-08 queda: no molesta y protege ante otro servidor. |
| SW-03 | `destacado` sale siempre booleano. | Igual: no reproducido; la tolerancia del esquema queda. |
| SW-04 | Los valores permitidos existen en el código; `estudiantes` no se renombra. | Sin cambios: la etiqueta visible es «Alumnos». |
| SW-05 | Contacto guarda y no envía correo; el asunto va dentro del mensaje. | Coincide con el repo. El mensaje de confirmación no puede prometer respuesta por correo. |
| BE-S01 a BE-S13 | Errores del generador de Swagger, no de las operaciones. | Son de Backend. Front no inventa campos a partir del Swagger: usa las respuestas reales (`api_congelada_v3.json`). |
| Contrato nuevo del 25/11 | — | `/configuracion`, `orden` en carreras, categorías `tramites` y `tramites_docentes`, grupos nuevos de personas y sección `tramites`: Backend tiene que confirmarlos y documentarlos en su fuente (ver `acuerdo_reunion_2026_11_25.md` §3). |

## 5. Pendientes del instituto (lista de Análisis actualizada)

Ya **no** se piden (están en `fuentes/` o se decidieron el 25/11): el PDF del Apto Médico, las
resoluciones de AS, CDIA, AP, Cultura y GP, los requisitos de preinscripción, el horario (18:30 a
22:30 h) y la decisión sobre Becas, Boleto y Título.

Siguen pendientes:

1. Correo de Tutoría (Edith lo gestiona, minuta del 25/11).
2. Preguntas frecuentes por rol, con egresados (Edith las envía).
3. Documento de correcciones con capturas y textos sugeridos (Edith).
4. Calendario académico: ubicación y ciclo del archivo que está en Drive.
5. Archivo de constancia de examen; formulario y correo para pases; cinco correos de Bedelía.
6. Rutas del SIU (materias, finales, constancia regular).
7. URL oficial de preinscripción e instructivo; URL oficial de MiBA.
8. Circuito del formulario de contacto (destinatario, responsable, plazo) y texto de privacidad.
9. Modalidad de Gestión Parlamentaria; duración de Políticas Culturales.
10. Nóminas de CDIA y GP; nombres a confirmar (Sabaz, Ezcurra, Derderián).
11. Integrantes vigentes del Consejo de Convivencia y del Equipo pedagógico.
12. Fuente para las indicaciones de transporte (subte B) antes de publicarlas.

## 6. Documentos del repo a actualizar

| Documento | Cambio |
|---|---|
| `docs/02_technical/cruce_swagger_frontend_2026_11_18.md` | SW-01, SW-02 y SW-03 como no reproducidos, citando `02_BACKEND_HALLAZGOS_VERIFICADOS.md`. |
| `docs/06_audits/audit_2026-11-18-artefacto-web.md` | Estado de cada ART según la sección 3. |
| `docs/04_user_stories/HU-08/README.md` | CA-08-15: las resoluciones con número verificado se publican (F01). CA-08-14 sin cambios (subte B). |
| `docs/01_global/reglas_negocio.md` | RN-01, RN-07 y RN-08 según el acuerdo del 25/11. |
| `docs/01_global/devolucion_edith_2026_11_13.md` | Nota al inicio: superado en estructura por el 25/11; vale como fuente de textos. |
| `docs/project_state.md` | Referencia visual v3 vigente; HU-09 en preparación. |

## 7. Entrega: lo que pide el profesor

El paquete pide entregar **rama nueva, SHA, lista de cambios por archivo, cómo levantarla y
pruebas hechas separadas de las pendientes**, sin tocar `main` ni `develop`. Además ubica el
Frontend de los alumnos en `feature/edith-integral-20261113` (SHA `94667d1`). Antes de la HU-09
hay que confirmar que nuestra rama de trabajo contiene ese commit; si no, la entrega no se puede
integrar con el resto de los equipos.

Comprobación para OpenCode (solo lectura):

```bash
git branch -a --contains 94667d1a47c9daafb6afb822f926160ee678a619
git merge-base --is-ancestor 94667d1a feature/hu-07-capa-decorativa && echo contiene || echo no-contiene
git log --oneline -1 fix/integracion-test-20261031
```

## Referencias

IFTS12. (2026, 18 de noviembre). *Material de apoyo para Emilio y Frontend*.
`IFTS12_Apoyo_Emilio_2026-11-18/`.

IFTS12. (2026, 26 de noviembre). *Acuerdo de la reunión del 25/11*.
`docs/01_global/acuerdo_reunion_2026_11_25.md`.

IFTS12. (2026, 25 de noviembre). *Minuta de la reunión 25-11*.
