# nikhilchhabra.dev

My portfolio. Built with Next.js, TypeScript and Tailwind CSS, and published as static files on GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Placeholders that still need text have a dashed outline here. The published site leaves them out.

## Change the content

Everything on the page comes from `src/data/portfolio.ts`. To fill a gap, replace the whole `"[PLACEHOLDER: ...]"` string. `npm run typecheck` catches typos such as a case study or skill that doesn't exist.

To update the résumé, replace `public/Nikhil_Chhabra_Resume.pdf`.

## Publish it

1. Once only: in the repository's Settings, open Pages and set Source to GitHub Actions.
2. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
