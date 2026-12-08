# Future Makers

French agency portfolio inspired by the visual direction of helloupdigital.com, adapted with original Future Makers copy and CSS artwork.

## Run locally

Requires Node.js. No dependency installation is needed.

```sh
npm run dev
```

Open http://127.0.0.1:4173.

## Build and deploy

```sh
npm run build
npx vercel deploy --prod
```

Vercel configuration builds the site into `dist`. Sign in to the intended Vercel account before deployment.

## Content

- `index.html`: page structure, French copy, contact links.
- `style.css`: responsive layout, original CSS planets and visual identity.
- `app.js`: six services, seven projects with development status, team, portfolio filters, studio previews and dialogs.
- Enquiries open the visitor's email application with `collab@makerlab.academy` as recipient. No message is submitted or stored by the website.
- Studio examples are illustrative interface previews, not live generative AI tools.
- Portfolio art is illustrative, not screenshots of the actual products.
- Stats, team and project scope are based on the supplied Future Makers dossier. No third-party client logos or testimonials are used.
- Fonts are loaded from Google Fonts with system fallbacks.

## Verification

Build and JavaScript syntax checks passed. Browser checks covered studio tab switching, portfolio category filtering, project dialogs, desktop layout, 390px mobile layout, navigation menu, horizontal overflow and console errors.

## Hotel landing page

`/build/hotellerie-intelligente/` contains the production static bundle from
`C:/Users/user/Documents/hotellerie-intelligente`. Build that source with:

```powershell
$env:PUBLIC_SITE_URL='https://ai.makerlab.academy/build/hotellerie-intelligente/'
$env:CONTACT_EMAIL='collab@makerlab.academy'
npm run build -- --base=/build/hotellerie-intelligente/
```

Replace only `build/hotellerie-intelligente/` with its `dist/` contents, then run
this repository's `npm run build`. Hostinger deploys `codex/future-makers`.
The main page and its assets are preserved. The meeting links open an email
application; this landing page has no submission backend.

## Training questionnaire and private dashboard

Hostinger serves `/training/` and `/training/admin/` from this branch.
`training-files.json` maps the `training-*` source files to their output paths.
The build copies only these public frontend files. The database and authenticated
API run in the separate MakerLab Training Supabase project. No admin password,
service key, test answers or backend setup credentials are stored in this repo.
Company sessions, responses and access controls are maintained by that API.
Run `npm run build` to include the questionnaire in every Hostinger deployment.
