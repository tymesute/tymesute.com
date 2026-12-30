# tymesute.com

My personal website, live at [www.tymesute.com](https://www.tymesute.com). It's a single page with my experience, projects, photos and contact links, plus a light and dark mode.

Built with React and Vite, and hosted on GitHub Pages.

## Run it

Needs Node 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| To change | Edit |
|---|---|
| Text, experience, projects, links and the Spotify track | `src/data.js` |
| Layout, photos and logos | `src/App.jsx` |
| Colors, fonts and spacing | `src/index.css` |
| Image files | `src/assets/` |

## Deploy

Pushing to `main` builds the site and publishes it to the `gh-pages` branch with [GitHub Actions](.github/workflows/deploy.yml). Don't edit `gh-pages` by hand, because each deploy replaces it.
