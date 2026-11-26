---
tags:
  - propuesta
  - edith
  - alcance
  - navegacion
  - ui
  - plan
  - entrega
---

# Propuesta de Frontend y UX/UI ante los pedidos del 25/11

> Documento de Capa 1 — Especificación. Propuesta de los equipos de Frontend y UX/UI para
> incorporar los pedidos de Edith del 25/11/2026 dentro del plazo de entrega (tres semanas,
> entrega final el 19/12/2026), conservando el sitio que ya está construido. Es una propuesta
> para acordar en la reunión: no aprueba tareas por sí sola.

Fecha: 2026-11-25 · Estado: borrador (para presentar en la reunión de las 19:00)

## Resumen

Proponemos aceptar casi todos los pedidos de navegación, textos y diseño, porque se resuelven
sobre las pantallas que ya existen: cambian menús, títulos, el orden de algunos bloques y se
quitan elementos. Para los tres pedidos que exigen construir algo nuevo (acceso con usuario,
comunicación separada por público y trámites como sección nueva) proponemos una alternativa que
da el mismo resultado para el usuario con lo que ya tenemos. Así el sitio llega completo y
probado a la entrega del 19/12, en lugar de llegar con partes nuevas a medio hacer. Con tres
semanas, el trabajo de pantallas termina el 9/12; desde el 10/12 solo hay pruebas, correcciones
y publicación.

## Fuente

- «Modificaciones» (Edith, 25/11/2026) y la guía de la reunión del 25/11/2026.
- Registro de los pedidos y su impacto: `docs/01_global/devolucion_edith_2026_11_25.md`.
- Procedencia: copiado el 26/11/2026 desde
  `/home/emi/Documents/repos_github/plan_frontend_ifts12/propuesta_frontend_uxui_2026_11_25.md`
  (repo vecino; no está en `feature/hu-07-capa-decorativa` ni en `inbox/referencia_visual_v3.tar.gz`).

## Parte 1 · Propuesta para Edith

### Criterio

1. **El sitio que ya existe se mantiene.** Colores, tipografías, encabezado, tarjetas, pie,
   mapa, preguntas frecuentes y la conexión con el panel de administración siguen igual. Lo
   que cambia son menús, textos, orden de los bloques y elementos que se quitan.
2. **Lo que se ve, se publica desde el panel.** Los datos nuevos (equipo pedagógico, consejo,
   trámites, preguntas) se cargan con las mismas herramientas de administración que ya existen.
3. **Lo personal, en los sistemas que ya existen.** Las gestiones de cada alumno siguen en SIU
   Guaraní y la comunicación de los cursos en el Campus (Moodle). La web orienta y enlaza.
4. **Desde el 10/12, sin cambios nuevos:** solo pruebas, correcciones y publicación. Lo que no
   esté listo el 9/12 pasa a la segunda etapa.

### Qué proponemos para cada pedido

