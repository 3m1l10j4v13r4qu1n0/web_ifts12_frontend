---
tags:
  - devolucion
  - edith
  - instituto
  - ux
  - ui
  - contenidos
  - pendientes
  - impacto
---

# Devolución de Edith del 25/11 — pedidos e impacto en el frontend

Fecha: 2026-11-25 · Estado: borrador (pendiente del acuerdo de la reunión de las 19:00)

> Documento de Capa 1 — Especificación. Registra los pedidos del documento «Modificaciones»
> (Edith, después de hablar con la rectora) y la guía de la reunión del 25/11/2026, y cruza cada
> pedido con lo ya implementado en HU-07 y HU-08. **No aprueba tareas nuevas:** según la guía,
> hasta el acuerdo de la reunión «las propuestas de este documento no constituyen nuevas tareas
> aprobadas».

## Resumen

Los pedidos del 25/11 se cruzan con lo ya integrado en HU-07 y HU-08: menús, diseño, textos y
contenido, más el impacto en B1, B2, B3, B7, F2 y F3. No aprueban tareas nuevas hasta la
reunión de las 19:00; las fichas pendientes quedan en pausa y las preguntas abiertas se llevan
a esa reunión.

## Fuente

- «Modificaciones» (3 páginas): pedidos de Edith después de la conversación con la rectora.
- «Devolución de Edith y propuestas para los equipos del IFTS12» (6 páginas): guía para la
  reunión del miércoles 25/11/2026, 19:00 a 20:00.
- Original archivado: `inbox/_done/devolucion_edith_2026_11_25.md` (recibido el 2026-11-25).

## Decisión del frontend

Hasta que la reunión fije el alcance, **no se empieza ninguna ficha nueva** de HU-07 ni de
HU-08. Se integra lo que ya estaba aprobado (B7) y se deja registrado el estado. Las fichas
pendientes quedan **en pausa**, no canceladas.

## 1. Pedidos y dónde impactan

### 1.1 Públicos y navegación

| Pedido | Dónde impacta | Qué falta confirmar |
|---|---|---|
| Dos niveles de comunicación: público general (incluye al futuro estudiante) e interno (alumnos y docentes). Para el general, información transversal (paros de transporte, aplicaciones del Ministerio o la comuna, festivales, exposiciones). Para el interno, eventos académicos. | Novedades, Inicio («Novedades del último mes») | Si las novedades llevan un campo de destinatario (general / interno) y dónde se muestra cada una. Requiere dato en Backend. |
| Menú principal: Inicio, Institucional, Carreras, Novedades, Preguntas Frecuentes, Contacto. | Header (pestañas y menú móvil), `MENU_PRINCIPAL` | ¿«Institucional» o «Instituto»? (la devolución del 13/11 había pedido «Instituto»). Tutoría, Ingresantes y Alumnos salen del menú principal. |
| Menú secundario (hoy Campus, SIU Guaraní, Preinscripción GCBA y Preguntas frecuentes): Alumnos, Docentes y Cómo Ingresar. | Barra superior del header | Dónde quedan Campus, SIU y Preinscripción (la guía propone: en sus secciones y en el pie). ¿«Cómo Ingresar» es la página Ingresantes con otro nombre? |
| Alumnos y Docentes con usuario y contraseña. | Rutas, Backend, archivos | La guía propone no crear cuentas nuevas y usar Moodle y SIU. Si se aprueba, es una HU nueva con permisos en el servidor. |

### 1.2 Diseño

| Pedido | Dónde impacta | Qué falta confirmar |
|---|---|---|
| Eliminar los círculos animados. | Esferas de las portadas (F3) y de Inicio (F4) | ¿Se quitan las esferas completas o solo su animación? El pedido dice «eliminar». |
| Quitar la animación de las ondas. | `LineasDecorativas` en portadas y pie | La guía interpreta: las líneas quedan, estáticas. |
| Sacar los números de las carreras. | Tarjetas de carrera (F6) y portada de la ficha (F9) | Nada. |
| Carreras en orden: primero Gestión Parlamentaria (turno matutino). | Listado de carreras, Inicio, desplegable del header | Orden de las otras cuatro. ¿Lo define el campo `orden` de la API? |
| Quitar del pie el formulario «¿Tenés dudas? Escribinos» y la frase sobre Tutorías. | Pie (B7) | Nada. No pide quitar Contacto. |

