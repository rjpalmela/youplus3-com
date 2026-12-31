// One entry per game. To add a game: add it here, put four characters (name-0..3.webp) and a scene (bg-name.webp) in img/, and give it a colour in style.css.
const GAMES = {
  kart: { name: 'Bairro Kart', url: 'https://kart.youplus3.com/', friends: '?friends', colour: '#ffc72e',
    kind: ['Racing', 'Corridas'], text: ['Kart races through real streets. Start in Rossio, Lisbon, then draw a track around your own block.', 'Corridas de karts em ruas reais. Começa no Rossio e depois desenha uma pista à volta da tua casa.'] },
  nullfront: { name: 'Nullfront', url: 'https://nullfront.youplus3.com/', friends: '?friends', colour: '#8a5cff',
    kind: ['Strategy', 'Estratégia'], text: ['Real-time strategy in a frozen port. Build a base, send in the machines and be the last army standing.', 'Estratégia em tempo real num porto gelado. Constrói a base, envia as máquinas e sê o último exército de pé.'] },
  blockrush: { name: 'Blockrush', url: 'https://blockrush.youplus3.com/', friends: '', colour: '#ff6d56',
    kind: ['Board game', 'Tabuleiro'], text: ['A property board game where everyone rolls at once. The streets, the money and the language are your own.', 'Um jogo de propriedades em que todos lançam os dados ao mesmo tempo, com as ruas, a moeda e a língua de cada um.'] },
  speedyeights: { name: 'Speedy Eights', url: 'https://speedyeights.youplus3.com/', friends: '', colour: '#22c7a9',
    kind: ['Card game', 'Cartas'], text: ['A fast card game where all four pick a card at once. Match the colour or the symbol, and be the first with none left.', 'Um jogo de cartas rápido em que os quatro escolhem ao mesmo tempo. Acerta na cor ou no símbolo e sê o primeiro sem cartas.'] },
  cards: { name: ['Sueca, Hearts and King', 'Sueca, Copas e King'], url: 'https://cartas.youplus3.com/', friends: '', colour: '#2fa878',
    kind: ['Classic cards', 'Cartas clássicas'], text: ['Three card games everyone knows in Portugal, round one table. Traditional rules, and you can change game without getting up.', 'Os três clássicos à mesma mesa, com as regras de sempre. Podem mudar de jogo sem ninguém se levantar.'] },
};
const $ = (s) => document.querySelector(s), ids = Object.keys(GAMES), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
// The page is written in one language. A Portuguese speaker on the English address moves to /pt/, unless they chose English.
const pt = location.pathname.startsWith('/pt'), asked = new URLSearchParams(location.search).get('lang');
if (!pt && !asked && (navigator.language || '').toLowerCase().startsWith('pt')) location.replace('/pt/' + location.hash);
let friend = [true, true, false], game = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'kart';
const L = (en, p) => (pt ? p : en), named = (g) => (Array.isArray(g.name) ? L(...g.name) : g.name);
const PERSON = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><circle cx="10" cy="5.6" r="4"/><path d="M2.6 18.5c0-4.6 3-7.2 7.4-7.200s7.4 2.6 7.4 7.200z"/></svg>';
const CHIP = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M9 1h2v3h5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5zM6.5 8.500v3h2v-3zm5 0v3h2v-3z"/></svg>';

$('.scenes').innerHTML = `<img data-g="${game}" src="/img/bg-${game}.webp" alt="">`;
$('.cast').innerHTML = [0, 1, 2, 3].map((i) => `<div style="--i:${3 - i}"><img alt=""></div>`).join('');

