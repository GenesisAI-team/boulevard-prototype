# Boulevard Prototype — astro-v2

Web pública del Bar Restaurante Boulevard (Pamplona), en reconstrucción total desde cero con Astro. **La versión en producción sigue siendo la de `main` (React/Vite); esta base es la futura astro-v2 y todavía no se despliega a producción**

## Requisitos

- **Node.js 22.x LTS** (≥ 22.22.0: Astro 7 lo exige; probado con `22.22.2`, fijado en `.node-version` y `package.json > engines`).
- npm 10+ (incluido con Node 22).

## Stack

| Herramienta | Versión | Uso |
| --- | --- | --- |
| Astro | 7.x | Render estático/prerenderizado por defecto |
| TypeScript | 5.x (config `strictest` de Astro) | Tipado estricto |
| Tailwind CSS | 4.x (`@tailwindcss/vite`) | Estilos; tokens del Boulevard Design System vigente (UX Pilot v0, GEN-169) en `src/styles/global.css` |
| Vitest | 5.x | Tests unitarios (tests/unit/) |
| Playwright | 1.x | Smoke tests E2E escritorio + móvil (tests/e2e/) |
| ESLint | 10.x | Lint TS/.astro (eslint.config.mjs) |
| @astrojs/check | 0.9.x | `astro check` para typecheck |

## Comandos

```bash
npm ci          # instalación reproducible con lockfile
npm run dev     # servidor de desarrollo
npm run build   # astro check && astro build (falla si hay errores de tipos)
npm run preview # sirve el build en http://localhost:4321
npm run typecheck
npm run lint
npm run test        # vitest en watch
npm run test:run    # vitest una pasada
npm run test:e2e    # playwright: build previo no incluido, usa preview si está activo
```

Nota: `test:e2e` espera el `preview` en el puerto 4321. Si no está activo, arráncalo con `npm run build && npm run preview` en otra terminal (o deja que Playwright lo lance con su `webServer`).

## Flujo de Git

`main` es la rama predeterminada y sirve la web React en producción. `develop` integra Astro y es la base de cada issue. Incluso si el checkout inicial solo contiene `main`, obtén la referencia remota de integración completa.

Ejemplo para una nueva rama de GEN-60. Comprueba primero que el árbol está limpio y adapta el nombre a la issue.

```bash
git status --short --branch
git fetch origin refs/heads/develop:refs/remotes/origin/develop
git ls-remote --exit-code origin refs/heads/develop
git rev-parse origin/develop
```

Si los dos SHA difieren, vuelve a obtener la referencia y comprueba la base antes de seguir. Si la rama de trabajo ya existe, revisa su historial y retómala sin recrearla.

```bash
git switch --no-track -c feat/GEN-60-home-estructura-visual-boulevard origin/develop
git rev-parse HEAD origin/develop
```

Los dos SHA deben coincidir al crear la rama. Tras implementar, validar y hacer commit, publica la rama y abre la PR con destino explícito.

```bash
git push -u origin HEAD
gh pr create --base develop --head "$(git branch --show-current)"
```

El job `validation` se ejecuta en cada PR a `develop` o `main` y al integrar cambios en `develop`. Comprueba la preview de Vercel sin indexación y resuelve las conversaciones. El responsable revisa y fusiona manualmente las PR de issue, preferiblemente con squash.

## Despliegue

Las previews de Astro deben permanecer separadas del dominio de producción. Solo GEN-71, con autorización expresa, abre la PR de lanzamiento de `develop` a `main`. Se prefiere un commit de fusión para conservar el historial de integración. Consulta [AGENTS.md](AGENTS.md) para las reglas de agentes.

## Estado

Vista previa de Astro con la HOME estructural de GEN-60, el Hero 3D de tortilla de GEN-66 y el sistema visual **Boulevard Design System UX Pilot v0** (pizarra oscura/naranja) migrado en GEN-169; ver `docs/DESIGN_SYSTEM.md`. El contenido comercial sigue siendo provisional (`TODO(VERIFICAR)`) y no existe todavía: datos verificados, reservas online, CMS, backend ni despliegue de astro-v2. Roadmap y datos pendientes: ver `ROADMAP.md` y `docs/ARCHITECTURE.md`.
