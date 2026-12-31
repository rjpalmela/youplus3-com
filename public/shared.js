// Keeps the settings that every You+3 game shares (language, nickname and sound) in this browser. The games open this page,
// unseen, and talk to it with messages; only pages of youplus3.com get an answer. See you3.js.
const read = () => { try { return JSON.parse(localStorage.getItem('you3')) ?? {}; } catch { return {}; } };
addEventListener('message', (e) => {
  if (!/^https:\/\/([a-z0-9-]+\.)?youplus3\.com$/.test(e.origin)) return; const m = e.data?.you3; if (!m) return;
  if (m.set && typeof m.set === 'object') { const o = read(); for (const k of ['lang', 'nick', 'music', 'fx']) if (k in m.set) o[k] = m.set[k]; try { localStorage.setItem('you3', JSON.stringify(o)); } catch { /* private mode */ } }
  if (m.get) e.source.postMessage({ you3: read() }, e.origin);
});