| Pedido | Propuesta | Esfuerzo |
|---|---|---|
| Menú principal: Inicio, Institucional, Carreras, Novedades, Preguntas Frecuentes, Contacto | **Sí**, en ese orden, en computadora y celular. | Bajo |
| Menú secundario: Alumnos, Docentes, Cómo Ingresar | **Sí**, en la barra superior. «Ingresantes» pasa a llamarse «Cómo Ingresar». | Bajo |
| Dónde quedan Campus, SIU y Preinscripción (hoy en la barra superior) | Campus y SIU dentro de Alumnos y Docentes, en los accesos de Inicio y en el pie. Preinscripción dentro de Cómo Ingresar y en el pie. | Bajo |
| Tutoría fuera del menú principal | Se llega desde Alumnos y desde el pie. | Bajo |
| Eliminar los círculos animados | **Sí**, se quitan de todas las portadas. | Bajo |
| Quitar la animación de las ondas | **Sí**, las líneas quedan quietas (forman parte de la identidad del sitio). | Bajo |
| Sacar los números de las carreras | **Sí**. | Bajo |
| Gestión Parlamentaria primero | **Sí**. Pedimos confirmar el orden de las otras cuatro; si no hay preferencia, alfabético. | Bajo |
| Quitar del pie el formulario «¿Tenés dudas? Escribinos» | **Sí**. El formulario sigue en Contacto. | Bajo |
| «Vení al 12» → «Atención presencial: de 10:00 a 12:30 y de 18:30 a 21:00» | **Sí**, y el mismo horario en todo el sitio (barra superior, Contacto), para no mostrar dos horarios distintos. | Bajo |
| Inicio: sin «en el corazón de la ciudad», sin «5 tecnicaturas» ni turnos en la portada | **Sí**. La portada queda con título, bajada, botones y fotos. | Bajo |
| Nombre del instituto | **«IFTS N°12»** en títulos y textos, e **«IFTS12»** en la marca del encabezado (como en el logo). | Bajo |
| «Turno» antes de Matutino o Vespertino | **Sí**, en tarjetas, menú de Carreras y fichas. | Bajo |
| Modalidad híbrida | **Sí**, en las carreras en las que esté confirmada (falta confirmar Gestión Parlamentaria). | Bajo |
| «Contamos con cinco tecnicaturas superiores…» | **Sí**, como título de la sección de carreras en Inicio y bajada de la página Carreras. | Bajo |
| «Ver carrera» → «Más información» | **Sí**. | Bajo |
| «Resolución» → «Plan de estudios», con el plan y la resolución adentro | **Sí**, un solo bloque con los dos documentos. | Bajo |
| Duración en cuatrimestres | **Sí**, con el valor oficial de cada plan cargado en el panel (no se convierte de años automáticamente). | Bajo (dato) |
| «Plantel administrativo» → «Equipo pedagógico» (Asesora Pedagógica, Tutora, JTP, Ayudantes) y «Equipo de Bedelía» por apellido | **Sí**. Se cargan desde el panel; la página muestra cada grupo en ese orden. | Medio |
| Miembros del Consejo de Convivencia | **Sí**, en Institucional, cuando se confirme la composición vigente (la resolución vence en julio de 2026). Sin DNI. | Medio |
| Sacar Historia, Misión y Rol en el Sistema | **Sí**. Si el apartado «Nosotros» queda vacío, se quita del menú de Institucional. | Bajo |
| Alumnos: Calendario académico, Trámites, Preguntas frecuentes | **Sí**, en ese orden. «Otros trámites» pasa a «Trámites». | Bajo |
| Trámites: constancias de examen y de alumno regular, pases, equivalencias, becas, boleto, título | **Alternativa:** cada trámite como un desplegable (igual que las preguntas frecuentes), cargado desde el panel, con sus documentos para descargar. No hace falta una sección nueva. | Medio |
| Nueva pregunta sobre promoción | **Sí**, se carga desde el panel. | Bajo (dato) |
| Tutoría: pública solo la explicación, el correo en Alumnos | **Sí**. En Tutoría queda la presentación del espacio; en Alumnos, solo el correo institucional de Tutoría (sin datos personales). Aclaración: Alumnos es pública, así que el correo sigue siendo visible; si se quiere reservarlo, va al Campus. | Bajo |
| Alumnos y Docentes con usuario y contraseña | **Alternativa:** Alumnos y Docentes siguen siendo páginas informativas públicas (calendario, trámites, instructivos). Lo personal y lo interno se hace con las cuentas que ya tienen: SIU para las gestiones y el Campus para los cursos y avisos. Un acceso nuevo implica cuentas, recuperación de claves y permisos en el servidor y en los archivos: no entra en tres semanas sin poner en riesgo el resto. | — |
| Dos niveles de comunicación | **Alternativa:** Novedades (página e Inicio) queda para el público general: avisos transversales, eventos, actividades. Los avisos académicos internos se publican en el Campus, que ya avisa a quienes están inscriptos. Es un criterio de publicación: no requiere cambios en el sitio. | Ninguno |

### Qué queda para una segunda etapa

- Área privada con usuario para Alumnos y Docentes.
- Separar las novedades en dos secciones distintas, o etiquetarlas como «General» o
  «Académica».
- Lo que ya estaba pendiente: eventos de Tutoría, bandeja de consultas del formulario.

### Lo que necesitamos del instituto antes del 4/12

1. Orden de las cinco carreras.
2. Duración oficial de cada plan en cuatrimestres (falta Políticas Culturales).
3. Si la modalidad híbrida incluye Gestión Parlamentaria.
4. Integrantes del Equipo pedagógico, del Equipo de Bedelía y del Consejo de Convivencia
   vigente.
5. Correo institucional de Tutoría.
6. Texto de cada trámite (qué es, requisitos, cómo se pide, a dónde se envía).
7. Confirmar que el horario de atención presencial reemplaza al anterior en todo el sitio.

Lo que llegue después del 4/12 se carga desde el panel hasta el 16/12, sin cambios en las
pantallas. Lo que no llegue queda con el aviso de que el instituto lo publica cuando lo
confirme, como ya hace el sitio.

## Parte 2 · Plan de trabajo interno

### Calendario (tres semanas, entrega el 19/12)

| Semana | Fechas | Frontend y UX/UI | Backend y Análisis |
|---|---|---|---|
| 1 | 26/11 – 2/12 | Navegación, textos comunes y simplificación visual (N1–N3). Tarjetas de carrera (P2). | Grupos nuevos de personas y categoría de trámites (hasta el 30/11). Carga de orden, duración y modalidad de carreras. Pedido de datos al instituto, con fecha límite el 4/12. |
| 2 | 3/12 – 9/12 | Inicio, Institucional, Alumnos y Trámites, Tutoría, Cómo Ingresar, Docentes y ficha de carrera (P1, P3–P6). **El 9/12 se congelan las pantallas.** | Carga de contenidos: equipo, consejo, trámites, preguntas, correo de Tutoría, planes y resoluciones. |
| 3 | 10/12 – 16/12 | Sin cambios nuevos: cierre (C1), pruebas, mediciones, accesibilidad y correcciones de lo que devuelva QA. | QA de recorridos y panel. Última carga de contenidos el 16/12. |
| Entrega | 17/12 – 19/12 | Correcciones bloqueantes únicamente. | Infra: integración, publicación con respaldo y entrega final el 19/12. |

