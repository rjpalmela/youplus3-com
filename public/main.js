// One entry per game. To add a game: add it here, put four characters (name-0..3.webp) and a scene (bg-name.webp) in img/, and give it a colour in style.css.
import { carry, hash, lang, wanted } from './lang.js';
// Every text is a list in this order. The address of a page says its language; the English one sends people on to their own.
const ORDER = ['en', 'pt', 'fr', 'de', 'es', 'it'], L = (...t) => t[ORDER.indexOf(lang)];
if (location.pathname === '/' && wanted() !== 'en' && !new URLSearchParams(location.search).has('lang')) location.replace(`/${wanted()}/${location.hash}`);
const GAMES = {
  kart: { name: 'Bairro Kart', url: 'https://kart.youplus3.com/', colour: '#ffc72e', kind: ['Racing', 'Corridas', 'Course', 'Rennen', 'Carreras', 'Corse'],
    text: ['Kart races through real streets. Start in Rossio, Lisbon, then draw a track around your own block.', 'Corridas de karts em ruas reais. Começa no Rossio e depois desenha uma pista à volta da tua casa.', 'Des courses de karts dans de vraies rues. Commence au Rossio, à Lisbonne, puis dessine un circuit autour de chez toi.', 'Kartrennen auf echten Straßen. Starte am Rossio in Lissabon und zeichne dann eine Strecke um deinen Block.', 'Carreras de karts en calles reales. Empieza en Rossio, Lisboa, y luego dibuja un circuito alrededor de tu casa.', 'Gare di kart su strade vere. Comincia da Rossio, a Lisbona, poi disegna un circuito intorno a casa tua.'] },
  nullfront: { name: 'Nullfront', url: 'https://nullfront.youplus3.com/', colour: '#8a5cff', kind: ['Strategy', 'Estratégia', 'Stratégie', 'Strategie', 'Estrategia', 'Strategia'],
    text: ['Real-time strategy in a frozen port. Build a base, send in the machines and be the last army standing.', 'Estratégia em tempo real num porto gelado. Constrói a base, envia as máquinas e sê o último exército de pé.', 'De la stratégie en temps réel dans un port gelé. Construis ta base, envoie les machines et sois la dernière armée debout.', 'Echtzeitstrategie in einem vereisten Hafen. Baue eine Basis, schick die Maschinen los und bleib als letzte Armee übrig.', 'Estrategia en tiempo real en un puerto helado. Construye la base, envía las máquinas y sé el último ejército en pie.', 'Strategia in tempo reale in un porto ghiacciato. Costruisci la base, manda le macchine e resta l’ultimo esercito in piedi.'],
    phone: ['Not made for phones: it needs a mouse and a large screen.', 'Não está otimizado para telemóvel: precisa de rato e de um ecrã grande.', 'Pas optimisé pour les téléphones : il faut une souris et un grand écran.', 'Nicht für Handys gemacht: Es braucht eine Maus und einen großen Bildschirm.', 'No está optimizado para móviles: necesita ratón y una pantalla grande.', 'Non è ottimizzato per i telefoni: servono un mouse e uno schermo grande.'] },
  blockrush: { name: 'Blockrush', url: 'https://blockrush.youplus3.com/', colour: '#ff6d56', kind: ['Board game', 'Tabuleiro', 'Plateau', 'Brettspiel', 'Tablero', 'Da tavolo'],
    text: ['A property board game where everyone rolls at once, or in turns in Classic mode. The streets and the money are your own.', 'Um jogo de propriedades em que todos lançam os dados ao mesmo tempo, ou à vez no modo Clássico, com as ruas e a moeda de cada um.', 'Un jeu de propriétés où tout le monde lance les dés en même temps, ou chacun son tour en mode Classique, avec tes rues et ta monnaie.', 'Ein Immobilienspiel, bei dem alle gleichzeitig würfeln, oder der Reihe nach im Modus Klassisch. Mit deinen Straßen und deiner Währung.', 'Un juego de propiedades en el que todos tiran a la vez, o por turnos en el modo Clásico, con tus calles y tu moneda.', 'Un gioco di proprietà in cui tutti tirano i dadi insieme, o a turno in modalità Classico, con le tue vie e la tua moneta.'] },
  speedyeights: { name: 'Speedy Eights', url: 'https://speedyeights.youplus3.com/', colour: '#22c7a9', kind: ['Fast cards', 'Cartas rápidas', 'Cartes rapides', 'Schnelle Karten', 'Cartas rápidas', 'Carte veloci'],
    text: ['A fast card game where all four pick a card at once. Match the colour or the symbol, and be the first with none left.', 'Um jogo de cartas rápido em que os quatro escolhem ao mesmo tempo. Acerta na cor ou no símbolo e sê o primeiro sem cartas.', 'Un jeu de cartes rapide où les quatre choisissent en même temps. Suis la couleur ou le symbole et sois le premier sans cartes.', 'Ein schnelles Kartenspiel, bei dem alle vier gleichzeitig wählen. Bediene Farbe oder Symbol und werde als Erster fertig.', 'Un juego de cartas rápido en el que los cuatro eligen a la vez. Acierta el color o el símbolo y sé el primero sin cartas.', 'Un gioco di carte veloce in cui i quattro scelgono insieme. Abbina il colore o il simbolo e resta senza carte per primo.'] },
  cards: { name: 'Last Trick', url: 'https://cartas.youplus3.com/', colour: '#2fa878', kind: ['Sueca, Hearts and King', 'Sueca, Copas e King', 'Sueca, Hearts et King', 'Sueca, Hearts und King', 'Sueca, Corazones y King', 'Sueca, Hearts e King'],
    text: ['Sueca, Hearts and King, three classic card games round one table. Traditional rules, and you can change game without getting up.', 'Sueca, Copas e King, os três clássicos à mesma mesa, com as regras de sempre. Podem mudar de jogo sem ninguém se levantar.', 'Sueca, Hearts et King, trois classiques autour d’une même table. Les règles traditionnelles, et on change de jeu sans se lever.', 'Sueca, Hearts und King, drei klassische Kartenspiele an einem Tisch. Traditionelle Regeln, und ihr wechselt das Spiel, ohne aufzustehen.', 'Sueca, Corazones y King, tres clásicos en la misma mesa. Las reglas de siempre, y podéis cambiar de juego sin levantaros.', 'Sueca, Hearts e King, tre classici allo stesso tavolo. Le regole di sempre, e potete cambiare gioco senza alzarvi.'] },
};
const $ = (s) => document.querySelector(s), ids = Object.keys(GAMES), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let friend = [true, true, false], game = ids.includes(hash) ? hash : 'kart';
const PERSON = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><circle cx="10" cy="5.6" r="4"/><path d="M2.6 18.5c0-4.6 3-7.2 7.4-7.200s7.4 2.6 7.4 7.200z"/></svg>';
const CHIP = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" d="M9 1h2v3h5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5zM6.5 8.500v3h2v-3zm5 0v3h2v-3z"/></svg>';

