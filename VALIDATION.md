# Local validation

- Workspace inspected empty before creation: C:/Users/Martín/Desktop/PAOL_Website. No other project modified.
- Git 2.53.0.windows.1. Remote queried successfully with git ls-remote: no refs (empty). Local main and origin configured; no commit/push/publication or remote settings changes.
- Portable Node v24.24.0, npm 11.21.3. Official Windows x64 ZIP SHA-256 verified: 97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc.
- Installed Astro 7.5.1, @astrojs/check, TypeScript; reproducible package-lock.json included.
- `npm run check`: 26 files, 0 errors, 0 warnings, 0 hints.
- `npm run build`: successful, seven static pages including 404.
- `node scripts/check-output.mjs`: seven HTML documents, 84 internal route/asset references resolved; no draft PLACEHOLDER text in output; language and main landmarks present.
- Content templates validated; drafts excluded from lists and news routes.
- Semantic HTML, visible focus, skip link, flexible navigation, mobile media queries and reduced-motion handling implemented. No browser automation tool available; visual, touch, keyboard and screen-reader checks remain manual review tasks.
- GitHub workflow prepared only; deployment not executed. Manual dispatch avoids publishing on push before local approval.

## npm audit

Registry audit reports four moderate entries: astro → svgo → css-select → css-what. The underlying advisories concern selector injection and deeply nested selector stack exhaustion:

- https://github.com/advisories/GHSA-4x64-245j-54h4
- https://github.com/advisories/GHSA-2xp8-p559-r942
- https://github.com/advisories/GHSA-9j36-46c5-8qff

No high or critical findings. npm's proposed automatic fix downgrades Astro to 5.15.9; it was not applied. No untrusted SVG processing is exposed by this static site. Recheck upstream compatible fixes before release; do not use npm audit fix --force blindly.

## Restricted environment

Astro initially tried to create a user-level telemetry configuration directory. Validation was rerun with `$env:ASTRO_TELEMETRY_DISABLED='1'` to keep work within the workspace. For the same restricted shell, set this session variable before npm commands. It does not change system settings.
