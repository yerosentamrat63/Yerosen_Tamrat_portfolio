# Yerosen Tamrat — Portfolio

[View the live portfolio](https://yerosen-portfolio.vercel.app)

Built with Vite, Motion and interactive project screenshots. The gallery supports scrolling, keyboard navigation, dark mode and reduced motion.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Production build and browser tests

```sh
npm run build
npx playwright install chromium
npm test
```

The build writes static files to `dist/`. The browser tests use Playwright Chromium and write local screenshots.

## Editing projects

Edit the project descriptions and links in `main.js`. The screenshot sets and viewer live in `previews.js`, with assets in `media/` and styling in `screens.css`. Scroll behavior and gallery styling live in `motion.js` and `gallery.css`.

## Preview sources

- PushOff uses four screens from the original Push-Up Off design prototype.
- Hindsight uses [home and receipt screenshots](https://github.com/yerosentamrat63/hindsight/tree/HEAD/docs).
- NetMog uses the [repository screenshot](https://github.com/yerosentamrat63/NetMog/blob/HEAD/docs/screenshot.png).
- Laura shows the [public website](https://laura-drab.vercel.app) with movie imagery from TMDB.
- Telegram Agent shows the [committed frontend](https://github.com/yerosentamrat63/telegram-agent/tree/530f5c5201de9d31564335b476f2b99aab2af993/frontend) rendered with empty demo data.
- Kignit shows the [public detector and scale reference](https://kignit.vercel.app).
