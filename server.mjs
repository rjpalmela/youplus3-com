// Serves the pages from pages.mjs and the files in public/. No dependencies.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { SITE, pages, sitemap } from './pages.mjs';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'public'), port = Number(process.env.PORT) || 3000, cache = new Map();
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };
const text = (body, type) => ({ body: Buffer.from(body), type, gz: gzipSync(body) });
const made = new Map([...pages(await readFile(new URL('shell.html', import.meta.url), 'utf8'), { name: process.env.CONTACT_NAME, email: process.env.CONTACT_EMAIL })].map(([k, v]) => [k, text(v, types['.html'])])); made.set('/sitemap.xml', text(sitemap(), 'application/xml; charset=utf-8'));
async function load(path) {
  if (cache.has(path)) return cache.get(path);
  const body = await readFile(path), type = types[extname(path)] ?? 'application/octet-stream', f = { body, type, gz: /text|svg/.test(type) ? gzipSync(body) : null };
  cache.set(path, f); return f;
}
const server = createServer(async (req, res) => {
  try {
    if (req.method !== 'GET' && req.method !== 'HEAD') return void res.writeHead(405).end();
    const at = new URL(req.url, 'http://x'), url = decodeURIComponent(at.pathname);
    if (url === '/health') return void res.writeHead(200).end('ok');
    if (req.headers.host === 'www.youplus3.com') return void res.writeHead(301, { Location: 'https://youplus3.com' + at.pathname + at.search }).end();
    if (made.has(url + '/')) return void res.writeHead(301, { Location: url + '/' + at.search }).end();
    const path = normalize(join(root, url)); if (!path.startsWith(root + sep)) return void res.writeHead(403).end();
    const f = made.get(url) ?? await load(path), zip = f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] ?? ''), body = zip ? f.gz : f.body;
    res.writeHead(200, { 'Content-Type': f.type, 'Content-Length': body.length, Vary: 'Accept-Encoding', 'Cache-Control': /webp|woff2/.test(f.type) ? 'public, max-age=86400' : 'no-cache', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors " + (url === '/shared.html' ? 'https://*.youplus3.com' : "'none'") + "; base-uri 'none'", ...(zip && { 'Content-Encoding': 'gzip' }) });
    res.end(req.method === 'HEAD' ? undefined : body);
  } catch (e) { res.writeHead(e?.code === 'ENOENT' || e?.code === 'EISDIR' ? 404 : 400).end(); }
});
server.listen(port, () => {
  console.log(`You+3 on port ${port}`); if (process.env.RAILWAY_ENVIRONMENT_NAME !== 'production') return;
  // Tells Bing, DuckDuckGo's main source, and other IndexNow search engines that the pages may have changed. Google uses the sitemap.
  const key = '7c1f0a94e2b84d6fa35d90c6be1728f3', urlList = [...made.keys()].filter((k) => k.endsWith('/')).map((k) => SITE + k);
  setTimeout(() => fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ host: 'youplus3.com', key, urlList }) }).then((r) => console.log('IndexNow', r.status), (e) => console.log('IndexNow', e.message)), 60000).unref();
});
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(); setTimeout(() => process.exit(0), 300); });
