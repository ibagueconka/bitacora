# La Bitácora — IbaQué?

Blog editorial de **[IbaQué?](https://ibaque.org)**: preguntas, crónicas y
cultura desde Ibagué, Tolima. Astro 7 + MDX + TypeScript, sin framework de UI;
todo el contenido vive en el repo y se genera estático a `dist/`.

- **En vivo:** https://bitacora.ibaque.org (GitHub Pages)
- **Repo:** `ibagueconka/bitacora`

## Desarrollo y validación

```bash
npm install
npm run dev        # servidor local (http://localhost:4321)
npm run validate   # typecheck + build — el gate antes de commitear
npm run build      # solo build
npm run preview    # sirve dist/ ya construido
```

> En esta máquina `npm.ps1` está bloqueado por la execution policy de PowerShell:
> usar siempre `cmd /c npm …` (o `npm.cmd`).

## Contenido

- `src/content/blog/*.mdx` — artículos (frontmatter con `author`, `authorSlug`,
  `authorImage`, `category`, `tags`…).
- `src/content/autores/*.mdx` — fichas de autoría (bio + `image`).
- `src/pages/` — rutas: portada, artículo (`[slug]`), categorías, etiquetas,
  archivo (año/mes), autores, paginación, RSS, sitemap y 404.
- `public/images/` — imágenes; `public/fonts/` — tipografías autoalojadas.

El sitio está **recién estrenado**: no hay artículos ni autores publicados
todavía. Para estrenar el primer texto basta con crear un `.mdx` en
`src/content/blog/`.

### Piezas interactivas

El soporte de piezas interactivas (visores 3D) vive en `src/pages/index.astro`:
array `piezasInteractivas` con tipo `PiezaInteractiva` y `postRelacionado`
opcional. Sin artículo asociado, la pieza se pinta como tarjeta «Pieza
interactiva» con su propio resumen, autor y enlace al visor, aunque el blog no
tenga posts. Una pieza local se emite solo con `PUBLIC_PIEZA_LOCAL=1`.

## Variables de entorno

Ver `.env.example`. Ninguna es obligatoria para compilar:

- `PUBLIC_PIEZA_LOCAL=1` — muestra la pieza 3D local en la portada y el
  sitemap (solo en tu carpeta; `.env` está en `.gitignore`).
- `PUBLIC_FORMSPREE_ID` / `PUBLIC_API_URL` — correo propio: sin ellos los
  formularios de contacto permanecen ocultos.
- `PUBLIC_PANEL_URL` — enlace «Entrar» del menú (sin él no se muestra).

## Personalización de marca

- Dominio: `site` en `astro.config.mjs` + `public/CNAME` → `bitacora.ibaque.org`.
- Logo: `public/img/IbaQue.svg`; favicon e iconos: `node tasks/make-icons.mjs`;
  banner de portada y og:image: `node tasks/make-banner.mjs` (requieren `sharp`).
- Títulos/SEO: `src/components/SeoHead.astro` (`og:site_name`) y el `title`
  de cada página.

## Deploy

Push a `main` dispara `.github/workflows/deploy-pages.yml` (Actions →
GitHub Pages). El dominio se configura en Pages con el CNAME `bitacora.ibaque.org`
y requiere el registro DNS `bitacora → ibagueconka.github.io`.

## Estructura de pruebas

- `tests/` (Playwright) está pensado para la pieza 3D local y **no viaja al
  repo**; en CI solo corre `npm run build`.
