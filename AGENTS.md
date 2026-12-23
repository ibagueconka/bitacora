# AGENTS.md — La Bitácora (IbaQué?)

Blog estático de IbaQué? (`bitacora.ibaque.org`). Astro 7 + MDX + TypeScript,
sin framework de UI. Copia derivada del blog de Cultura y Desarrollo,
**vaciada por completo**: sin artículos ni autores, con la marca de IbaQué?.
El proyecto original `ccd_blog-fase45` **no se toca**.

## Comandos

```bash
cmd /c npm run validate     # typecheck + build — el gate antes de commitear
cmd /c npm run test         # tests Playwright (solo local, ver abajo)
cmd /c npm run dev          # servidor local
cmd /c npm run build        # solo build
```

> En esta máquina `npm.ps1` está bloqueado por la execution policy de PowerShell:
> usar siempre `cmd /c npm …` (o `npm.cmd`).

## Regla de marca

- La marca siempre es **IbaQué?**; «¿Iba qué?» solo como pregunta intercalada.
- «La Bitácora» es el nombre del blog (títulos, footer, RSS, schema).
- Enlaces al portal: `https://ibaque.org`. Logo: `public/img/IbaQue.svg`.
- Prohibido reintroducir referencias a Cultura y Desarrollo / Corporación
  (grep `culturaydesarrollo|Cultura y Desarrollo|Corporación|ccd` en `src/`
  debe dar 0 resultados).

## Pieza local (visor 3D «Un clavo»)

Obra de CCD que se conserva **solo en local** y viaja en `.gitignore`:
`src/pages/visor/`, `tests/`, `public/models/`, `public/video/`,
`public/vendor/` y las imágenes de la pieza. Se emite en la portada/sitemap
solo con `PUBLIC_PIEZA_LOCAL=1` en `.env` (gitignored): en CI y producción
el sitio se construye sin ella.

**Soporte de piezas interactivas** (se conserva en el repo): en
`src/pages/index.astro`, el array tipado `piezasInteractivas` pinta la sección
«Pieza interactiva» aunque no haya artículos en `blog`; `postRelacionado` es
opcional (solo si la pieza tiene artículo que le preste bio/avatar). La ficha
de autor enlaza a `/autores/<slug>/` solo si existe en la colección `autores`.
La pieza de «Un clavo» ya no tiene artículo: se muestra solo como tarjeta que
abre el visor.

Los tests de Playwright (`tests/visor.spec.ts`, `tests/portada.spec.ts`)
corren contra el build real con el Chrome del sistema (`channel: 'chrome'`).

## Git

- Rama única `main`; commits atómicos y convencionales (`feat:`, `fix:`,
  `style:`, `chore:`) que explican el **por qué**.
- Identidad: `corporacionculturadesarrollo <corporacionculturadesarrollo@gmail.com>`.
- Remoto: `origin` → `github.com/ibagueconka/bitacora`.
- Antes de commitear: `npm run validate` en verde.
- Nunca versionar `dist/`, `.env`, `tasks/` ni la pieza local.

## Skills

Las reglas globales de la máquina (`~/.config/opencode/AGENTS.md`) definen qué
suite de skills manda en cada dominio (addyosmani = proceso; gstack =
herramientas). Este archivo solo añade lo específico del proyecto.
