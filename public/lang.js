// On every page: the language menu, and links to the games that carry the language and the nickname along. Both are kept in
// this browser, in the same place the games read them from (shared.js).
const LANGS = ['en', 'pt', 'fr', 'de', 'es', 'it'];
const read = () => { try { return JSON.parse(localStorage.getItem('you3')) ?? {}; } catch { return {}; } };
const keep = (o) => { try { localStorage.setItem('you3', JSON.stringify({ ...read(), ...o })); } catch { /* private mode */ } };
export const lang = document.documentElement.lang.slice(0, 2);
// A game sends its visitors here with #game&lang=..&nick=..
const parts = location.hash.slice(1).split('&'), came = new URLSearchParams(parts.filter((x) => /^(lang|nick)=/.test(x)).join('&'));
export const hash = parts.find((x) => x && !x.includes('=')) ?? '';
if (LANGS.includes(came.get('lang'))) keep({ lang: came.get('lang') });
if (came.get('nick')) keep({ nick: came.get('nick').slice(0, 16) });
if (parts.length > 1 || came.size) history.replaceState(null, '', location.pathname + location.search + (hash ? '#' + hash : ''));
/** The language this person wants: what they chose, or else the first one the browser asks for that we have. */
export const wanted = () => read().lang ?? navigator.languages.map((l) => l.slice(0, 2).toLowerCase()).find((l) => LANGS.includes(l)) ?? 'en';
/** The address of a game, in the language of this page. */
export const carry = (url) => `${url.split('#')[0]}#lang=${lang}${read().nick ? '&nick=' + encodeURIComponent(read().nick) : ''}`;

const menu = document.getElementById('lang'); const here = menu.value;
menu.onchange = () => { keep({ lang: LANGS.find((l) => menu.value.startsWith(`/${l}/`)) ?? 'en' }); location.href = menu.value + location.hash; };
addEventListener('pageshow', () => { menu.value = here; }); // coming back with the browser's Back button
for (const a of document.querySelectorAll('.langs a')) a.addEventListener('click', () => keep({ lang: a.lang }));
const play = document.querySelector('.page #play'); if (play) play.href = carry(play.href);
