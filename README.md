# Rosha F1 Journal

Run `npm start` from this directory with Node.js 24.2 or newer, then open [the article library](http://127.0.0.1:5173). The site has no runtime dependencies. The server binds to the local computer by default. `HOST` and `PORT` override the defaults.

The published website is [Rosha F1 Journal](https://deepinkgroup.github.io/rosha-f1-journal/).
GitHub Actions builds and publishes the static website whenever main changes.
Run `npm run build` to generate `dist/`. The build uses `GITHUB_REPOSITORY` to set the project path for GitHub Pages.
Only rendered pages and public assets enter the deployment. The source PDF stays outside the repository and build.
GitHub Pages serves static content and controls its own response headers. Client-side reading and capture deterrents remain active.

## Editing and hosting

- `issue.mjs` contains the English regulation adaptation and the independent Bahrain circuit guide. Each `add()` creates one regulation page. Keep chapter numbers in sync when reordering pages.
- `layout.mjs` builds the reading interface. `public/` contains styles, browser controls, local fonts with licences, and two illustrations extracted from the supplied guide.
- Restart the server after edits. Deploy only `server.mjs`, `issue.mjs`, `sakhir.mjs`, `layout.mjs`, `public/` and `package.json`. Keep the source PDF private and avoid serving the workspace as a static directory.

## Reading controls

Use the arrows, swipe horizontally, or move the page slider. Contents lists chapters. All pages shows an overview. The bookmark icon toggles a saved page. Find saved pages in the Bookmarks tab. Bookmarks live in local browser storage.

The reader hides print output, discourages copying and saving, and hides content on detected capture shortcuts, window blur or tab visibility loss. It restores the reading surface when the user returns. The server excludes the original PDF, requests no storage of article responses and illustrations, and disables the page's display-capture API. Windows Snipping Tool can capture pixels before browser events fire or without issuing those events. A reader can still capture the screen or retain data received by their browser. Public FIA references open separately.

## Verification

Run `npm install` to install the development dependencies and `npm test` for route, content and interaction tests. With the matching Chromium installed via `npx playwright-core install chromium`, run `npm run test:browser` for layout and browser tests. Local test previews are written to the ignored `tmp/` directory.
