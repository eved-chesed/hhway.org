# Humble Heart

Static site for [hhway.org](https://hhway.org/). Hugo extended with the [Blowfish](https://blowfish.page/) theme, pinned as a submodule at `themes/blowfish` (v3.11.0).

The master site is titled Humble Heart. Each series is a microsite under its own lowercase path. The first series is [Humble Heart Way](https://hhway.org/humbleheartway/). [God With Us](https://hhway.org/god-with-us/) is a standalone nativity audio story at `/god-with-us/`. [Murray on Humility](https://hhway.org/murray-on-humility/) is a browsable quote series at `/murray-on-humility/`.

## Develop

Hugo extended **0.170.1** (Blowfish v3.11.0 accepts 0.167.0 through 0.170.1). WebP processing needs the extended build.

```bash
git submodule update --init --recursive
hugo server
```

## Adding a new series

1. Create `content/<series-slug>/_index.md`. The slug is the public path (`content/humbleheartway/` → `/humbleheartway/`).
2. Copy the front matter from `content/humbleheartway/_index.md`. Set `microsite: true`, a `title`, `summary`, `weight` (directory order), and this series’ `accent`, `accentRGB`, and `accentOnDark`. Put its nav links in `nav` (labels a visitor actually sees). The `cascade` block gives every reflection the `reflection` layout and the same accent.
3. Add one folder per reflection: `content/<series-slug>/<title-slug>/index.md`, plus `cover.webp` and `slide-01.webp` (and further slides when there is more than one image). Name the folder from the title (`The way up is down` → `the-way-up-is-down`). Set `order` to an integer. The series home is a numbered contents list, and previous/next on each reflection, both follow that field. Set `week` on every reflection only when the series should be grouped; the visible group label is that field.
4. Do not put week numbers, post numbers, “N/36”, or “slide N of 6” in titles, captions, alt text, URLs, or nav labels.
5. The new series shows up on the landing page and on `/series/` because those templates list every section with `microsite: true`. A standalone series with no child pages can set its own `layout` and a section `cover.webp`.
6. Keep individual series off the top-level navigation. They belong on `/series/` and the home series cards. The top bar stays Home, Series, About, and Resources.

`hugo new humbleheartway/<title-slug>/index.md` starts from `archetypes/reflection.md`. Replace the placeholder front matter and body with the real reflection. Do not invent devotional copy.

## Publishing

Pushes to `main` run `.github/workflows/pages.yml`, which builds Hugo extended and deploys to GitHub Pages. `static/CNAME` is `hhway.org`, and `baseURL` is `https://hhway.org/`.

In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Set the custom domain to `hhway.org` and turn on **Enforce HTTPS** after the certificate is ready.

Fonts under `static/fonts/` are Spectral, Tangerine, Outfit, Libre Caslon Text, Cormorant SC, and EB Garamond, self-hosted under the SIL Open Font License. License texts are in `static/fonts/licenses/`. The palette and type rules are in `docs/brand.md`.
