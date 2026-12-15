# Nguyen Quoc An — Portfolio

Personal portfolio of Nguyen Quoc An, Frontend Engineer (React & TypeScript).

- Site: https://quocan050302.github.io/
- Resume (direct PDF): https://quocan050302.github.io/cv.pdf
- Resume viewer: https://quocan050302.github.io/resume/

## Stack

Next.js (static export), React, TypeScript, Tailwind CSS v4, shadcn/ui. Deployed with GitHub Actions to GitHub Pages.

```bash
pnpm install --frozen-lockfile
pnpm dev          # local development
pnpm check-types  # type check
pnpm lint
pnpm build        # static export to ./out
```

Content lives in `src/features/portfolio/data/`. The resume is `public/cv.pdf`.

## Attribution

This site is adapted from the open-source [chanhdai.com](https://github.com/ncdai/chanhdai.com) portfolio by Chánh Đại, used under the MIT License (see [LICENSE](./LICENSE) and [UPSTREAM.md](./UPSTREAM.md)). The original author's name, brand marks, avatars and personal content are not part of this site. This is not an original design by the site owner.
