# erebus-app

Frontend of the Erebus ecosystem: a React 19 + Vite + TypeScript single-page application. Its home page (`/`) is the landing page that presents the project, in English and Brazilian Portuguese, with light and dark themes.
The design is described in the app HLD, in the `erebus-project` repository (`docs/hld-erebus-app.md`).

## Requirements

- Node.js 26 or later, with npm.

## Setup

```sh
npm install
npx cypress install   # only if the Cypress binary is missing
npm run dev           # http://localhost:5173
```

`package-lock.json` is not versioned: `npm install` generates it locally.

`.env.example` lists the environment variables. The application does not call the API yet, so no `.env` file is needed.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type check and build for production |
| `npm run preview` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Vitest tests once |
| `npm run test:watch` | Run the Vitest tests in watch mode |
| `npm run e2e` | Run the Cypress tests (the development server must be running) |
| `npm run e2e:open` | Open the Cypress app (the development server must be running) |

## Structure

The application follows MVVM with factory-pattern components and hooks (ADR-007).

```
src/
├── components/   # View: general/ (shared), landing/ (sections of the landing page) and pages/
├── hooks/        # ViewModel: Domain Hooks
├── gateways/     # Model: HTTP calls to erebus-api
├── domain/       # Model: domain entities, page content and preference types
├── router/       # Routes
├── store/        # Redux store and slices; preferences are kept in localStorage
├── query/        # TanStack Query client
├── i18n/         # Translations
├── theme/        # Design tokens, global style and self-hosted typefaces
└── test/         # Vitest setup and test helpers
tests/cypress/    # Cypress (E2E) only
```

Each component and hook has its own folder, with its tests beside the code: `index.spec.tsx` for components and `index.test.ts(x)` for hooks and other modules.

The React Compiler is enabled through Babel, which affects development and build performance.

## License

See [LICENSE](LICENSE), [DaemonLicense-en.md](DaemonLicense-en.md) and [DaemonLicense-pt.md](DaemonLicense-pt.md).
