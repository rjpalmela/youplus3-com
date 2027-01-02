# You+3

The front page of [youplus3.com](https://youplus3.com): browser games for one to four players.

| Game | Address | Repository |
|---|---|---|
| Bairro Kart | kart.youplus3.com | bairro-kart |
| Nullfront | nullfront.youplus3.com | nullfront |
| Blockrush | blockrush.youplus3.com | fast-monopoly |
| Speedy Eights | speedyeights.youplus3.com | speedy-eight |
| Last Trick (Sueca, Copas e King) | cartas.youplus3.com | card-games |

    npm start    # http://localhost:3000

The text of every page is in `texts/`, one file per language (`en`, `pt`, `fr`, `de`, `es`, `it`), all with the same parts. `pages.mjs` builds the pages from them and `server.mjs` serves them. English is at `/`, the others at `/pt/`, `/fr/` and so on; `/` sends people on to the language they chose, or to that of their browser. Files are in `public/`. No build step and no dependencies. Railway deploys `main`, with `node server.mjs` as start command and `/health` as health check.

The terms and privacy page of the site and of every game is at `/terms/` (and `/pt/terms/`...), from `terms` in each language file; the games link to it. Update it, and its date, in all six languages whenever a game starts to store or send something new. `CONTACT_NAME` and `CONTACT_EMAIL` (variables on Railway) are shown on it.

## What the games share

- `public/you3.js` is the You+3 button and menu of every game: language, nickname, music and effects, how to play, the other games and the way back here. Edit it here only, then run `node tools/share.mjs`, which copies it and the typeface to the games' repositories next to this one, and publish each game.
- `public/shared.html` and `shared.js` keep those settings for all the games. Each game opens the page in a hidden frame and exchanges messages with it, so what someone chooses in one game is there in the next. No cookies, and nothing goes to the server. Only pages of youplus3.com may frame it.
- Links between the site and the games carry the language and nickname after the `#`.

## Add a game

1. Add it to `GAMES` in `public/main.js`, `pages.mjs` and `public/you3.js`, and its texts to the six files in `texts/`.
2. Put its scene (`bg-name.webp`) and four characters (`name-0.webp` to `name-3.webp`, transparent) in `public/img/`.
3. Give it a colour in `public/style.css`.

In every game, `?friends` opens a room or table straight away. The pictures are rendered from the games' own 3D models. The typeface is Anybody (SIL Open Font License, `public/anybody-license.txt`).

## Search engines

Each game has a page in each language, listed in `/sitemap.xml`. When a page's text changes, change its date too: `UPDATED` (front page) or `updated` (game) in `pages.mjs`. Google reads the sitemap through Search Console. After each deploy the server tells Bing and others through IndexNow; the key is the `.txt` file in `public/`.
