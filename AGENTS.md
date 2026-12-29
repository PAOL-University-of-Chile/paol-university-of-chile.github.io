# PAOL project conventions

- Work only in this workspace. Never change other repositories or global Git/Node settings.
- Before adding or changing content (news, publications, projects, people), read `docs/CONTENT_GUIDE.md` and follow it.
- Never push, publish, or change GitHub settings without explicit user approval. Merging does not publish: the site is published or taken offline only when `publish.json` changes on `main`, or when someone runs the workflow by hand. Exception: a request to add or update content includes approval to push a new branch and open a pull request for it. It does not include approval to merge.
- Merge or push to `main` only with explicit user approval for that specific change. Before asking, always report what changed, which pages and sections are affected, the files touched, validation results and open questions, as described in "Merge a `main`" in `docs/CONTENT_GUIDE.md`.
- Change `publish.json` only when the user explicitly asks to publish the site or take it offline, following "Publicar o bajar la página" in `docs/CONTENT_GUIDE.md`. Never delete the repository or change Pages settings to do it.
- Generate static HTML with Astro and strict TypeScript. No React, databases, paid hosting, or UI frameworks.
- Use `src/content.config.ts` schemas and Markdown collections for people, publications, projects and news. Filter by `!draft` and the displayed locale everywhere, including dynamic routes.
- Never invent people, publications, dates, identifiers, funding, affiliations or contact details. Record sources and approval in CONTENT_STATUS.md. Templates must remain drafts until verified.
- Only use photos and university logos with documented permission. Do not represent the PAOL text wordmark as an official university logo.
- Maintain the navy, white and neutral palette using CSS variables in src/styles/global.css. Prefer readable type, whitespace, thin borders and restrained layouts. Keep visible focus, semantic headings, skip link, keyboard navigation and responsive layouts.
- Keep components reusable and pages separate from content. News bodies are rendered from Markdown; collection metadata drives cards. Keep English at root. Add future Spanish routes under /es/ with localized content and navigation.
- Site is an organization root site: base `/`, canonical origin https://paol-university-of-chile.github.io.
- Run `npm run check` and `npm run build` after meaningful changes. Check generated internal links and assets. Do not claim browser testing unless actually performed.
- Local portable runtime lives in ignored `.tools/`; never commit it, node_modules, dist, secrets or .astro.
