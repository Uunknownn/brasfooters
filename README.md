# Brasfooters

Browser football manager template: Vue 3 (Composition API), Vue Router, Vite.

```bash
npm install
npm run dev
npm run build
```

## Structure

- `src/modules/<feature>/`: routes, views, composables and game logic for one feature
- `src/shared/`: components and styles used across modules
- `src/router/`: combines the module routes

## Deploy

Set **Settings → Pages → Source** to **GitHub Actions**. Every push to `main` then deploys.

## Dados dos elencos

Somente futebol masculino, gerados por `node scripts/build-data.mjs` a partir de
[linha-de-fundo-brasileirao](https://github.com/pentecdw/linha-de-fundo-brasileirao) (valores de origem: Transfermarkt).
O talento (overall) é uma estimativa dessa base.
