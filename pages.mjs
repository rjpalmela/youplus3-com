// Builds every page of the site from texts/, one file per language. server.mjs calls it when it starts.
import * as en from './texts/en.mjs';
import * as pt from './texts/pt.mjs';
import * as fr from './texts/fr.mjs';
import * as de from './texts/de.mjs';
import * as es from './texts/es.mjs';
import * as it from './texts/it.mjs';
export const SITE = 'https://youplus3.com';
const TEXT = { en, pt, fr, de, es, it }, LANGS = Object.keys(TEXT), NAME = { pt: 'Português', en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano' };
const T = Object.fromEntries(LANGS.map((l) => [l, { path: l === 'en' ? '/' : `/${l}/`, ...TEXT[l].site }])), TERMS = Object.fromEntries(LANGS.map((l) => [l, TEXT[l].terms]));
const html = (l) => `<html lang="${l === 'pt' ? 'pt-PT' : l}">`;
// The day the text of the front page last changed, and of each game's page: lastmod in the sitemap. Keep them true, or Google ignores them.
const UPDATED = '2027-01-02';
const GAMES = [
  { id: 'kart', updated: '2026-12-31', slug: 'bairro-kart', name: 'Bairro Kart', url: 'https://kart.youplus3.com/' },
  { id: 'nullfront', updated: '2026-12-31', slug: 'nullfront', name: 'Nullfront', url: 'https://nullfront.youplus3.com/' },
  { id: 'blockrush', updated: '2027-01-02', slug: 'blockrush', name: 'Blockrush', url: 'https://blockrush.youplus3.com/' },
  { id: 'speedyeights', updated: '2027-01-02', slug: 'speedy-eights', name: 'Speedy Eights', url: 'https://speedyeights.youplus3.com/' },
  { id: 'cards', updated: '2026-12-31', slug: 'sueca-copas-king', name: 'Last Trick', url: 'https://cartas.youplus3.com/' },
].map((g) => ({ ...g, ...Object.fromEntries(LANGS.map((l) => [l, TEXT[l].games[g.id]])) }));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const at = (l, g) => T[l].path + (g ? g.slug + '/' : '');
const faq = (q) => q.map(([a, b]) => `<div><h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('');
const data = (o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o }).replace(/</g, '\\u003c')}</script>`;
const head = (l, g, title, desc, image) => `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE + at(l, g)}">
${LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${SITE + at(x, g)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${SITE + at('en', g)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="You+3"><meta property="og:url" content="${SITE + at(l, g)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE + image}"><meta name="twitter:card" content="summary_large_image">`;

const LEGAL = { slug: 'terms' }, legal = (l) => `<a href="${at(l, LEGAL)}">${TERMS[l].h1}</a>`;
// The menu is quick to use (lang.js); the links work without JavaScript and are what search engines follow.
const choose = (l, g) => `<select id="lang" aria-label="${T[l].lang}">${Object.keys(NAME).map((x) => `<option value="${at(x, g)}" lang="${x}"${x === l ? ' selected' : ''}>${NAME[x]}</option>`).join('')}</select>`;
const langs = (l, g) => `<p class="langs">${Object.keys(NAME).filter((x) => x !== l).map((x) => `<a href="${at(x, g)}" lang="${x}" hreflang="${x}">${NAME[x]}</a>`).join(' ')}</p>`;
const top = (l, g) => { const t = T[l]; return `<header><a class="logo" href="${t.path}" aria-label="You+3: ${t.back}"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="4" width="26" height="26" rx="7"/><circle cx="47" cy="17" r="8"/><circle cx="17" cy="47" r="8"/><circle cx="47" cy="47" r="8"/></svg><span>You+3</span></a>${choose(l, g)}</header>`; };
const links = '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/icon-180.png"><link rel="preload" href="/you3.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css"><script type="module" src="/lang.js"></script>';
/** The one terms and privacy page, for the site and every game. who: { name, email }. */
function terms(l, who) {
  const t = TERMS[l], mail = who.email && `<a href="mailto:${esc(who.email)}">${esc(who.email)}</a>`, contact = [who.name && esc(who.name), mail].filter(Boolean).join(', '), parts = [...t.parts, ['contact', t.contact, `<p>${contact ? `${t.who}: ${contact}` : t.none}</p>`]];
  return `<!doctype html>
${html(l)}<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${head(l, LEGAL, t.title, t.desc, '/og.jpg')}
<meta name="theme-color" content="#ffc72e">${links}
</head><body class="terms">
${top(l, LEGAL)}
<main><div class="band"><h1>${t.h1}</h1><p>${t.lead}</p><ul class="jump">${parts.map(([id, name]) => `<li><a href="#${id}">${name}</a></li>`).join('')}</ul></div>
<div class="text"><p class="date">${t.date}</p>${parts.map(([id, name, html]) => `<section id="${id}"><h2>${name}</h2>${html}</section>`).join('')}</div></main>
<footer>${langs(l, LEGAL)}</footer>
</body></html>`;
}

function home(l, shell) {
  const t = T[l];
  const more = `<section class="more"><h2>${t.h2}</h2><p class="intro">${t.intro}</p><div class="games">${GAMES.map((g) => `<article class="${g.id}"><h3><a href="${at(l, g)}">${g.name}</a></h3><p>${esc(g[l].short)}</p><p><a href="${at(l, g)}" aria-label="${t.more}: ${g.name}">${t.more}</a></p></article>`).join('')}</div><div class="faq">${faq(t.q)}</div></section>`;
  return shell.replace('<html lang="en">', html(l)).replace('<!--head-->', head(l, null, t.title, t.desc, '/og.jpg') + data({ '@type': 'WebSite', name: 'You+3', alternateName: ['YouPlus3', 'You Plus Three', 'youplus3.com'], url: SITE + '/' })).replace('<!--more-->', more).replace('<!--choose-->', choose(l)).replace('<!--legal-->', legal(l)).replace('<!--langs-->', langs(l));
}
function game(l, g) {
  const t = T[l], c = g[l];
  return `<!doctype html>
${html(l)}<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
${head(l, g, c.title, c.desc, `/img/bg-${g.id}.webp`)}
<meta name="theme-color" content="#14131a">${links}
${data({ '@type': 'VideoGame', name: g.name, url: SITE + at(l, g), description: c.desc, image: `${SITE}/img/bg-${g.id}.webp`, genre: c.genre, gamePlatform: 'Web browser', applicationCategory: 'Game', operatingSystem: 'Any', playMode: ['SinglePlayer', 'MultiPlayer'], numberOfPlayers: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 4 }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR', availability: 'https://schema.org/InStock' } })}
</head><body class="page" data-game="${g.id}">
${top(l, g)}
<main><div class="stage"><div class="scenes"><img class="on" data-g="${g.id}" src="/img/bg-${g.id}.webp" alt="${esc(`${g.name}: ${c.short}`)}" width="1920" height="1080"></div><div class="cast" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<div><img src="/img/${g.id}-${i}.webp" alt=""></div>`).join('')}</div></div>
<section class="panel lead"><p class="name">${g.name}</p><h1>${esc(c.h1)}</h1><p>${esc(c.lead)}</p><a id="play" href="${g.url}">${t.play}</a></section>
<section class="more"><h2>${t.how}</h2><div class="faq">${faq(c.parts)}</div><h2>${t.faq}</h2><div class="faq">${faq(c.q)}</div><h2>${t.others}</h2><div class="games">${GAMES.filter((x) => x !== g).map((x) => `<article class="${x.id}"><h3><a href="${at(l, x)}">${x.name}</a></h3><p>${esc(x[l].short)}</p></article>`).join('')}</div></section></main>
<footer><p>${legal(l)}</p>${langs(l, g)}</footer>
</body></html>`;
}
/** Every page of the site, by address. */
export function pages(shell, who = {}) {
  const m = new Map(); for (const l of LANGS) { m.set(at(l), home(l, shell)); m.set(at(l, LEGAL), terms(l, who)); for (const g of GAMES) m.set(at(l, g), game(l, g)); } return m;
}
export const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${[null, ...GAMES].flatMap((g) => LANGS.map((l) => `<url><loc>${SITE + at(l, g)}</loc><lastmod>${g ? g.updated : UPDATED}</lastmod>${LANGS.map((x) => `<xhtml:link rel="alternate" hreflang="${x}" href="${SITE + at(x, g)}"/>`).join('')}</url>`)).join('\n')}\n${GAMES.map((g) => `<url><loc>${g.url}</loc></url>`).join('\n')}\n</urlset>\n`;
