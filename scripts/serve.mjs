import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

export function serve(directory, port = 5173) {
  const root = resolve(directory);
  const server = createServer((request, response) => {
    let pathname;
    let search;
    try {
      const url = new URL(request.url, 'http://localhost');
      pathname = decodeURIComponent(url.pathname);
      search = url.search;
    } catch {
      response.writeHead(400); response.end('Bad request'); return;
    }
    const redirect = location => {
      response.writeHead(308, { Location: `${location}${search}` });
      response.end();
    };
    if (pathname === '/index.html') { redirect('/'); return; }
    if (pathname.endsWith('/index.html')) { redirect(pathname.slice(0, -'index.html'.length)); return; }
    if (pathname === '/отзывы/') { redirect('/otzyvy/'); return; }
    if (pathname === '/sitemap_index.xml' || /^\/(?:post|page|service|category|post_tag|author)-sitemap\.xml$/.test(pathname)) { redirect('/sitemap.xml'); return; }
    if (/^\/(?:tag|category|author|speczialisty)\//.test(pathname)) { redirect('/specialisty/'); return; }
    const safePath = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
    let file = join(root, safePath);
    if (!file.startsWith(root)) { response.writeHead(403); response.end('Forbidden'); return; }
    if (pathname !== '/' && !pathname.endsWith('/') && !extname(pathname) && existsSync(join(file, 'index.html'))) {
      redirect(`${pathname}/`);
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file) && !extname(file)) file = join(file, 'index.html');
    if (!existsSync(file) || !statSync(file).isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      createReadStream(join(root, '404.html')).pipe(response);
      return;
    }
    const extension = extname(file);
    const headers = { 'Content-Type': types[extension] || 'application/octet-stream', 'Cache-Control': 'no-cache' };
    let status = 200;
    let streamOptions;
    if (extension === '.mp4') {
      const { size } = statSync(file);
      headers['Accept-Ranges'] = 'bytes';
      headers['Content-Length'] = size;
      const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range || '');
      if (range && (range[1] || range[2])) {
        const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
        const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
        if (start > end) {
          response.writeHead(416, { 'Content-Range': `bytes */${size}` }).end();
          return;
        }
        status = 206;
        streamOptions = { start, end };
        headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
        headers['Content-Length'] = end - start + 1;
      }
    }
    response.writeHead(status, headers);
    if (request.method === 'HEAD') response.end();
    else createReadStream(file, streamOptions).pipe(response);
  });
  server.listen(port, '0.0.0.0', () => console.log(`Сайт доступен: http://localhost:${port}`));
  return server;
}

if (process.argv[1]?.endsWith('serve.mjs')) serve(process.argv[2] || 'dist', Number(process.argv[3]) || 4173);
