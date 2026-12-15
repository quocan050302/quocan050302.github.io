# Upstream provenance

- Upstream: https://github.com/ncdai/chanhdai.com
- Pinned commit: 0cfce9fc4491a87c255c88a4cc512e1045905c8f
- License: MIT (see LICENSE; copyright retained). The upstream TRADEMARK.md excludes the author's name, wordmark, mark and likenesses from the MIT grant; those are removed here.
- Package manager / lockfile: pnpm, `pnpm-lock.yaml` (unchanged from upstream)
- Node: see `.nvmrc`

## Adaptations

- Static export (`output: "export"`, `trailingSlash`, unoptimized images) for GitHub Pages user site.
- Removed: docs/blog/components registry, blocks, sponsors, testimonials, bookmarks, API/OG/llms routes, command menu, analytics, ads, author branding and personal data.
- Added: personal content in `src/features/portfolio/data/`, real portrait (`public/avatar.png`), `/cv.pdf`, `/resume/` viewer, Pages workflow.
