<!-- Copilot / AI agent instructions for vite-project -->
# Copilot instructions — vite-project

Purpose: Help an AI coding agent be immediately productive in this small React + Vite app.

Big picture
- This is a minimal React + Vite single-page app. The app entry is `src/main.jsx` which mounts the React tree and imports global CSS. The primary component is `src/App.jsx` and styles live in `src/App.css`. Static public assets are under `public/` and compiled assets under `src/assets/`.
- Build tooling: Vite handles dev server, HMR, and build output. ESLint is configured via `eslint.config.js`.

Key files and what they mean (quick lookup)
- `src/main.jsx`: app entry, where providers or routers would be added.
- `src/App.jsx`: main UI component and a good example to follow for component structure.
- `src/App.css`: global/app styles — project uses plain CSS here (no CSS modules).
- `vite.config.js`: Vite config and plugins (React plugin enabled).
- `package.json`: scripts and deps — use scripts below for common workflows.
- `eslint.config.js`: lint rules and plugins; follow these for code style.

Developer workflows (explicit commands)
- Start dev server with HMR: `npm run dev` (runs `vite`).
- Create production build: `npm run build` (runs `vite build`).
- Preview a production build locally: `npm run preview` (runs `vite preview`).
- Lint project: `npm run lint` (runs `eslint .`).

Project-specific conventions and patterns
- ESM modules: `package.json` sets `type: "module"` — use import/export syntax.
- React version 19: prefer modern React APIs; Fast Refresh comes from the Vite React plugin.
- Keep components small and colocate component CSS in `src/` (the template uses `src/App.css`).
- No test framework or test scripts are present; do not assume test runners exist.

Integration points & ext deps
- Vite dev server (local), React and React DOM for UI rendering. Plugins are declared in `devDependencies` (see `package.json`).
- External APIs: none present in the template — network code should be added under `src/` and mocked during local dev.

What an agent should do first when editing
1. Run lint locally or open files: check `eslint.config.js` and follow existing rule patterns.
2. Use `src/main.jsx` and `src/App.jsx` as canonical examples for imports, providers, and component structure.
3. Update `package.json` scripts only if you add new dev tools; preserve existing script names (`dev`, `build`, `preview`, `lint`).

Examples from the repo
- Entry: `src/main.jsx` mounts `<App />` and imports `index.css`.
- Main component: `src/App.jsx` demonstrates minimal component structure and how CSS is imported.

Limits & gotchas
- No test suite included — do not add test assumptions without adding test config and scripts.
- The repo is small and intentionally minimal; introduce new dev-dependencies sparingly and update `package.json`.

If you change build or lint behaviour, update `README.md` so future humans and agents see the workflow.

Suggested follow-ups (ask user before doing)
- Add CI config for lint/build if requested.
- Add a testing setup (Vitest/Jest) only after confirming test strategy.

Thank you — ask the maintainer for any missing environment details (Node version, preferred package manager).