function party() {
  const n = friend.filter(Boolean).length, ai = 3 - n, f = n && L(n > 1 ? `${n} friends` : '1 friend', n > 1 ? `${n} amigos` : '1 amigo'), a = ai && L(`${ai} AI`, `${ai} IA`);
  const who = f && a ? L(`You, ${f} and ${a}`, `Tu, ${f} e ${a}`) : L(`You and ${f || a}`, `Tu e ${f || a}`);
  if ($('#who').textContent !== who) $('#who').textContent = who; // screen readers announce it, so only when it changes
  $('#play').href = GAMES[game].url + (n ? GAMES[game].friends : ''); $('#play').textContent = n ? L('Play with friends', 'Jogar com amigos') : L('Play now', 'Jogar já');
  document.querySelectorAll('.cast div').forEach((d, i) => d.classList.toggle('ai', i > 0 && !friend[i - 1]));
}
function seats() {
  const s = $('.seats'); s.setAttribute('aria-label', L('Who sits in each seat', 'Quem ocupa cada lugar'));
  s.innerHTML = `<div class="you">${PERSON}${L('You', 'Tu')}</div>` + friend.map((f, i) => `<button type="button" data-i="${i}" aria-pressed="${f}" aria-label="${L(`Seat ${i + 2}: friend`, `Lugar ${i + 2}: amigo`)}">${f ? PERSON + L('Friend', 'Amigo') : CHIP + L('AI', 'IA')}</button>`).join('');
}
const title = (s) => { const n = $('#name'); n.textContent = s; n.classList.toggle('long', s.length > 16); };
function show(first) {
  const g = GAMES[game]; document.body.dataset.game = game; $('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--c').trim();
  title(named(g)); $('#text').textContent = L(...g.text);
  const box = $('.scenes'); let bg = box.querySelector(`[data-g=${game}]`);
  if (!bg) { bg = new Image(); bg.alt = ''; bg.dataset.g = game; bg.src = `/img/bg-${game}.webp`; box.append(bg); bg.offsetWidth; }
  const now = game; (bg.decode?.() ?? Promise.resolve()).catch(() => {}).then(() => { if (now === game) for (const b of box.children) b.classList.toggle('on', b === bg); });
  const cast = $('.cast'), pics = [...cast.querySelectorAll('img')]; cast.classList.remove('in'); if (!first) pics.forEach((p) => p.removeAttribute('src'));
  pics.forEach((p, i) => { p.src = `/img/${game}-${i}.webp`; });
  Promise.all(pics.map((p) => p.decode().catch(() => {}))).then(() => { if (now === game && !still) cast.classList.add('in'); });
  document.querySelectorAll('nav button').forEach((b) => b.setAttribute('aria-current', b.dataset.g === game)); party(); fit();
}
function words() {
  $('#big').textContent = L('You + 3', 'Tu + 3'); $('#lang').textContent = pt ? 'English' : 'Português'; $('#lang').lang = pt ? 'en' : 'pt';
  $('#foot').textContent = L('Free, no ads, nothing to install and no personal data needed to play. This page uses no cookies or visitor statistics.', 'Grátis, sem publicidade, sem instalar nada e sem pedir dados pessoais para jogar. Esta página não usa cookies nem estatísticas de visitas.');
  $('nav').setAttribute('aria-label', L('Games', 'Jogos')); $('nav').innerHTML = ids.map((g) => `<button type="button" data-g="${g}" style="--g:${GAMES[g].colour}"><b>${named(GAMES[g])}</b><span>${L(...GAMES[g].kind)}</span></button>`).join('');
  seats();
}
// The headline is as large as its line and the space between the logo and the characters allow.
function fit() {
  // Room for the longest name and description, so that the menu stays still when the game changes.
  const p = $('#text'), n = $('#name'), about = $('.about'), said = [n.textContent, p.textContent]; about.style.minHeight = ''; const tall = Math.max(...ids.map((g) => { title(named(GAMES[g])); p.textContent = L(...GAMES[g].text); return about.offsetHeight; })); title(said[0]); p.textContent = said[1]; about.style.minHeight = tall + 'px';
  const h = $('#big'), box = $('.stage'), range = document.createRange(); h.style.fontSize = '100px'; range.selectNodeContents(h);
  const wide = range.getBoundingClientRect().width, room = box.clientHeight - parseFloat(getComputedStyle(h).bottom) - $('header').offsetHeight - 14;
  h.style.fontSize = Math.max(40, Math.min((box.clientWidth * .94 / wide) * 100, room / .74)) + 'px';
}
// The games take turns on the stage until someone picks a game or a seat. The clock is the line in the menu (style.css).
const wait = new Set(), hold = (why, on) => { wait[on ? 'add' : 'delete'](why); document.body.classList.toggle('hold', wait.size > 0); };
const PAUSE = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><path d="M4 3h4.500v14H4zm7.500 0H16v14h-4.500z"/></svg>', PLAY = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><path d="M5 2.500v15l12-7.500z"/></svg>';
function turns(on) {
  document.body.classList.toggle('auto', on); const b = $('#auto'), t = on ? L('Stop switching games', 'Parar de mudar de jogo') : L('Switch games automatically', 'Mudar de jogo automaticamente');
  b.innerHTML = on ? PAUSE : PLAY; b.title = t; b.setAttribute('aria-label', t); if (on) preload();
}
const after = () => ids[(ids.indexOf(game) + 1) % ids.length];
function preload() { const g = after(); for (const s of [`bg-${g}`, 0, 1, 2, 3]) new Image().src = `/img/${typeof s === 'string' ? s : `${g}-${s}`}.webp`; }
$('nav').addEventListener('animationend', (e) => { if (e.animationName !== 'turn') return; game = after(); show(); preload(); });
$('#auto').onclick = () => turns(!document.body.classList.contains('auto'));
// It waits while someone is about to press something, has scrolled down to read, or is in another tab.
for (const s of ['.seats', '.cta', 'nav']) {
  const el = $(s); el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') hold(s, true); }); el.addEventListener('pointerleave', () => hold(s, false));
  el.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) hold(s + 'key', true); }); el.addEventListener('focusout', () => hold(s + 'key', false));
}
document.addEventListener('visibilitychange', () => hold('tab', document.hidden)); hold('tab', document.hidden);
new IntersectionObserver(([e]) => hold('scroll', e.intersectionRatio < .4), { threshold: .4 }).observe($('.stage'));

const pick = (g) => { if (g === game) return; game = g; history.replaceState(null, '', '#' + g); show(); };

$('.seats').onclick = (e) => {
  const b = e.target.closest('button'); if (!b) return; turns(false); const i = +b.dataset.i; friend[i] = !friend[i]; seats(); party(); $(`.seats [data-i="${i}"]`).focus({ preventScroll: true });
  const d = $('.cast').children[i + 1]; $('.cast').classList.remove('in'); d.classList.remove('hop'); d.offsetWidth; d.classList.add('hop');
};
$('nav').onclick = (e) => { const b = e.target.closest('button'); if (b) { turns(false); pick(b.dataset.g); if (scrollY > 0) scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } };
$('#lang').onclick = () => { location.href = (pt ? '/?lang=en#' : '/pt/#') + game; };
addEventListener('hashchange', () => { const g = location.hash.slice(1); if (ids.includes(g)) { turns(false); pick(g); } });
words(); show(true); turns(!still); fit(); document.fonts.ready.then(fit); addEventListener('resize', fit);
