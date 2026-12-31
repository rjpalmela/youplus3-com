// What every You+3 game shares: the You+3 button and its menu, the six languages, the nickname, the sound levels and the way
// to the other games. This file and you3.woff2 are the same in every game; the original is in the youplus3-com repository
// (public/you3.js). To change it: edit it there, run `node tools/share.mjs`, and publish the games.
export const SITE = 'https://youplus3.com/';
export const LANGS = { pt: 'Português', en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano' };
export const YOU = { pt: 'Tu', en: 'You', fr: 'Toi', de: 'Du', es: 'Tú', it: 'Tu' };
const ORDER = Object.keys(LANGS);
export const GAMES = {
  kart: { name: 'Bairro Kart', url: 'https://kart.youplus3.com/', c: '#ffc72e', on: '#14131a', kind: ['Corridas', 'Racing', 'Course', 'Rennen', 'Carreras', 'Corse'] },
  nullfront: { name: 'Nullfront', url: 'https://nullfront.youplus3.com/', c: '#5b2ad6', on: '#fff', kind: ['Estratégia', 'Strategy', 'Stratégie', 'Strategie', 'Estrategia', 'Strategia'] },
  blockrush: { name: 'Blockrush', url: 'https://blockrush.youplus3.com/', c: '#ff6d56', on: '#14131a', kind: ['Tabuleiro', 'Board game', 'Plateau', 'Brettspiel', 'Tablero', 'Da tavolo'] },
  speedyeights: { name: 'Speedy Eights', url: 'https://speedyeights.youplus3.com/', c: '#22c7a9', on: '#14131a', kind: ['Cartas rápidas', 'Fast cards', 'Cartes rapides', 'Schnelle Karten', 'Cartas rápidas', 'Carte veloci'] },
  cards: { name: 'Last Trick', url: 'https://cartas.youplus3.com/', c: '#12694b', on: '#fff', kind: ['Sueca, Copas e King', 'Sueca, Hearts and King', 'Sueca, Hearts et King', 'Sueca, Hearts und King', 'Sueca, Corazones y King', 'Sueca, Hearts e King'] },
};
// Columns in the order of LANGS.
const T = {
  menu: ['Menu You+3', 'You+3 menu', 'Menu You+3', 'You+3-Menü', 'Menú You+3', 'Menu You+3'], close: ['Fechar', 'Close', 'Fermer', 'Schließen', 'Cerrar', 'Chiudi'],
  lang: ['Língua', 'Language', 'Langue', 'Sprache', 'Idioma', 'Lingua'], music: ['Música', 'Music', 'Musique', 'Musik', 'Música', 'Musica'], fx: ['Efeitos', 'Effects', 'Effets', 'Effekte', 'Efectos', 'Effetti'],
  shared: ['Valem para todos os jogos You+3.', 'These apply to every You+3 game.', 'Valables pour tous les jeux You+3.', 'Gilt für alle You+3-Spiele.', 'Valen para todos los juegos You+3.', 'Valgono per tutti i giochi You+3.'],
  more: ['Mais jogos para ti e até três amigos', 'More games for you and up to three friends', 'D’autres jeux pour toi et jusqu’à trois amis', 'Mehr Spiele für dich und bis zu drei Freunde', 'Más juegos para ti y hasta tres amigos', 'Altri giochi per te e fino a tre amici'],
  all: ['Todos os jogos', 'All games', 'Tous les jeux', 'Alle Spiele', 'Todos los juegos', 'Tutti i giochi'], how: ['Como se joga', 'How to play', 'Comment jouer', 'So wird gespielt', 'Cómo se juega', 'Come si gioca'],
  terms: ['Termos e privacidade', 'Terms and privacy', 'Conditions et confidentialité', 'Nutzung und Datenschutz', 'Términos y privacidad', 'Termini e privacy'],
  full: ['Ecrã inteiro', 'Full screen', 'Plein écran', 'Vollbild', 'Pantalla completa', 'Schermo intero'], go: ['Continuar', 'Continue', 'Continuer', 'Weiter', 'Continuar', 'Continua'],
};
const store = { get: () => { try { return JSON.parse(localStorage.getItem('you3')) ?? {}; } catch { return {}; } }, set: (o) => { try { localStorage.setItem('you3', JSON.stringify(o)); } catch { /* private mode */ } } };
const KEYS = { lang: (v) => ORDER.includes(v), nick: (v) => typeof v === 'string' && v.length <= 16, music: (v) => v >= 0 && v <= 1, fx: (v) => v >= 0 && v <= 1 };
const valid = (o) => Object.fromEntries(Object.entries(o ?? {}).filter(([k, v]) => v != null && KEYS[k]?.(v)));
const browserLang = () => (navigator.languages ?? [navigator.language]).map((l) => String(l ?? '').slice(0, 2).toLowerCase()).find((l) => ORDER.includes(l)) ?? 'en';
// "You", in any language, means that no nickname was chosen.
export function plainNick(text) {
  const n = String(text ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 16);
  return Object.values(YOU).some((y) => y.toLowerCase() === n.toLowerCase()) ? '' : n;
}

let mine = {}; let opt = {}; const heard = new Set(); let frame = null;
export const you3 = {
  get lang() { return mine.lang ?? opt.lang ?? browserLang(); }, get nick() { return mine.nick ?? ''; }, get music() { return mine.music ?? 0.6; }, get fx() { return mine.fx ?? 0.8; },
  /** Tells fn which settings changed, as a list of names. */
  on(fn) { heard.add(fn); return () => heard.delete(fn); },
  set(part) { const p = valid(part); if (change(p)) tell({ set: p }); },
  /** game; old: settings this game kept before they were shared; busy(): in the middle of a game;
   *  how(), full(), leave: { text, note, run }, extra: [{ text, run, stay }] (stay: the menu stays open), as functions read each time the menu opens; open(yes): the menu opened or closed. */
  init(options) {
    opt = options; mine = { ...valid(options.old), ...valid(store.get()) };
    const came = arrive(); Object.assign(mine, came); store.set(mine); share(came); return you3;
  },
  menu: () => openMenu(), close: () => dialog?.close(), get opened() { return !!dialog?.open; },
};
function change(p) { const keys = Object.keys(p).filter((k) => mine[k] !== p[k]); if (!keys.length) return false; Object.assign(mine, p); store.set(mine); for (const fn of heard) fn(keys); return true; }

// Language and nickname also travel after the # of a link, which browsers never send to a server. Read once and removed, so
// that an invitation does not carry them.
function arrive() {
  const parts = location.hash.slice(1).split('&'); const got = parts.filter((x) => /^(lang|nick)=/.test(x)); if (!got.length) return {};
  const q = new URLSearchParams(got.join('&')); const rest = parts.filter((x) => !got.includes(x)).join('&'); history.replaceState(history.state, '', location.pathname + location.search + (rest ? '#' + rest : ''));
  return valid({ lang: q.get('lang'), nick: plainNick(q.get('nick')) || null });
}
const carry = () => `lang=${you3.lang}${you3.nick ? '&nick=' + encodeURIComponent(you3.nick) : ''}`;
const page = () => SITE + (you3.lang === 'en' ? '' : you3.lang + '/');
export const homeUrl = () => `${page()}#${opt.game}&${carry()}`;
export const gameUrl = (id, search = '') => `${GAMES[id].url}${search}#${carry()}`;
export const termsUrl = () => page() + 'terms/';

// One place for all the games: a page of youplus3.com keeps the settings, in the browser and nowhere else. A game asks for them
// when it opens, and works just as well with its own copy when there is no answer.
function share(came) {
  if (!/\.youplus3\.com$/.test(location.hostname)) return;
  frame = document.createElement('iframe'); frame.src = SITE + 'shared.html'; frame.hidden = true; frame.tabIndex = -1; frame.setAttribute('aria-hidden', 'true');
  addEventListener('message', (e) => {
    if (e.origin + '/' !== SITE || e.source !== frame?.contentWindow || !e.data?.you3) return;
    const all = valid(e.data.you3); const own = Object.fromEntries(Object.entries(mine).filter(([k, v]) => all[k] === undefined && v !== undefined));
    if (Object.keys(came).length) Object.assign(all, came); change(all); if (Object.keys(came).length || Object.keys(own).length) tell({ set: { ...own, ...came } });
  });
  frame.onload = () => tell({ get: true }); (document.body ?? document.documentElement).append(frame);
}
const tell = (m) => { try { frame?.contentWindow?.postMessage({ you3: m }, SITE); } catch { /* the game keeps its own copy */ } };

// ---- the button and the menu, drawn the same way everywhere -------------------------------------------------------------
const t = (k) => T[k][ORDER.indexOf(you3.lang)];
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) { if (v == null || v === false) continue; if (k.startsWith('on')) e[k] = v; else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v); } e.append(...kids.flat(5).filter((x) => x != null && x !== false)); return e; };
const draw = (html) => { const x = document.createElement('template'); x.innerHTML = html; return x.content.firstChild; };
const MARK = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="4" width="26" height="26" rx="7"/><circle cx="47" cy="17" r="8"/><circle cx="17" cy="47" r="8"/><circle cx="47" cy="47" r="8"/></svg>';
const CSS = `:host{all:initial;font:500 16px/1.4 Anybody,system-ui,sans-serif;color:#fff}*{box-sizing:border-box;margin:0}[hidden]{display:none!important}
button,select,input,a{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid #ffc72e;outline-offset:2px}
.logo{display:inline-flex;align-items:center;gap:9px;height:44px;padding:0 14px 0 10px;border:0;border-radius:12px;background:#fff;color:#14131a;font-weight:850;font-stretch:115%;font-size:17px;white-space:nowrap;box-shadow:0 2px 14px rgba(0,0,0,.25)}.logo svg{width:24px;height:24px;fill:currentColor;flex:none}.logo .bars{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;margin-left:3px}
.logo.small{width:44px;padding:0;justify-content:center;gap:0}.logo:hover{background:#ffe9a6}
dialog{position:fixed;inset:0;margin:auto;padding:0;border:0;width:min(600px,94vw);max-width:none;height:fit-content;max-height:min(94dvh,760px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;border-radius:18px;background:#14131a;color:#fff;box-shadow:0 20px 80px rgba(0,0,0,.6);user-select:none;-webkit-user-select:none}dialog::backdrop{background:rgba(20,19,26,.62)}
.head{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:12px;padding:10px 12px 10px 16px;background:var(--c);color:var(--on)}.head svg{width:26px;height:26px;fill:currentColor;flex:none}.head b{font-weight:850;font-stretch:115%;font-size:19px}.head span{flex:1;font-weight:700;opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.x{width:44px;height:44px;padding:0;border:0;border-radius:12px;background:rgba(0,0,0,.16);display:grid;place-items:center}.x svg{fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
.body{display:grid;gap:14px;padding:16px}.acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.acts button{min-height:46px;padding:8px 12px;border:0;border-radius:12px;background:#2b2935;font-weight:700}.acts button:hover{background:#3a3747}.acts .main{background:#ffc72e;color:#14131a}.acts .main:hover{background:#ffd663}
.set{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}.set label{display:grid;gap:5px;font-size:14px;color:#b9b6c6;min-width:0}.set :is(input[type=text],select){height:44px;width:100%;border:1.5px solid #4a4759;border-radius:10px;background:#1f1d28;color:#fff;padding:0 11px;font-size:16px;user-select:text;-webkit-user-select:text}
.level{display:flex;align-items:center;gap:8px;height:44px}.level button{width:44px;height:44px;flex:none;border:0;border-radius:10px;background:#2b2935;color:#fff;padding:10px}.level button svg{display:block;width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.level input{flex:1;min-width:0;height:44px;margin:0;accent-color:#ffc72e;touch-action:pan-x}
.note{font-size:14px;color:#b9b6c6}h2{font-size:17px;font-weight:800;font-stretch:108%;line-height:1.2}
.games{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:9px}.games a{display:block;min-width:0;padding:11px 13px;border-radius:12px;background:var(--c);color:var(--on);text-decoration:none;line-height:1.2}.games b{display:block;font-weight:850;font-stretch:112%;font-size:16.5px}.games span{font-size:13.5px}.games a:hover{filter:brightness(1.08)}
.foot{display:flex;flex-wrap:wrap;gap:4px 20px}.foot a{display:inline-block;padding:8px 0;color:#fff}.four{grid-template-columns:repeat(4,1fr)}
.out{color:var(--you3-ink,#fff)}@media (max-width:620px){.four{grid-template-columns:1fr 1fr}}@media (max-width:420px){.set{grid-template-columns:1fr}}@media (max-height:480px){.body{gap:11px;padding:12px 14px}.head{padding-block:6px}.logo{height:42px}.logo.small{width:42px}}`;
const NOTE = 'M9 18V5l11-2v13M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z'; const LOUD = 'M4 9v6h4l6 5V4L8 9zM17.500 8.500a5 5 0 0 1 0 7';
const icon = (d, off) => draw(`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/>${off ? '<path d="M3 3l18 18"/>' : ''}</svg>`);
const shade = (host) => { const s = host.attachShadow({ mode: 'open' }); s.append(el('style', {}, CSS)); return s; };
const tiles = (cls = '') => el('div', { class: 'games ' + cls }, Object.entries(GAMES).filter(([id]) => id !== opt.game).map(([id, g]) => el('a', { href: gameUrl(id), style: `--c:${g.c};--on:${g.on}` }, el('b', {}, g.name), el('span', {}, g.kind[ORDER.indexOf(you3.lang)]))));

