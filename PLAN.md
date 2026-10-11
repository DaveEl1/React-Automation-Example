# Product CRUD Example — Implementation Plan

## Goal

A small React + TypeScript single-page app that demonstrates the four CRUD operations a typical business site needs, using a **product catalog** as the example entity. No backend is required: data is served by an in-memory mock API with simulated latency and optional error simulation.

## Stack & decisions

| Decision | Choice | Rationale / tradeoff |
| --- | --- | --- |
| Build tooling | Vite + React + TypeScript (strict) | Standard, fast dev loop, minimal config |
| Styling | Plain CSS, one global stylesheet | Zero extra dependencies |
| Routing | None (single page) | A CRUD demo fits on one page; add react-router later if more entities are introduced |
| Data layer | Mock API behind a typed `ProductsApiClient` interface | Components never touch storage directly; swapping in real HTTP later means replacing one module only |
| Error simulation | Deterministic "Simulate API errors" toggle (all calls fail while on) instead of random failures | Demos error states reliably and keeps tests deterministic |
| Testing | Vitest unit tests for core logic (validation + mock API) | No component-test framework in initial scope; add React Testing Library later if needed |

## Data model

```ts
interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;   // USD, > 0
  stock: number;   // integer >= 0
  category: string;
}
type CreateProductInput = Omit<Product, 'id'>;
```

Updates use the same full shape as creates (the form always submits all fields), which keeps the API and form logic simple.

### Validation rules

One pure function (`validateProduct`) is shared by the form (UX) and the mock API (boundary), per "validate external input at boundaries":

- `name`: required, max 100 characters
- `sku`: required, max 40 characters, unique among other products
- `price`: number greater than zero
- `stock`: whole number of zero or more
- `category`: optional; blank values are normalized to `"General"`

## Project structure

```
C:\Dev\React Automation Example\
├── PLAN.md
├── CodingStandards.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx                      # entry point
    ├── App.tsx                       # orchestration: list, form modal, delete dialog, error toggle
    ├── styles/global.css            # single stylesheet
    ├── types/product.ts             # Product, CreateProductInput
    ├── api/productsApi.ts           # mock API factory + seed data
    ├── utils/validateProduct.ts     # pure validation (shared by form and API)
    ├── hooks/useProducts.ts         # list state: products / isLoading / error / refresh
    └── components/
        ├── ProductTable.tsx         # table with edit/delete actions, empty state
        ├── ProductForm.tsx          # create/edit modal form with per-field errors
        ├── ConfirmDialog.tsx        # delete confirmation dialog
        └── StatusBanner.tsx         # loading spinner + error banner with retry
```

## Mock API design

`createProductsApi(options)` returns a `ProductsApiClient`:

- Options: `{ latencyMs = 400, shouldFail?: () => boolean, seedProducts? }`
- Methods (all async): `listProducts()`, `createProduct(input)`, `updateProduct(id, input)`, `deleteProduct(id)`
- Behavior:
  - Simulated network latency on every call.
  - Boundary validation before mutation; fails fast with descriptive error messages.
  - Returns copies of products so callers cannot mutate the store.
  - Seeds four sample products per page load (data resets on reload — accepted tradeoff for a demo).

The app creates one client with `shouldFail: () => simulateErrorsRef.current`, wired to the header checkbox, so toggling "Simulate API errors" makes every subsequent call fail until turned off.

## UI & flows

- **Header**: page title + "Simulate API errors" checkbox (demo control).
- **Toolbar**: "Add product" button opens a modal form.
- **Table**: Name / SKU / Category / Price / Stock columns, Edit and Delete actions per row; friendly empty state when the list is empty.
- **Create/Edit**: modal form with per-field validation errors; API failures are shown as a submit error inside the form (form stays open).
- **Delete**: confirmation dialog naming the product; on failure the dialog stays open with the error message.
- **States demonstrated**: initial loading spinner, error banner with retry button, empty list, disabled controls while requests are in flight.

## Testing plan (Vitest)

- `validateProduct`: valid input plus each rule violation (blank name/SKU, too-long values, duplicate SKU, zero/negative/NaN price, negative/fractional stock).
- `productsApi` (with `latencyMs: 0` for speed): seeded listing, copy semantics, create/update/delete happy paths, rejection on invalid input, rejection when `shouldFail` is true, unknown-id errors.

## Verification steps

1. `npm run typecheck` — strict TypeScript passes.
2. `npm test` — Vitest suite passes.
3. `npm run build` — production build succeeds.
4. Manual pass in the dev server: exercise create, read, update, delete with the error toggle both off and on (including retry after a failed load).

## Future extensions (out of scope)

- Swap the mock API for a real HTTP client (same `ProductsApiClient` interface).
- Add react-router plus additional entities to show reusable CRUD patterns.
- React Testing Library component tests, ESLint config, search/sort/pagination on the table.
