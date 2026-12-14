# Himal Kitchen – Restaurant Online Ordering PWA

A mobile-first food ordering app built with **Angular 15** and **PrimeNG 15**. No backend: the menu is mock JSON, and the cart and orders are kept in LocalStorage. The restaurant is fictional.

## Features
- Home: hero, search, categories, popular dishes, restaurant info
- Menu: search, category and veg-only filters (kept in the URL)
- Item details bottom sheet: sizes, add-ons, note, quantity. The back button closes it
- Cart: quantity controls, free-delivery progress, order summary
- Checkout: delivery or pickup, validated reactive form, final review
- Order confirmation and order history
- PWA: installable, offline browsing, update notice, app shortcuts
- Responsive: bottom tab bar on phones, top navigation and grids on larger screens

## Run
Requires Node 18.

```bash
npm ci
npm start          # http://localhost:4200 (service worker off in dev)
npm run build      # production build in dist/restaurant-app
npm test           # unit tests (cart logic)
```

To try the PWA locally, serve the production build: `npx http-server dist/restaurant-app -p 8080 -P http://localhost:8080?`

## Structure
```
src/app/
  core/       models, config, services (menu, cart, order, storage, PWA), route guard
  shared/     reusable components (food card, stepper, price summary, empty state), money pipe
  features/   lazy-loaded modules: home, menu, cart, checkout, orders
  layout/     item details sheet
src/assets/
  data/       mock API responses, loaded through core services
  food/       static dish illustrations referenced by the menu data
  icons/      PWA install icons; UI glyphs use PrimeIcons
```

These files are maintained as regular project assets; no asset-generation
script is required. Angular CLI copies `src/assets` to the build output.
`MenuService` loads `assets/data/menu.json`, so replacing the mock with an API
only requires changing that service. Keep image paths in the JSON relative to
the app base URL (for example, `assets/food/steam-momo.svg`).

## Design decisions
- NgModules with lazy-loaded features, preloaded after first paint.
- `CartService` is the single source of truth (RxJS `BehaviorSubject`, persisted on every change).
- Replacing the mock with an API only touches `MenuService` and `OrderService`.
- Name, currency, VAT and delivery rules live in `core/app.config.ts`.

## Deploy
- **GitHub Pages:** push to `main`, then set *Settings → Pages → Source* to **GitHub Actions**.
- **Netlify / Vercel:** import the repository; `netlify.toml` / `vercel.json` hold the settings.