### Hitos

| Fecha | Hito |
|---|---|
| 25/11 | Acuerdo de alcance en la reunión. |
| 30/11 | Backend: grupos de personas y categoría de trámites disponibles en la API. |
| 2/12 | Navegación, textos y simplificación visual integrados. |
| 4/12 | Fecha límite para los datos del instituto. |
| 9/12 | Pantallas congeladas: todo lo que no esté integrado pasa a la segunda etapa. |
| 16/12 | Última carga de contenidos y fin de QA. |
| 19/12 | Entrega final. |

### Fichas de Frontend (HU-09, a escribir después del acuerdo)

Todas sobre los componentes existentes, sin dependencias nuevas y con el CSS dentro de
`@layer components`.

| ID | Ficha | Archivos principales | Reemplaza |
|---|---|---|---|
| N1 | Menús: principal de seis entradas, barra superior con Alumnos, Docentes y Cómo Ingresar, menú móvil y enlaces del pie | `navegacion.ts`, `Header.tsx`, `Footer.tsx` | Parte de F2 y B7 |
| N2 | Textos comunes: nombre del instituto, «Turno», horario de atención presencial, modalidad | `navegacion.ts`, `cursadaCarreras.ts`, constantes de textos | — |
| N3 | Simplificación visual: sin esferas, líneas quietas, pie sin formulario, «Atención presencial» | `EncabezadoPagina`, `LineasDecorativas`, `Footer.tsx`, CSS | Parte de F3 y B7 |
| P1 | Portada de Inicio simplificada y sección de carreras («Contamos con cinco tecnicaturas…») | Inicio, hero | F4 reducida |
| P2 | Tarjetas de carrera: sin número, «Más información», «Turno», orden | `CardCarrera`, Carreras | F6 reducida |
| P3 | Institucional: Equipo pedagógico, Bedelía por apellido, Consejo de Convivencia, sin Nosotros si queda vacío | Instituto, `SECCIONES_INSTITUTO`, mapper de personas | Ajuste de B2 |
| P4 | Alumnos: Calendario, Trámites (desplegables), Preguntas; correo de Tutoría | Alumnos, `useFaqs`, `useDocumentos` | Ajuste de B3 |
| P5 | Tutoría solo con la presentación; Cómo Ingresar y Docentes con sus accesos a Campus, SIU y Preinscripción | Tutoría, Ingresantes, Docentes | B4, B5 y B8 reducidas |
| P6 | Ficha de carrera: sin número, «Plan de estudios» con plan y resolución, duración, cuerpo docente | Ficha de carrera | F9, F10 y B6 reducidas |
| C1 | Cierre: rutas a 1440 y 375 px, mediciones (H1, controles de 44 px, sin desborde), limpieza de CSS | Todas | F13 reducida |

### Qué deja de hacerse

- **Paridad completa con el artefacto** en las fichas en pausa: se toman del artefacto solo las
  piezas que siguen vigentes. Lo que no figura en las fichas anteriores (franja del campus, «Lo
  que más se busca», «Todo a un clic», Novedades) queda como está hoy.
- La comparación del cierre se hace a 1440 y 375 px (no a 768) y contra las pantallas
  acordadas, no contra todo el artefacto.

### Reglas de negocio a actualizar si se aprueba

- **RN-08** (tres accesos externos en la barra superior): pasa a «Alumnos, Docentes y Cómo
  Ingresar en la barra superior; Campus, SIU y Preinscripción en sus secciones y en el pie».
- **RN-01** (Campus visible desde Inicio): se cumple con los accesos de Inicio.
- **RN-07** (dirección, horario y modalidad): horario de atención presencial nuevo.

### Riesgos

| Riesgo | Mitigación |
|---|---|
| Los datos del instituto no llegan a tiempo. | La pantalla se publica con el aviso de dato pendiente; no bloquea la entrega. |
| Backend no suma los grupos o la categoría de trámites el 30/11. | Equipo pedagógico y Trámites se muestran con los grupos y categorías existentes, con el título nuevo. |
| Aparecen pedidos nuevos durante estas semanas. | Se registran para la segunda etapa; desde el 10/12 no entran cambios. |
| Alguna pantalla no llega al 9/12. | La prioridad es: N1–N3, P2, P4, P3, P6, P1, P5. Lo que quede afuera se publica como está hoy y pasa a la segunda etapa. |

## Referencias

IFTS12. (2026, 25 de noviembre). *Modificaciones* [Documento de Edith].

IFTS12. (2026, 25 de noviembre). *Devolución de Edith y propuestas para los equipos del IFTS12*
[Guía para la reunión].

IFTS12. (2026, 25 de noviembre). *Devolución de Edith del 25/11 — pedidos e impacto en el
frontend*. `docs/01_global/devolucion_edith_2026_11_25.md`.
