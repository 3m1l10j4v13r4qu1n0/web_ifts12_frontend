---
tags:
  - hu-09
  - integracion
  - entrega
  - administrable
  - profesor
---

# HU-09: Integración del paquete del 28/11 y cierre de la entrega

> Documento de Capa 1 — Especificación. Historia de usuario de integración: lleva al repo del
> Frontend la revisión vigente del profesor (paquete del 28/11, rama
> `feature/administrable-20261125`, base `d1954df`), la verifica con el Backend `208e658` y prepara
> la entrega del 19/12. No agrega funciones nuevas.

Fecha: 2026-11-26 · Actualizado: 30/11/2026 (I1b) · Estado: borrador

## Historia de usuario

**Como** equipo de Frontend,
**quiero** integrar en la rama de test la revisión del sitio acordada el 28/11, sin cambiar lo que
el profesor probó,
**para** entregar el 19/12 una rama verificable, con historia, SHA, cambios y pruebas, que Infra
pueda desplegar en TEST junto con el Backend `208e658`.

## Contexto y decisiones

- **Base de la entrega:** el código del profesor del 28/11 (`d1954df`). Es el que produjo el
  artefacto vigente (versión `1795892413-3403`, hashes verificados por él) y el que trae 236
  pruebas, E2E y revisión de accesibilidad (`MATRIZ_CUMPLIMIENTO_2026-11-28.md`). La base anterior
  (`246f761`, del 25/11) quedó superada: la revisión del 28/11 desciende de ella y agrega 4 commits.
  Según la guía de Infra, la versión del 28/11 reemplaza a todas las anteriores; TEST y producción
  todavía no se actualizaron.
- **Base en el servidor:** la rama del profesor sale de `c1c47fc`, una copia de test guardada en
  otra historia. Su `src` es igual al de `infra/fix/integracion-test-20261031`, que está en
  `d1afcf8`: la test del servidor es exactamente la base que usó el profesor. La rama de entrega
  sale de ahí y los 17 commits se aplican sin conflictos.
- **Commits locales que no se usan:** la test local (`5fcafd4`) tiene commits que nunca se subieron
  a la test del servidor: documentación de logsayer y 4 commits de código de las HU-03 a HU-06
  (`298cbc3`, `2da7e26`, `84e6998`, `aa3cf28`, Mapa del Sitio V3). Esos 4 quedan superados por el
  paquete del 25/11 y no entran en la entrega. Solo están en el servidor dentro de
  `feature/hu-07-capa-decorativa`, que se conserva como referencia.
- **HU-07 y HU-08:** quedan **superadas** por el paquete del 25/11. La rama
  `feature/hu-07-capa-decorativa` se conserva como referencia; no se integra ni se sube.
- **Fuentes vigentes:** `docs/01_global/acuerdo_reunion_2026_11_25.md`,
  `docs/01_global/consolidacion_feedback_2026_11_26.md` y
  `docs/01_global/matriz_cumplimiento_2026_11_28.md`.

## Criterios de aceptación

- **CA-09-01 · Mismo código.** Al cerrar la I1b, sin diferencias con `d1954df` salvo los cambios
  propios de la tabla “Cambios sobre el paquete del profesor”.
- **CA-09-02 · Historia conservada.** La rama de entrega desciende de
  `infra/fix/integracion-test-20261031` (`d1afcf8`) y conserva los 17 commits del profesor con su
  autoría (`-x`).
- **CA-09-03 · Verificación en verde.** `biome check`, `tsc -b`, `vitest run` (236 pruebas del
  profesor más el guard propio) y `npm run build` pasan en la rama de entrega.
- **CA-09-04 · Integración con el Backend.** Con el Backend `208e658` y la migración 0005 en una
  base de prueba, se cumple la lista de control de `GUIA_ACTUALIZAR_TEST.md` §5 (28/11) en local.
- **CA-09-05 · Paridad con el artefacto.** Las capturas de página completa a 1440 y 375 px
  coinciden con la referencia visual v3, salvo los datos que dependan de la base.
- **CA-09-06 · Sin push sin aprobación.** Nada se sube a `infra` ni a `origin` hasta que el
  profesor e Infra acuerden cómo se despliega.
- **CA-09-07 · Datos corregidos.** En TEST, el documento de AP muestra RESOL-2026-286-GCABA-MEDGC
  (con el expediente como procedencia) y el PDF del Apto Médico está publicado en Docentes.
- **CA-09-08 · Entrega documentada.** La entrega incluye rama, SHA, cambios por archivo, cómo
  levantarla y pruebas hechas separadas de las pendientes.

## Cambios sobre el paquete del profesor

Al cerrar la I1b la rama de entrega quedó con el código del profesor del 28/11: los 4 commits
`31a0e3d`..`23bbb4d` se aplicaron con `-x` y sin conflictos. El diff contra `d1954df` (CA-09-01)
da solo los cambios propios de I6-1/I6-1b que se listan abajo, todos con rama hija y merge sin push:

| Commit | Archivo | Motivo |
|---|---|---|
| `854077e` | `docs/` (varios) | I2: se incorpora la documentación vigente del paquete del 25/11 en la rama de entrega. |
| `7ee6d9f` | `src/styles/diseno.css` | I6-1: se reemplaza el `letter-spacing` negativo por `normal` en seis reglas de títulos chicos (desplegables de FAQ, tarjetas, calendario, ficha y enlaces) para que Plus Jakarta Sans no pegue las palabras. H1/H2, `.yr h4` y selectores sin render quedan igual. |
| `774ab68` | `src/__tests__/espaciado-desplegables.test.ts` | I6-1: guard de regresión sin valores fijos; exige ausencia de espaciado negativo en esas reglas y conservación en los H1 grandes. |
| `9b5d531` | `src/styles/diseno.css` | I6-1b: se agrega `word-spacing: 0.1em` en las mismas seis reglas porque el espacio de 3,0 px seguía chico. El espacio en «Boleto estudiantil» queda en 4,64 px (375) y 4,89 px (1440). |

## Pendiente (no bloquea la HU)

- Documento de correcciones de Edith y preguntas por rol con egresados (se cargan por el panel).
- Correo de Tutoría, modalidad de GP, Consejo de Convivencia, calendario, rutas del SIU y demás
  datos de la lista de Análisis (`consolidacion_feedback_2026_11_26.md` §5).
- Confirmación de Edith sobre la Línea B.

## Referencias

IFTS12. (2026, 25 de noviembre). *Paquete para Frontend* [ZIP `IFTS12_Frontend_2026-11-25`:
`INDICACIONES_FRONT.md`, `MATRIZ_CUMPLIMIENTO_2026-11-25.md`, `GUIA_ACTUALIZAR_TEST.md`].

IFTS12. (2026, 26 de noviembre). *Consolidación del feedback al 26/11*.
`docs/01_global/consolidacion_feedback_2026_11_26.md`.

IFTS12. (2026, 28 de noviembre). *Revisión del 28/11* [ZIP `IFTS12_Frontend_2026-11-28`:
`INDICACIONES_FRONT.md`, `GUIA_ACTUALIZAR_TEST.md`, `MATRIZ_CUMPLIMIENTO_2026-11-28.md`].
`docs/01_global/matriz_cumplimiento_2026_11_28.md`.
