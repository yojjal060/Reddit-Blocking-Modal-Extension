# Blocking Modal Remover

A minimal Chrome extension that removes any element with the id `blocking-modal` from pages you visit.

## What it does

- Removes `#blocking-modal` on initial page load.
- Watches for dynamic DOM updates and removes newly injected matches.
- Runs a periodic fallback sweep for late async inserts.

## Project structure

- `manifest.json`: Extension configuration.
- `scripts/content.js`: Content script that removes `#blocking-modal`.
- `images/`: Extension icons.

## Load in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select this project folder.

When you make code changes, click **Reload** on the extension card.

## Customize target selector

Edit `TARGET_SELECTOR` in `scripts/content.js`:

```js
const TARGET_SELECTOR = "#blocking-modal";
```

Use a class selector (for example, `.blocking-modal`) if the site uses classes instead of an id.
