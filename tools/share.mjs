// Copies the shared You+3 files to the games, when their repositories are next to this one: node tools/share.mjs
import { copyFile, access } from 'node:fs/promises';
const at = (p) => new URL('../' + p, import.meta.url), up = (p) => new URL('../../' + p, import.meta.url);
for (const [repo, code, font] of [['bairro-kart', 'client/src/you3.js', 'client/public/you3.woff2'], ['nullfront', 'src/you3.js', 'public/you3.woff2'], ['fast-monopoly', 'client/you3.js', 'client/you3.woff2'], ['speedy-eight', 'client/you3.js', 'client/you3.woff2'], ['card-games', 'client/you3.js', 'client/you3.woff2']]) {
  try { await access(up(repo)); } catch { console.log('not here:', repo); continue; }
  await copyFile(at('public/you3.js'), up(`${repo}/${code}`)); await copyFile(at('public/you3.woff2'), up(`${repo}/${font}`)); console.log('copied to', repo);
}
