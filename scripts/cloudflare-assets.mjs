// Écrit dist/_redirects et dist/_headers pour Cloudflare (postbuild).
// Source unique des redirections : vercel.json, lisible par les deux hébergeurs (docs/features/hosting-cloudflare.md).
import { readFileSync, writeFileSync } from 'node:fs';

const { redirects, headers } = JSON.parse(readFileSync('vercel.json', 'utf-8'));

const rules = redirects.map((r) => {
  const { source, destination, permanent, ...rest } = r;
  // Seules les redirections exactes et permanentes sont traduites : tout autre motif doit casser le build, pas disparaître.
  if (!permanent || Object.keys(rest).length || /[:*()\s]/.test(source)) {
    throw new Error(`vercel.json : redirection non traduisible pour Cloudflare : ${JSON.stringify(r)}`);
  }
  return `${source} ${destination} 308`;
});
// Équivalent de "trailingSlash": false (html_handling seul répondrait 307, et rien pour une ancienne URL redirigée).
rules.push('/*/ /:splat 308');
if (rules.length > 2000) throw new Error('_redirects : limite Cloudflare de 2000 règles dépassée');

const headerRules = headers.map(({ source, headers: list }) => {
  const pattern = source.replace('(.*)', '*');
  if (/[()]/.test(pattern)) throw new Error(`vercel.json : en-tête non traduisible pour Cloudflare : ${source}`);
  return [pattern, ...list.map(({ key, value }) => `  ${key}: ${value}`)].join('\n');
});
// En-têtes que Vercel posait de lui-même (noms de fichiers hachés, HSTS).
headerRules.push(
  '/_astro/*\n  Cache-Control: public, max-age=31536000, immutable',
  '/*\n  Strict-Transport-Security: max-age=63072000',
  // Cloudflare n'annonce pas l'encodage des fichiers texte : sans lui, le navigateur casse les accents de llms.txt.
  '/*.txt\n  Content-Type: text/plain; charset=utf-8',
  '/*.md\n  Content-Type: text/markdown; charset=utf-8',
  // Adresses de test et de préversion seulement : la règle porte sur l'hôte, elle ne peut pas toucher www.jonlabs.ch.
  'https://:worker.:account.workers.dev/*\n  X-Robots-Tag: noindex',
);

writeFileSync('dist/_redirects', rules.join('\n') + '\n');
writeFileSync('dist/_headers', headerRules.join('\n\n') + '\n');
console.log(`cloudflare: ${rules.length} redirections, ${headerRules.length} règles d'en-tête`);
