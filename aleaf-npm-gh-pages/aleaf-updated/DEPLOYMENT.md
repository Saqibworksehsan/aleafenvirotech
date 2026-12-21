# Publish with npm and GitHub Pages

This project publishes the built `dist` folder to the `gh-pages` branch using `gh-pages`. The custom domain is `aleafenvirotech.com`, so the deployment build uses `/` as its base path. The `public/CNAME` file preserves the domain on each deployment. The GitHub Actions workflow checks source changes only.

## Local check

Install Node.js 20 or newer, then run from the folder containing `package.json`.

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. Stop the server with Ctrl+C. For a production check run `npm run lint`, `npm run typecheck`, `npm run build`.

## Publish

Use your Git checkout of `Saqibworksehsan/aleafenvirotech`. Copy the updated project files into it, including `.github`, `public`, `src`, `package.json` and `package-lock.json`. Replace the old `src` folder with the supplied one so obsolete components are removed. Keep the checkout's `.git` directory. Review `git status` and commit the source changes to your source branch.

```powershell
git remote -v
git status
git add .
git commit -m "Update Aleaf website and npm Pages deployment"
git push -u origin HEAD
npm ci
npm run deploy
```

`npm run deploy` runs lint, type-checking and a production build first, then pushes the generated files to `gh-pages` on `origin`. Git must be authenticated with permission to push to this repository. Source commits and the generated branch are separate. Merge the source branch into `main` when reviewed.

In GitHub Settings → Pages, select **Deploy from a branch**, `gh-pages`, `/(root)`. Keep the custom domain `aleafenvirotech.com` and HTTPS enabled. Check Actions → pages build and deployment after publishing. Open https://aleafenvirotech.com/ and refresh a product detail URL to check the SPA fallback.

The enquiry form opens WhatsApp with a prefilled message to +91 80156 21121. The visitor must tap Send in WhatsApp. Review the draft privacy and terms pages and approve product claims before public launch.