$('.scenes').innerHTML = `<img data-g="${game}" src="/img/bg-${game}.webp" alt="">`;
$('.cast').innerHTML = [0, 1, 2, 3].map((i) => `<div style="--i:${3 - i}"><img alt=""></div>`).join('');

const YOU = L('You', 'Tu', 'Toi', 'Du', 'Tú', 'Tu'), AI = L('AI', 'IA', 'IA', 'KI', 'IA', 'IA');
function party() {
  const n = friend.filter(Boolean).length, ai = 3 - n, f = n && n + ' ' + (n > 1 ? L('friends', 'amigos', 'amis', 'Freunde', 'amigos', 'amici') : L('friend', 'amigo', 'ami', 'Freund', 'amigo', 'amico')), a = ai && `${ai} ${AI}`;
  const who = `${YOU}${f && a ? `, ${f}` : ''} ${L('and', 'e', 'et', 'und', 'y', 'e')} ${a || f}`;
  if ($('#who').textContent !== who) $('#who').textContent = who; // screen readers announce it, so only when it changes
  $('#play').href = carry(GAMES[game].url + (n ? '?friends' : '')); $('#play').textContent = n ? L('Play with friends', 'Jogar com amigos', 'Jouer avec des amis', 'Mit Freunden spielen', 'Jugar con amigos', 'Gioca con gli amici') : L('Play now', 'Jogar já', 'Jouer', 'Sofort spielen', 'Jugar ya', 'Gioca subito');
  document.querySelectorAll('.cast div').forEach((d, i) => d.classList.toggle('ai', i > 0 && !friend[i - 1]));
}
const FRIEND = L('Friend', 'Amigo', 'Ami', 'Freund', 'Amigo', 'Amico');
function seats() {
  const s = $('.seats'); s.setAttribute('aria-label', L('Who sits in each seat', 'Quem ocupa cada lugar', 'Qui occupe chaque place', 'Wer auf welchem Platz sitzt', 'Quién ocupa cada sitio', 'Chi occupa ogni posto'));
  s.innerHTML = `<div class="you">${PERSON}${YOU}</div>` + friend.map((f, i) => `<button type="button" data-i="${i}" aria-pressed="${f}" aria-label="${`${L('Seat', 'Lugar', 'Place', 'Platz', 'Sitio', 'Posto')} ${i + 2}: ${FRIEND}`}">${f ? PERSON + FRIEND : CHIP + AI}</button>`).join('');
}
// On a phone, a game that needs a computer says so before anyone opens it.
const phone = matchMedia('(max-width:760px),(pointer:coarse) and (max-height:520px)'), note = (g) => (phone.matches && g.phone ? L(...g.phone) : '');
const fill = (g) => { $('#name').textContent = g.name; $('#text').textContent = L(...g.text); $('#note').textContent = note(g); };
function show(first) {
  const g = GAMES[game]; document.body.dataset.game = game; $('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--c').trim();
  fill(g);
  const box = $('.scenes'); let bg = box.querySelector(`[data-g=${game}]`);
  if (!bg) { bg = new Image(); bg.alt = ''; bg.dataset.g = game; bg.src = `/img/bg-${game}.webp`; box.append(bg); bg.offsetWidth; }
  const now = game; (bg.decode?.() ?? Promise.resolve()).catch(() => {}).then(() => { if (now === game) for (const b of box.children) b.classList.toggle('on', b === bg); });
  const cast = $('.cast'), pics = [...cast.querySelectorAll('img')]; cast.classList.remove('in'); if (!first) pics.forEach((p) => p.removeAttribute('src'));
  pics.forEach((p, i) => { p.src = `/img/${game}-${i}.webp`; });
  Promise.all(pics.map((p) => p.decode().catch(() => {}))).then(() => { if (now === game && !still) cast.classList.add('in'); });
  document.querySelectorAll('nav button').forEach((b) => b.setAttribute('aria-current', b.dataset.g === game)); party(); fit();
}
function words() {
  $('#big').textContent = `${YOU} + 3`;
  $('#foot').textContent = L('Free, no ads, nothing to install and no personal data needed to play. No cookies: your language, nickname and sound levels stay in this browser.', 'Grátis, sem publicidade, sem instalar nada e sem pedir dados pessoais para jogar. Sem cookies: a língua, o nickname e o som ficam neste browser.', 'Gratuit, sans publicité, rien à installer et aucune donnée personnelle demandée pour jouer. Sans cookies : la langue, le nickname et le son restent dans ce navigateur.', 'Kostenlos, ohne Werbung, ohne Installation und ohne persönliche Daten. Keine Cookies: Sprache, Nickname und Lautstärke bleiben in diesem Browser.', 'Gratis, sin publicidad, sin instalar nada y sin pedir datos personales para jugar. Sin cookies: el idioma, el nickname y el sonido se quedan en este navegador.', 'Gratis, senza pubblicità, niente da installare e nessun dato personale per giocare. Niente cookie: lingua, nickname e audio restano in questo browser.');
  $('nav').setAttribute('aria-label', L('Games', 'Jogos', 'Jeux', 'Spiele', 'Juegos', 'Giochi')); $('nav').innerHTML = ids.map((g) => `<button type="button" data-g="${g}" style="--g:${GAMES[g].colour}"><b>${GAMES[g].name}</b><span>${L(...GAMES[g].kind)}</span></button>`).join('');
  seats();
}
// The headline is as large as its line and the space between the logo and the characters allow.
function fit() {
  // Room for the longest name and description, so that the menu stays still when the game changes.
  const about = $('.about'); about.style.minHeight = ''; const tall = Math.max(...ids.map((g) => { fill(GAMES[g]); return about.offsetHeight; })); fill(GAMES[game]); about.style.minHeight = tall + 'px';
  const h = $('#big'), box = $('.stage'), range = document.createRange(); h.style.fontSize = '100px'; range.selectNodeContents(h);
  const wide = range.getBoundingClientRect().width, room = box.clientHeight - parseFloat(getComputedStyle(h).bottom) - $('header').offsetHeight - 14;
  h.style.fontSize = Math.max(40, Math.min((box.clientWidth * .94 / wide) * 100, room / .74)) + 'px';
}
// The games take turns on the stage until someone picks a game or a seat. The clock is the line in the menu (style.css).
const wait = new Set(), hold = (why, on) => { wait[on ? 'add' : 'delete'](why); document.body.classList.toggle('hold', wait.size > 0); };
const PAUSE = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><path d="M4 3h4.500v14H4zm7.500 0H16v14h-4.500z"/></svg>', PLAY = '<svg viewBox="0 0 20 20" width="18" aria-hidden="true" fill="currentColor"><path d="M5 2.500v15l12-7.500z"/></svg>';
function turns(on) {
  document.body.classList.toggle('auto', on); const b = $('#auto'), t = on ? L('Stop switching games', 'Parar de mudar de jogo', 'Arrêter le défilement des jeux', 'Spielwechsel anhalten', 'Dejar de cambiar de juego', 'Ferma il cambio dei giochi') : L('Switch games automatically', 'Mudar de jogo automaticamente', 'Faire défiler les jeux', 'Spiele automatisch wechseln', 'Cambiar de juego automáticamente', 'Cambia gioco automaticamente');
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
addEventListener('hashchange', () => { const g = location.hash.slice(1); if (ids.includes(g)) { turns(false); pick(g); } });
words(); show(true); turns(!still); fit(); document.fonts.ready.then(fit); addEventListener('resize', fit);
