# Mini App — landing page

The public web page for the Mini App, the Telegram Mini App for our wholesale customers (shops).
This repository holds only the page: no app code, no secrets, no customer data.

- `landing/index.html`, `landing/styles.css`, `landing/app.js`, `landing/favicon.svg`: the page (plain HTML/CSS/JS, no build step).
- `.github/workflows/pages.yml`: publishes the `landing/` folder to GitHub Pages on every push to `main`.

## Common changes

Both are at the top of `landing/app.js`:

- `APP_NAME`: the name shown on the page.
- `BOT_LINK`: the Telegram bot, e.g. `'@your_bot'` or `'https://t.me/your_bot'`. While it is empty,
  the "Open in Telegram" buttons scroll to the "How to start" section.

All text is in `landing/app.js` in three languages: Uzbek (`uz`, default), Russian (`ru`) and Tajik (`tg`).
A link can choose the language with `?lang=uz`, `?lang=ru` or `?lang=tg`.

## Preview locally

Open `landing/index.html` in a browser.
