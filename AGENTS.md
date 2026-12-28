# Project Instructions

This is the Vite + React (TypeScript) web client for an e-commerce store. The API is a separate Spring Boot project (Ecommerce-service) at `http://localhost:8080`.

## Commands

- `npm run dev` — start Vite (proxies `/api` to `http://localhost:8080`)
- `npm run build` — type-check, then production build
- `npm run typecheck` — type-check only
- `npm run lint` — ESLint
- `npm run preview` — preview the production build

The API must already be running on port 8080. This repo is the UI only.

## Architecture

- Entry: `src/main.tsx` → `src/App.tsx`
- Routes are in `src/App.tsx`. Shop pages are under `/products`, staff pages under `/admin`
- Code is grouped by feature: `src/products/`, `src/categories/`, `src/orders/` and `src/user/` hold their pages, components, hooks, types and API calls; `src/common/` holds what features share
- The backend is the source of truth; its README lists the endpoints
- Call the API with relative `/api/...` paths so the Vite proxy works in dev
- Load data with `useApi`, and send changes with `sendRequest`, which turns API errors into messages for the user
- Never call `fetch` directly for the API: `apiFetch` adds the CSRF token and notices when a session has ended
- `useCurrentUser` tells who is logged in; wrap pages that need a login in `RequireUser`
- Admin pages use `PageHeading`, and `AdminLayout` provides the sidebar
- Product filters live in the page address
- All prices are in EGP; show them with `formatMoney`

## Code Style

- Functional components and hooks only
- Keep components small, and put data loading in hooks
- Keep types strict: no `any`
- Prefer existing CSS variables in `src/index.css` over new CSS libraries
- Handle loading, empty, and error states for every API action
- After create or delete, refresh the list from the server

## Workflow

- After UI changes, run the app and check the changed pages in the browser, on desktop and mobile widths
- Do not add packages unless asked
