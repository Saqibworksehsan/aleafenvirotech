# Aleaf EnviroTech website

React, TypeScript and Vite website with product, service, research, leadership and enquiry pages.

## Local development

Use Node.js 20 or newer. From the folder containing `package.json` run

```powershell
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run lint`, `npm run typecheck` and `npm run build` to check the production build.

## Publish

Run `npm run deploy` from the authenticated Git checkout to build and publish to the `gh-pages` branch. See `DEPLOYMENT.md` for source commits, GitHub Pages settings, the custom domain and launch checks.

Product content is in `src/data.ts` and page content is in `src/App.tsx`. The site uses a WhatsApp enquiry link. Privacy and terms pages require company approval. The site has no CMS admin portal.
