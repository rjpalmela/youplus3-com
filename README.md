# You+3

The front page of [youplus3.com](https://youplus3.com): browser games for one to four players.

| Game | Address | Repository |
|---|---|---|
| Bairro Kart | kart.youplus3.com | bairro-kart |
| Nullfront | nullfront.youplus3.com | nullfront |
| Blockrush | blockrush.youplus3.com | fast-monopoly |
| Speedy Eights | speedyeights.youplus3.com | speedy-eight |
| Sueca, Copas e King | cartas.youplus3.com | card-games |

    npm start    # http://localhost:3000

The terms and privacy page of the site and of every game is in `terms.mjs`, at `/terms/` and `/pt/terms/`; the games link to it. Update it, and its date, whenever a game starts to store or send something new. `CONTACT_NAME` and `CONTACT_EMAIL` (variables on Railway) are shown on it.

The text of every page is in `pages.mjs`, in English and Portuguese; `server.mjs` builds the pages from it when it starts. Files are in `public/`. No build step and no dependencies. Railway deploys `main`, with `node server.mjs` as start command and `/health` as health check.

## Add a game

1. Add it to `GAMES` in `public/main.js` and, with its texts, in `pages.mjs`.
2. Put its scene (`bg-name.webp`) and four characters (`name-0.webp` to `name-3.webp`, transparent) in `public/img/`.
3. Give it a colour in `public/style.css`.

In Bairro Kart and Nullfront, `?friends` opens a room straight away. The pictures are rendered from the games' own 3D models. The typeface is Anybody (SIL Open Font License, `public/anybody-license.txt`).

## Search engines

Each game has a page in each language, listed in `/sitemap.xml`. Google reads the sitemap through Search Console. After each deploy the server tells Bing and others through IndexNow; the key is the `.txt` file in `public/`.
