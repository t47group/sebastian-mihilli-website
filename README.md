# sebastianmihilli.com

Static site (plain HTML/CSS/JS) for GitHub Pages. No build step.

## Edit the common stuff
- **config.js**: donate link, tax limits by year, school/student info, photos, languages (remove `"ar"` to drop Arabic), optional GoatCounter analytics code.
- **i18n/en.js, es.js, ar.js**: all wording, one file per language.
- **img/**: photos (metadata stripped). Add a photo, then point to it in `config.js`.

## Go live checklist
1. Remove the `<meta name="robots" content="noindex, nofollow">` line in `index.html` once the family approves.
2. Sign in at ACSTO through the donate button and confirm school 148 = Arizona Lutheran Academy and both recommendations prefill.
3. Each January: add the new year to `taxLimits` in `config.js` and update `currentTaxYear`.

## Deploy (GitHub Pages)
Repo → Settings → Pages → Deploy from branch `main` / root. Custom domain: `sebastianmihilli.com` (the CNAME file is already here).
DNS at your registrar: apex A records → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` CNAME → `<github-user>.github.io`. Then tick "Enforce HTTPS".
