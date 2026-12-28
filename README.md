# Ecommerce-web

Web client for an e-commerce store. The API is in [Ecommerce-service](https://github.com/ANEXAZ/Ecommerce-service).

**Stack:** React 19, TypeScript, Vite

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

Code is grouped by feature. `src/orders` holds the orders page with its components, hooks and API calls; `src/common` holds what features share.
