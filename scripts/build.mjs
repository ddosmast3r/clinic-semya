import { cpSync, existsSync, readFileSync, readdirSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { doctors } from '../src/data/doctors.js';
import { services } from '../src/data/services.js';
import { prices } from '../src/data/prices.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'out');
const dist = join(root, 'dist');
const temporary = join(root, '.dist-next');
const previous = join(root, '.dist-previous');
const staticPaths = ['', 'nashi-uslugi', 'specialisty', 'czeny', 'o-klinike', 'otzyvy', 'contacts', 'liczenzii', 'privacy-policy'];
const pagePaths = [...staticPaths, ...services.map(service => `service/${service.slug}`), ...doctors.map(doctor => doctor.slug)];

if (doctors.length !== 21) throw new Error(`Ожидался 21 специалист, получено: ${doctors.length}`);
if (services.length !== 6) throw new Error(`Ожидалось 6 направлений, получено: ${services.length}`);
if (prices.length !== 8 || prices.reduce((sum, category) => sum + category.items.length, 0) !== 101) throw new Error('Прайс должен содержать 8 категорий и 101 услугу');
if (new Set(doctors.map(doctor => doctor.slug)).size !== doctors.length) throw new Error('Обнаружены повторяющиеся адреса профилей');
doctors.filter(doctor => doctor.photo).forEach(doctor => {
  const photoPath = doctor.photo.split(/[?#]/)[0];
  if (!existsSync(join(out, photoPath))) throw new Error(`Фотография не найдена в экспорте: ${doctor.photo}`);
});
if (!existsSync(out)) throw new Error('Next.js не создал каталог out/');
pagePaths.forEach(path => {
  if (!existsSync(join(out, path, 'index.html'))) throw new Error(`Страница не экспортирована: /${path}${path ? '/' : ''}`);
});
if (!existsSync(join(out, '404.html'))) throw new Error('Не экспортирована страница 404.html');
const sitemap = readFileSync(join(out, 'sitemap.xml'), 'utf8');
const sitemapCount = (sitemap.match(/<url>/g) || []).length;
if (sitemapCount !== pagePaths.length) throw new Error(`Sitemap должен содержать ${pagePaths.length} URL, получено: ${sitemapCount}`);

const missing = new Set();
pagePaths.forEach(path => {
  const html = readFileSync(join(out, path, 'index.html'), 'utf8');
  for (const match of html.matchAll(/(?:href|src|action|poster)="(\/[^"]*)"/g)) {
    const pathname = match[1].split(/[?#]/)[0];
    if (!pathname) continue;
    const target = pathname.endsWith('/') ? join(out, pathname, 'index.html') : join(out, pathname);
    if (!existsSync(target)) missing.add(`/${path}${path ? '/' : ''} → ${pathname}`);
  }
});
if (missing.size) throw new Error(`Нерабочие внутренние ссылки:\n${[...missing].join('\n')}`);

rmSync(temporary, { recursive: true, force: true });
rmSync(previous, { recursive: true, force: true });
cpSync(out, temporary, { recursive: true });
try {
  if (existsSync(dist)) renameSync(dist, previous);
  renameSync(temporary, dist);
} catch (error) {
  if (existsSync(previous) && !existsSync(dist)) renameSync(previous, dist);
  throw error;
}
rmSync(previous, { recursive: true, force: true });
const files = readdirSync(dist, { recursive: true, withFileTypes: true }).filter(entry => entry.isFile()).length;
console.log(`Готово: ${pagePaths.length} страниц, ${doctors.length} специалист, 101 услуга в прайсе, ${files} файлов в dist/`);
