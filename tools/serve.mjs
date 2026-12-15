// Static server for trying the app: node tools/serve.mjs [port] [--lan]
// --lan also lets a phone on the same Wi-Fi open it (no install over plain http).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = Number(process.argv.find((arg) => /^\d+$/.test(arg)) ?? 5178);
const lan = process.argv.includes('--lan');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

createServer(async (req, res) => {
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://local').pathname);
    let file = join(root, path);
    if (!file.startsWith(root)) throw new Error('outside the app folder');
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Não encontrado');
  }
}).listen(port, lan ? '0.0.0.0' : '127.0.0.1', () => {
  console.log(`Polvo em http://localhost:${port}`);
  if (!lan) return;
  for (const net of Object.values(networkInterfaces()).flat()) {
    if (net.family === 'IPv4' && !net.internal) console.log(`No celular (mesmo Wi-Fi): http://${net.address}:${port}`);
  }
});
