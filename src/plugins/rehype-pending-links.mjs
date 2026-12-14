// rehype-pending-links — un lien vers un article du blog pas encore publié (brouillon ou
// pubDate future) est rendu en texte simple. Le rebuild quotidien le rend cliquable le jour
// de sa publication : on peut donc mailler vers un article programmé sans créer de 404.
import { readFileSync, readdirSync } from 'node:fs';

const DIR = './src/content/blog';

function pendingSlugs() {
  const now = Date.now();
  const set = new Set();
  for (const file of readdirSync(DIR).filter((f) => /\.mdx?$/.test(f))) {
    const raw = readFileSync(`${DIR}/${file}`, 'utf-8').slice(0, 3000);
    const date = raw.match(/^pubDate:\s*['"]?(\d{4}-\d{2}-\d{2}(?:T[\d:.]+Z)?)/m)?.[1];
    const draft = /^draft:\s*true/m.test(raw);
    if (draft || (date && new Date(date).getTime() > now)) set.add(file.replace(/\.mdx?$/, ''));
  }
  return set;
}

function walk(node, pending) {
  if (!node.children) return;
  for (const child of node.children) {
    const href = child.type === 'element' && child.tagName === 'a' && String(child.properties?.href ?? '');
    const slug = href && href.match(/^(?:https:\/\/www\.jonlabs\.ch)?\/blog\/([a-z0-9-]+)\/?(?:[#?].*)?$/)?.[1];
    if (slug && pending.has(slug)) {
      child.tagName = 'span';
      child.properties = {};
    }
    walk(child, pending);
  }
}

export default function rehypePendingLinks() {
  return (tree) => walk(tree, pendingSlugs());
}
