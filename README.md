# React Automation Example

A small React + TypeScript app built as a practice target for test automation (Playwright, Cypress, Selenium and similar). Interactive elements carry `data-testid` attributes so they are easy to locate.

There is no backend. Data comes from an in-memory mock API with simulated latency and an optional "Simulate API errors" toggle, so loading, empty and error states can be tested reliably. Data resets on page reload.

## Pages

- **Home**: overview and navigation.
- **Products**: CRUD example (create, read, update, delete) with validation, a delete confirmation dialog, and loading/error/empty states.
- **Forms**: login, registration, checkout, payment (demo only, no real charge), contact, profile, settings, subscription, survey and search/filter forms.
- **UI Elements**: individual widgets such as accordion, tabs, modal, toast, tooltip, pagination, slider, star rating, file upload, date input, dropdowns, checkboxes, radios and toggles.

## Getting started

Requires Node.js and npm.

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Typecheck and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run the Vitest unit tests |
| `npm run typecheck` | Run the TypeScript compiler without emitting |

## License

[MIT](LICENSE)