/** The nickname field: shows "You" until someone types, and a click on that selects it. */
export function nickInput() {
  return el('input', { type: 'text', maxlength: 16, autocomplete: 'nickname', spellcheck: 'false', value: you3.nick || YOU[you3.lang], onfocus: (e) => e.target.select(), onclick: (e) => { if (!plainNick(e.target.value)) e.target.select(); },
    oninput: (e) => you3.set({ nick: plainNick(e.target.value) }), onblur: (e) => { e.target.value = you3.nick || YOU[you3.lang]; } });
}
export function langSelect() { const s = el('select', { onchange: () => you3.set({ lang: s.value }) }, Object.entries(LANGS).map(([k, n]) => el('option', { value: k, selected: k === you3.lang }, n))); s.value = you3.lang; return s; }
let dialog = null; const last = { music: 0.6, fx: 0.8 };
function level(k, d) {
  const b = el('button', { type: 'button' }); const r = el('input', { type: 'range', min: 0, max: 1, step: 0.05, value: you3[k], 'aria-label': t(k) });
  const show = () => { b.replaceChildren(icon(d, !you3[k])); b.setAttribute('aria-label', t(k)); b.setAttribute('aria-pressed', String(you3[k] > 0)); if (you3[k]) last[k] = you3[k]; };
  r.oninput = () => { you3.set({ [k]: +r.value }); show(); }; b.onclick = () => { you3.set({ [k]: you3[k] ? 0 : last[k] }); r.value = you3[k]; show(); }; show();
  return el('label', {}, t(k), el('div', { class: 'level' }, b, r));
}
function openMenu() {
  if (dialog?.open) return; const host = el('div'); const root = shade(host); const g = GAMES[opt.game]; const busy = !!opt.busy?.();
  const act = (text, run, cls, stay) => el('button', { type: 'button', class: cls, onclick: () => { if (stay) { run(); fill(); } else { d.close(); run(); } } }, text);
  const fill = () => {
    const leave = opt.leave?.(); const how = opt.how; const full = opt.full && document.fullscreenEnabled;
    d.replaceChildren(el('div', { class: 'head', style: `--c:${g.c};--on:${g.on}` }, draw(MARK), el('b', {}, 'You+3'), el('span', {}, g.name), el('button', { type: 'button', class: 'x', 'aria-label': t('close'), onclick: () => d.close() }, icon('M6 6l12 12M18 6L6 18'))),
      el('div', { class: 'body' }, busy ? el('div', { class: 'acts' }, act(t('go'), () => {}, 'main'), leave ? act(leave.text, leave.run) : null) : null, busy && leave?.note ? el('p', { class: 'note' }, leave.note) : null,
        el('div', { class: 'set' }, busy ? null : [el('label', {}, 'Nickname', nickInput()), el('label', {}, t('lang'), langSelect())], level('music', NOTE), level('fx', LOUD)), busy ? null : el('p', { class: 'note' }, t('shared')),
        el('div', { class: 'acts' }, how ? act(t('how'), how) : null, full ? act(t('full'), opt.full) : null, (opt.extra?.() ?? []).map((x) => act(x.text, x.run, '', x.stay)), !busy && leave ? act(leave.text, leave.run) : null),
        busy ? null : el('div', {}, el('h2', {}, t('more')), tiles()), el('div', { class: 'foot' }, busy ? null : el('a', { href: homeUrl() }, t('all')), el('a', { href: termsUrl(), target: '_blank', rel: 'noopener' }, t('terms')))));
    d.setAttribute('aria-label', t('menu'));
  };
  const d = dialog = el('dialog'); fill(); root.append(d); document.body.append(host); const stop = you3.on((k) => { if (k.includes('lang')) fill(); });
  // The game underneath hears neither keys nor clicks.
  for (const e of ['keydown', 'keyup', 'pointerdown', 'pointerup', 'click', 'wheel']) host.addEventListener(e, (x) => x.stopPropagation());
  d.onclick = (e) => { if (e.target === d) d.close(); }; d.onclose = () => { stop(); host.remove(); dialog = null; opt.open?.(false); }; d.showModal(); opt.open?.(true);
}
class Button extends HTMLElement {
  connectedCallback() { if (this.shadowRoot) return; const s = shade(this); const small = this.hasAttribute('small'); const b = el('button', { type: 'button', class: 'logo' + (small ? ' small' : ''), onclick: openMenu }, draw(MARK), small ? null : ['You+3', draw('<svg class="bars" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12"/></svg>')]); const name = () => { b.setAttribute('aria-label', t('menu')); b.title = t('menu'); }; name(); this.off = you3.on(name); s.append(b); }
}
// On a light background a game gives its own text colour in --you3-ink.
class More extends HTMLElement {
  connectedCallback() { if (this.shadowRoot) return; const s = shade(this); const box = el('div', { class: 'out' }); const fill = () => box.replaceChildren(el('h2', {}, t('more')), tiles('four')); fill(); you3.on(fill); s.append(box); }
}
if (!customElements.get('you3-button')) {
  customElements.define('you3-button', Button); customElements.define('you3-more', More);
  // Fonts do not load from inside a shadow root.
  document.head.append(el('style', {}, "@font-face{font-family:Anybody;src:url(/you3.woff2) format('woff2');font-weight:100 900;font-stretch:50% 150%;font-display:swap}you3-button{display:inline-block;line-height:0}you3-more{display:block}"));
}
