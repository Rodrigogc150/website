# rodrigogarciacardoso.com

Personal website of Rodrigo Garcia Cardoso: projects, services and contact, in Portuguese and English.

Built with [Astro](https://astro.build) and deployed on Cloudflare Pages.

## Development

```bash
npm install
npm run dev      # local server at http://localhost:4321
npm test         # build and run the checks in tests/
```

## Editing content

- **Projects:** one Markdown file per project in `src/content/projects/`. Add a file to add a project; `order` sets its position.
- **Texts (PT/EN):** `src/i18n/pt.ts` and `src/i18n/en.ts`.
- **CV:** put `cv-pt.pdf` and/or `cv-en.pdf` in `public/cv/` and the download button appears.

Every push to `main` is published automatically.
