# You+3

The front page of [youplus3.com](https://youplus3.com): browser games for one to four players.

| Game | Address | Repository |
|---|---|---|
| Bairro Kart | kart.youplus3.com | bairro-kart |
| Nullfront | nullfront.youplus3.com | nullfront |
| Blockrush | blockrush.youplus3.com | fast-monopoly |

    npm start    # http://localhost:3000

Plain HTML, CSS and JavaScript in `public/`, served by `server.mjs`. No build step and no dependencies. Railway deploys `main`, with `node server.mjs` as start command and `/health` as health check.

## Add a game

1. Add it to `GAMES` in `public/main.js`.
2. Put its scene (`bg-name.webp`) and four characters (`name-0.webp` to `name-3.webp`, transparent) in `public/img/`.
3. Give it a colour in `public/style.css`.

In Bairro Kart and Nullfront, `?friends` opens a room straight away. The pictures are rendered from the games' own 3D models. The typeface is Anybody (SIL Open Font License, `public/anybody-license.txt`).
