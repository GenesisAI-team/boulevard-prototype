# AGENTS.md — Boulevard Prototype

Guía para agentes de código (OpenCode, Codex, etc.) trabajando en este repositorio. **Regla absoluta: la issue de Linear es la fuente de verdad de cada tarea.** No se trabaja sin issue; no se avanza más allá del alcance definido en la issue.

## Jerarquía de fuentes

1. **Issue Linear (GEN-ID)** — alcance, criterios de aceptación y validaciones.
2. Especificación de este repo (README/ROADMAP/docs) si la issue remite a ella.
3. Criterio propio del agente solo para decisiones mecánicas de implementación; registrar decisiones no triviales como comentarios en la issue o como ADR en `docs/`.

Para cualquier trabajo visual, consultar y aplicar obligatoriamente el [Boulevard Design System UX Pilot v0](docs/DESIGN_SYSTEM.md) y su implementación en [`src/styles/global.css`](src/styles/global.css). Linear determina el alcance y los criterios de aceptación de cada issue.

## Estrategia de ramas (obligatoria)

- `main` es la rama predeterminada y mantiene la producción de Vercel. Un checkout inicial en `main` no determina la base de trabajo.
- `develop` integra Astro. Antes de editar, comprueba el estado del checkout y sigue el [flujo de Git del README](README.md#flujo-de-git). Obtén explícitamente `refs/heads/develop` y verifica que el SHA de `origin/develop` coincide con el remoto y con el inicio de la nueva rama.
- Crea una rama temporal por issue desde `origin/develop`. Usa `feat/`, `fix/`, `chore/`, `refactor/` o `docs/` seguido de `GEN-ID-descripcion` en kebab-case. Evita varias issues simultáneas en el mismo checkout.
- Abre la PR con base explícita `develop`. Verifica CI y la preview sin indexación. Resuelve las conversaciones pendientes antes de la revisión humana. Se prefiere squash al integrar cada issue.
- Solo el responsable fusiona las PR. No hagas push directo ni forzado a las ramas permanentes. Un hotfix de producción requiere permiso expreso y evaluar su aplicación en Astro.
- El lanzamiento de GEN-71 requiere autorización expresa para abrir la PR `develop` → `main`, revisión y merge manual mediante commit de fusión. No despliegues por iniciativa propia.

## Flujo de trabajo con Linear

1. Antes de empezar: mover issue a **In Progress** (`linear_save_issue state=In Progress`).
2. Durante: comentarios de avance por fases en la issue.
3. Al entregar, publica la rama temporal, abre la PR hacia `develop`, vincúlala en Linear y registra resultados y omisiones. Pasa la issue a **In Review**.
4. El estado final de la issue lo revisa el humano al cerrar el PR.

## Validaciones mínimas antes de PR

```bash
npm ci
npm run typecheck   # astro check
npm run lint
npm run test:run
npm run test:e2e    # requiere chromium instalado con npx playwright install
npm run build
```

Todas en verde, sin warnings ignorados, PR listo. GitHub Actions ejecuta `validation` en Node 22.22.2 para PR hacia `develop` y `main`, y para cada push a `develop`.

## Reglas de contenido (críticas)

- **Nada de datos comerciales no verificados**: dirección, teléfono, horarios, carta, precios, reseñas, fotos. Solo entran tras confirmación del humano; se marcan `TODO(VERIFICAR)` en código y se registran en `docs/ARCHITECTURE.md > inventario`.
- No migrar automáticamente textos/imágenes/datos del prototipo React antiguo (activa en `main`). Revisar cada elemento caso por caso si se solicita explícitamente.
- Mientras sea placeholder: `<meta robots noindex>` y la página base actuales se mantienen hasta la fase de diseño/lanzamiento, si la issue no indica lo contrario.
- `schema.org/Restaurant`: solo con datos verificados (ver ROADMAP fase 4).

## Convenciones técnicas

- Astro + TS strictest; sin JS cliente salvo isla justificada en la issue (React incidental solo si se aprueba explícitamente).
- Tailwind 4 vía `@tailwindcss/vite`; tokens del sistema visual vigente en `@theme` de `src/styles/global.css`.
- Directorios `src/components`, `src/content`, etc. **solo entran cuando exista su primer archivo real** (no vacíos).
- Comentarios de código solo cuando expliquen algo no obvio; nada de comentarios de sección decorativos.
- Estructura: `src/{layouts,pages,components,lib,styles}`, `tests/{unit,e2e}`, `docs/`, `public/`.
- No sobreingeniería: una utilidad entra con su test; un componente entra con su uso.

## Prohibiciones

- Toque `main`, producción o merge a `main` sin autorización expresa.
- Push a ramas protegidas sin revisión/CI verde.
- Publicar/leak ningún dato comercial provisional como si fuera verificado.
- Borrar el historial Git del repositorio (el reinicio se hace respetando el repo y su historia).
