# HU-09: Pruebas

Fecha: 2026-11-26 · Estado: borrador

## 1. Escenarios

**Escenario 1: Mismo código (CA-09-01).** Dada la rama de entrega, cuando corro
`git diff --stat spike/profesor-25nov HEAD` excluyendo `docs/`, `inbox/`, `.opencode/`,
`AGENTS.md` y `documentacion/`, entonces la salida está vacía.

**Escenario 2: Historia (CA-09-02).** Cuando corro
`git merge-base --is-ancestor infra/fix/integracion-test-20261031 feature/administrable-20261125`,
entonces sale bien, y `git log` muestra los 17 commits con la línea «cherry picked from commit».

**Escenario 3: Verificación (CA-09-03).** Cuando corro biome, tsc, vitest y build, entonces todo
pasa y vitest informa 217 pruebas o más.

**Escenario 4: Backend (CA-09-04).** Con el Backend `ed66d37` en una base de prueba, cuando
recorro la lista de control de la guía, entonces cada punto se cumple.

**Escenario 5: Paridad (CA-09-05).** Cuando comparo las capturas de página completa con la
referencia visual v3, entonces coinciden salvo los datos de la base.

**Escenario 6: Sin push (CA-09-06).** Antes de la aprobación de I4,
`git ls-remote infra feature/administrable-20261125` no devuelve nada nuevo de nuestra parte.

**Escenario 7: Datos (CA-09-07).** En TEST, la ficha de AP muestra la resolución correcta y
Docentes descarga el PDF del Apto Médico.

**Escenario 8: Entrega (CA-09-08).** El documento de entrega tiene rama, SHA, cambios, cómo
levantar, pruebas hechas y pendientes.

## 2. Regresiones a vigilar

- Las pruebas de las HU-03 a HU-06 (`navegacion-v3.test.tsx`, `horarios-atencion.test.tsx`) no
  están en la entrega: quedaron en commits locales que no se usan.
- Rutas heredadas: `/estudiantes` redirige a `/alumnos` conservando el ancla.
