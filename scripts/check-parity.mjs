// Compare un déploiement au comportement attendu de vercel.json et au contenu de dist/ (après npm run build).
// Usage : node scripts/check-parity.mjs https://jonlabs-test.<compte>.workers.dev
import { readFileSync, readdirSync } from 'node:fs';

const base = process.argv[2]?.replace(/\/$/, '');
if (!base) throw new Error('Usage : node scripts/check-parity.mjs <url>');
const noindexHost = base.endsWith('.workers.dev');
const failures = [];
const counts = {};
const get = (path) => fetch(base + path, { redirect: 'manual' });

function expect(group, path, field, actual, expected) {
  if (actual !== expected) failures.push(`[${group}] ${path} : ${field} = ${actual}, attendu ${expected}`);
}

async function redirect(group, path, target, status = 308) {
  const res = await get(path);
  expect(group, path, 'statut', res.status, status);
  expect(group, path, 'cible', res.headers.get('location'), target);
}

async function run(group, items, check) {
  counts[group] = items.length;
  const queue = [...items];
  await Promise.all(
    Array.from({ length: 20 }, async () => {
      for (let item; (item = queue.shift()) !== undefined; ) {
        await check(item).catch((e) => failures.push(`[${group}] ${JSON.stringify(item)} : ${e.message}`));
      }
    }),
  );
}

const { redirects } = JSON.parse(readFileSync('vercel.json', 'utf-8'));
await run('redirections', redirects, async ({ source, destination }) => {
  await redirect('redirections', source, destination);
  const [path, hash] = destination.split('#');
  await redirect('redirections', `${source}?a=1&b=é`, `${path}?a=1&b=%C3%A9${hash ? `#${hash}` : ''}`);
});
await run('cibles', [...new Set(redirects.map((r) => r.destination.split('#')[0]))], async (path) =>
  expect('cibles', path, 'statut', (await get(path)).status, 200),
);
// Variante avec barre finale d'une ancienne URL : elle doit finir sur la même cible.
await run('redirections, barre finale', redirects.filter((r) => !r.source.endsWith('/')), async ({ source, destination }) => {
  let path = `${source}/`;
  for (let hops = 0; hops < 3; hops++) {
    const res = await get(path);
    if (res.status !== 308) break;
    path = res.headers.get('location');
  }
  expect('redirections, barre finale', `${source}/`, 'cible finale', path, destination);
});

const sitemap = [...readFileSync('dist/sitemap-0.xml', 'utf-8').matchAll(/<loc>https:\/\/www\.jonlabs\.ch([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
await run('sitemap', sitemap, async (path) => {
  const res = await get(path);
  expect('sitemap', path, 'statut', res.status, 200);
  const canonical = (await res.text()).match(/rel="canonical" href="([^"]+)"/)?.[1];
  expect('sitemap', path, 'canonical', canonical?.replace(/\/$/, ''), `https://www.jonlabs.ch${path}`.replace(/\/$/, ''));
  if (path !== '/') await redirect('sitemap', `${path}/`, path);
});

const files = readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && !f.name.startsWith('_'))
  .map((f) => `${f.parentPath}/${f.name}`.slice('dist'.length))
  // Les .html sont servis sans extension ; une redirection passe avant le fichier, comme sur Vercel.
  .map((file) => ({ file, path: file.replace(/\/index\.html$/, '').replace(/\.html$/, '') || '/' }));
const sources = new Set(redirects.map((r) => r.source));
const hidden = files.filter(({ path }) => sources.has(path)).map(({ path }) => path);
if (hidden.length) console.log('Pages générées mais masquées par une redirection :', hidden.join(', '));
await run('fichiers', files.filter(({ path }) => !sources.has(path)), async ({ file, path }) => {
  const res = await get(path.split('/').map(encodeURIComponent).join('/'));
  expect('fichiers', path, 'statut', res.status, 200);
  expect('fichiers', path, 'contenu identique', Buffer.from(await res.arrayBuffer()).equals(readFileSync(`dist${file}`)), true);
  expect('fichiers', path, 'HSTS', res.headers.get('strict-transport-security'), 'max-age=63072000');
  expect('fichiers', path, 'noindex', /noindex/.test(res.headers.get('x-robots-tag') ?? ''), noindexHost || path.startsWith('/tools/'));
  if (path.endsWith('.txt')) expect('fichiers', path, 'type', res.headers.get('content-type'), 'text/plain; charset=utf-8');
  const cache = path.startsWith('/_astro/') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate';
  expect('fichiers', path, 'cache', res.headers.get('cache-control'), cache);
});

await run('410', ['/jonvolio', '/jonvolio/blog', '/jonvolio/blog/a?b=1'], async (path) =>
  expect('410', path, 'statut', (await get(path)).status, 410),
);
await run('404', ['/inconnu', '/blog/inconnu', '/_astro/inconnu.js', '/videos/inconnu.mp4', '/About', '/jonvolio-x'], async (path) => {
  const res = await get(path);
  expect('404', path, 'statut', res.status, 404);
  expect('404', path, 'page 404', (await res.text()).includes('Page introuvable'), true);
  expect('404', path, 'cache', /immutable/.test(res.headers.get('cache-control') ?? ''), false);
});
const video = files.find(({ path }) => path.endsWith('.mp4'));
const content = readFileSync(`dist${video.file}`);
const size = content.length;
await run('vidéo par morceaux', [['0-1', 0, 2], ['100-', 100, size], ['-500', size - 500, size], [`0-${size * 2}`, 0, size]], async ([range, from, to]) => {
  const res = await fetch(base + video.path, { headers: { Range: `bytes=${range}` } });
  expect('vidéo par morceaux', range, 'statut', res.status, 206);
  expect('vidéo par morceaux', range, 'content-range', res.headers.get('content-range'), `bytes ${from}-${to - 1}/${size}`);
  expect('vidéo par morceaux', range, 'contenu', Buffer.from(await res.arrayBuffer()).equals(content.subarray(from, to)), true);
});
const outside = await fetch(base + video.path, { headers: { Range: `bytes=${size}-` } });
expect('vidéo par morceaux', 'hors fichier', 'statut', outside.status, 416);
// Une barre finale ne doit jamais envoyer vers un autre site.
await run('redirection ouverte', ['//example.com/', '/%5Cexample.com/'], async (path) => {
  const target = (await get(path)).headers.get('location') ?? '/';
  expect('redirection ouverte', path, 'hôte', new URL(target, base).host, new URL(base).host);
});

console.log(counts);
if (failures.length) {
  console.error(`${failures.length} écart(s)\n${failures.join('\n')}`);
  process.exit(1);
}
console.log('Aucun écart.');
