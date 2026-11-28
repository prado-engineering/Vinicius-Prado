# Prado Engineering portfolio

The multilingual professional portfolio of Vinicius Prado. Next.js exports static pages for GitHub Pages. English, Portuguese, and Spanish copy are in `messages/`. Shared case slugs and public URLs are in `lib/portfolio.ts`.

## Preview locally

```sh
npm ci
npm run dev
```

For a production-equivalent export:

```sh
NEXT_PUBLIC_REPO_NAME=Vinicius-Prado npm run build
```

Serve `out/` at `/Vinicius-Prado/` and open `/Vinicius-Prado/en/`, `/pt/`, or `/es/` under the same base path. GitHub Actions deploys the production site from `main`.

## Add a case study

Add its slug and entries in all three message files. Each study contains a business problem, solution, evidence, scope, and an optional visual architecture explained in text. Use synthetic demo data and link only to sources approved for publication. Keep planned work out of the case-study catalog until there is evidence to show.
