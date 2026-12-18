# ophthomedgen-vuetify

Veterinary ophthalmic medication instruction generator, live at https://drugs.vetophtho.org/.

Built with Vue 3, Vuetify 4 and Vite. Requires Node 22 or later (see `.nvmrc`).

## Project setup
```
npm install
```

### Run locally with hot reload
```
npm run dev
```

### Build for production (output in `dist/`)
```
npm run build
npm run preview   # serve the built site locally
```

### Lint
```
npm run lint
```

## Analytics

Production builds include the Google Analytics tag (`G-C9H50HEG1L`, shared with vetophtho.org); it is added in `vite.config.js` and left out of `npm run dev`. Custom events are sent with `trackEvent()` from `src/analytics.js`.

## Deploying

Netlify builds from `master` using `netlify.toml` (`npm run build`, publishes `dist/`, Node 22).