### 1.3 Textos y contenido

| Pedido | Dónde impacta | Qué falta confirmar |
|---|---|---|
| Inicio: eliminar «en el corazón de la ciudad»; sacar las ventanas de «5 tecnicaturas» y los turnos de la portada. | Portada de Inicio (F4) | Nada. |
| Nombre: IFTS12 o IFTS N°12. | Todo el sitio (hoy «IFTS N.º 12» y la marca «IFTS 12») | La forma exacta a usar: «IFTS12», «IFTS N°12» o «IFTS N.º 12». |
| Anteponer «Turno» a Matutino o Vespertino. | `cursadaCarreras.ts`, tarjetas, header, ficha | Nada. |
| Agregar «Modalidad híbrida». | Carreras y fichas | Si incluye Gestión Parlamentaria. |
| Pie: «Vení al 12» → «Atención presencial: de 10:00 a 12:30 y de 18:30 a 21:00». Quitar «administrativa». | Pie (B7) | Si este horario reemplaza también el de la barra superior, Contacto y Tutoría (hoy 9:00 a 13:00 y 18:30 a 22:30, devolución del 13/11 §11). |
| Carreras: «Conocé las carreras» → «Contamos con cinco tecnicaturas superiores. Ingresá a cada carrera para conocerlas y contar con toda la información que necesitás saber». | Inicio y Carreras | ¿Reemplaza el botón de la portada, el título de la sección o la bajada de Carreras? |
| «Ver carrera» → «Más información». | Tarjetas de carrera (F6) | Nada. |
| «Resolución» → «Plan de estudios», con el plan y la resolución adentro. | Ficha de carrera (F10, B6) | Nada sobre el texto; la resolución sigue sujeta a validación (CA-08-15). |
| Duración en un solo criterio, preferentemente cuatrimestres. | Datos de carrera | Valor oficial de cada plan; la guía pide no convertir años automáticamente. Duración de Políticas Culturales. |
| Institucional: agregar los miembros del Consejo de Convivencia. | Instituto › Autoridades (B2), `/personas` | Composición vigente (la Res. de Rectoría 3/2025 los designa de julio de 2025 a julio de 2026). Sin DNI. Requiere un grupo nuevo en `/personas`. |
| «Plantel administrativo» → «Equipo pedagógico», en orden: Asesora Pedagógica, Tutora, Jefes de Trabajos Prácticos, Ayudantes de Trabajos Prácticos. «Equipo de Bedelía» en orden alfabético por apellido. | Instituto (B2), `SECCIONES_INSTITUTO`, `/personas` | Los grupos nuevos en `/personas` y los datos. |
| Sacar Historia, Misión y Rol en el Sistema. | Instituto › Nosotros (B2) | ¿Desaparece el apartado Nosotros? |
| Alumnos: orden Calendario académico, Trámites, Preguntas frecuentes. «Otros trámites» → «Trámites». | Alumnos (B3) | Nada sobre el orden. |
| Trámites: constancias de examen, de alumno regular, pases y equivalencias (salen de las preguntas frecuentes); se mantienen becas, boleto estudiantil y trámite de título. | Alumnos (B3), `/faqs`, `/documentos` | Con qué estructura se cargan (texto, documentos y canal de cada trámite) y de qué recurso de la API salen. |
| Nueva pregunta: «¿Cuáles son las condiciones para promocionar una materia?» (mínimo 7 en cada instancia; un promedio mayor no compensa una instancia menor). | `/faqs` (dato) | Nada: es carga de contenido en Backend. |
| Tutoría: pública solo la explicación del espacio; ningún dato personal. El correo de Tutoría va solo en Alumnos. | Tutoría (B8), Alumnos | Correo vigente. La guía advierte que en Alumnos sigue siendo público; propone el campus. |

## 2. Impacto sobre lo ya integrado

