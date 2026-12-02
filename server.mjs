import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const port = Number(process.env.PORT ?? 4173);
const publicRoot = fileURLToPath(new URL('./public', import.meta.url));
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const security = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff',
};

createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let path;
  try {
    path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400).end('Invalid URL');
    return;
  }

  if (path === '/' || path === '/mintora') {
    response.writeHead(302, { Location: '/mintora/' }).end();
    return;
  }

  if (path.startsWith('/mintora/') && !extname(path)) path = '/mintora/index.html';
  const file = resolve(publicRoot, '.' + path);
  const type = types[extname(file)];
  if (!file.startsWith(publicRoot + sep) || !type || path.includes('\0')) {
    response.writeHead(404).end('File not found');
    return;
  }

  try {
    const body = await readFile(file);
    response.writeHead(200, { ...security, 'Content-Type': type, 'Cache-Control': 'no-cache' });
    response.end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR' || error.code === 'EISDIR') {
      response.writeHead(404).end('File not found');
      return;
    }
    console.error(error);
    response.writeHead(500).end('Unable to load Mintora');
  }
}).listen(port, '127.0.0.1', () => console.log(`Mintora is running at http://127.0.0.1:${port}/mintora/`));
