# Ecommerce-web

Web client for an e-commerce store. The API is in [Ecommerce-service](https://github.com/ANEXAZ/Ecommerce-service).

**Stack:** React 19, TypeScript, React Router, Vite

## Pages

| Path | What it shows |
|---|---|
| `/products` | Product grid with search, category and price filters, and sorting |
| `/products/:slug` | One product |
| `/admin/products` | Add, edit and hide products |
| `/admin/categories` | Add, rename and delete categories |
| `/admin/orders` | Order management |

There is no login yet, so the admin pages are open.

## Run it

You need Node.js, and the API running at `http://localhost:8080`.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Check it

```bash
npm run lint
npm run build
```

`build` also type-checks the code.

## Structure

Code is grouped by feature. `src/products`, `src/categories` and `src/orders` hold their pages, components, hooks and API calls; `src/common` holds what features share.