| Ficha | Qué cambiaría si se aprueba |
|---|---|
| F2 · Header | Pestañas del menú principal y barra superior (Alumnos, Docentes, Cómo Ingresar); desplegable de Instituto; orden de carreras y «Turno» en el desplegable de Carreras. |
| F3 · Encabezado de página | Sin esferas; líneas sin animación. La decisión 6 (destino fijo de las esferas) queda sin efecto. |
| B1 · FAQ | Salen las preguntas de trámites y entra la de promoción (carga de datos). |
| B2 · Instituto | Apartados y nombres nuevos, Consejo de Convivencia, orden de Bedelía; sin Historia, Misión y Rol. |
| B3 · Alumnos | Orden Calendario, Trámites, FAQ; bloque «Trámites» con contenido nuevo; correo de Tutoría (si se confirma). |
| B7 · Pie y Contacto | Sin formulario en el pie; «Atención presencial» con horario nuevo en lugar de «Vení al 12»; Plataformas externas pasa a ser el lugar de Campus, SIU y Preinscripción. |

## 3. Fichas pendientes: en pausa

| Ficha | Por qué espera |
|---|---|
| B4 · Ingresantes | Pasa a «Cómo Ingresar» en el menú secundario. |
| B5 · Docentes | Menú secundario y pedido de acceso con usuario. |
| B8 · Tutoría | Cambia el contenido público y dónde va el correo. |
| F4 · Portada de Inicio | Sin esferas, sin «en el corazón de la ciudad», sin «5 tecnicaturas» ni turnos. |
| F5 · Inicio (campus, accesos, novedades) | Novedades por público; accesos a Campus y SIU. |
| F6 · Tarjetas de carrera | Sin números, «Más información», «Turno», orden de carreras. |
| F7 · «Todo a un clic» | Depende de dónde quedan los accesos. |
| F9, F10 y B6 · Ficha de carrera | Sin número, «Plan de estudios» con la resolución, duración en cuatrimestres. |
| F13 · Cierre | Se rehace cuando estén las anteriores. |

## 4. Preguntas del frontend para la reunión

Las que hay que cerrar para poder escribir código, en orden:

1. **Menús:** ¿«Institucional» o «Instituto»? ¿Tutoría sale del menú? ¿«Cómo Ingresar» es la
   página Ingresantes? ¿Dónde van Campus, SIU y Preinscripción?
2. **Acceso con usuario para Alumnos y Docentes:** ¿entra en esta entrega o se resuelve con
   Moodle y SIU, como propone la guía?
3. **Esferas:** ¿se eliminan del todo o quedan quietas?
4. **Nombre:** ¿«IFTS12», «IFTS N°12» o «IFTS N.º 12»? ¿También en la marca del header?
5. **Horario:** ¿«10:00 a 12:30 y 18:30 a 21:00» reemplaza el horario en todo el sitio o solo
   en el pie?
6. **Orden de las carreras** después de Gestión Parlamentaria, y duración en cuatrimestres de
   cada plan.
7. **«Contamos con cinco tecnicaturas…»:** ¿reemplaza el botón de la portada o el título de la
   sección de carreras?
8. **Nosotros:** sin Historia, Misión y Rol, ¿desaparece el apartado?
9. **Trámites de Alumnos:** ¿de qué recurso de la API sale cada trámite (texto, documentos y
   canal)?
10. **Novedades por público:** ¿hay un campo de destinatario en Backend? ¿Cómo se muestran en
    Inicio?

## 5. Qué se puede avanzar sin código

- Integrar B7 (aprobada) y registrar la pausa en la bitácora, el tablero de HU-08 y el plan de
  paridad de HU-07.
- Llevar las preguntas de la sección 4 a la reunión.
- Después de la reunión: completar este documento con lo acordado y, con eso, escribir la
  historia de usuario de los ajustes (HU-09) con sus fichas, y replanificar las fichas en pausa.

## Referencias

IFTS12. (2026, 25 de noviembre). *Modificaciones* [Documento de Edith].

IFTS12. (2026, 25 de noviembre). *Devolución de Edith y propuestas para los equipos del IFTS12*
[Guía para la reunión].

IFTS N.º 12. (2026, 13 de noviembre). *Devolución de Edith*.
`docs/01_global/devolucion_edith_2026_11_13.md`.