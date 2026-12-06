import { createServer } from 'http';
import { readFileSync, existsSync, statSync } from 'fs';
import { extname, join, normalize, sep } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dir = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2',
};

createServer((req, res) => {
  // strip query/hash, decode Latvian characters, block "../" escapes
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  let file = normalize(join(__dir, urlPath));
  if (!file.startsWith(__dir + sep) && file !== __dir) { res.writeHead(403); return res.end('Forbidden'); }

  // /kontakti/ -> /kontakti/index.html
  if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');

  if (existsSync(file)) {
    res.writeHead(200, { 'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(readFileSync(file));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<!doctype html><meta charset="utf-8"><title>Nav atrasts</title><body style="font-family:system-ui;padding:40px"><h1>Šī lapa vēl nav izveidota</h1><p><a href="/">Uz sākumu</a></p>');
  }
}).listen(PORT, () => console.log(`http://localhost:${PORT}`));
