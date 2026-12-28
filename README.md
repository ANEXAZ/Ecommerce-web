# Ecommerce-web

Web client for an e-commerce store. The API is in [Ecommerce-service](https://github.com/ANEXAZ/Ecommerce-service).

**Stack:** React 19, TypeScript, React Router, Vite

## Pages

| Path | What it shows |
|---|---|
| `/products` | Product grid with search, category and price filters, and sorting |
| `/products/:slug` | One product |
| `/signup`, `/login` | Create an account, or log in |
| `/account` | The logged-in user's details |
| `/admin/products` | Add, edit and hide products |
| `/admin/categories` | Add, rename and delete categories |
| `/admin/orders` | Order management |

The admin pages need an admin account. The API's README explains how to create one.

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

## Deploy it

Vercel builds this repository as it is. `vercel.json` passes `/api` on to the backend, so replace `BACKEND-DOMAIN` in it with the backend's address first. There are no secrets or environment variables.

## Structure

Code is grouped by feature. `src/products`, `src/categories`, `src/orders` and `src/user` hold their pages, components, hooks and API calls; `src/common` holds what features share.
