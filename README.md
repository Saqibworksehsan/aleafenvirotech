# Aleaf EnviroTech website

Responsive React + TypeScript + Vite website built from the Aleaf EnviroTech website development brief.

## Local development

Requirements: Node.js 20 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

## Build and check

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Content updates

The site currently uses a static Vite build. Product copy, sectors, services and R&D descriptions are maintained in `src/data.ts`; page layouts and company narrative are in `src/App.tsx`. Edit these files, review the changes, and push a branch/PR. An authorised reviewer merges to `main`; GitHub Actions then builds and publishes GitHub Pages.

## Important launch setup

- Configure the company-owned domain and GitHub Pages DNS/HTTPS settings.
- Set up the online enquiry form provider and add its public endpoint as the GitHub repository variable `VITE_FORMSPREE_ENDPOINT`. Without it, the site tells visitors to email the company; submissions are not delivered by the form.
- Have Aleaf approve product labels, formulations, safety information, claims, founder biography, official domain and contact details.
- Replace the conceptual wastewater image with company-owned or permission-cleared photography when available.
- Approve privacy and terms content before publishing; the included pages are drafts.
- This build is static and does not include a CMS/admin portal. Content changes require a code change and a redeploy until a CMS is selected and integrated.

See `DEPLOYMENT.md` for GitHub Actions, GitHub Pages and push instructions.
