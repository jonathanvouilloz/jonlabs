// rehype-cta-links — un paragraphe qui ne contient qu'un lien devient un bouton :
// [**texte**](url) ou **[texte](url)** = bouton plein, [texte](url) = bouton contour.
// Le CSS ne voit pas les nœuds texte, d'où ce marquage au build.
const only = (node) => {
  const kids = node.children.filter((c) => !(c.type === 'text' && !c.value.trim()));
  return kids.length === 1 && kids[0].type === 'element' ? kids[0] : null;
};

function walk(node) {
  for (const child of node.children ?? []) {
    if (child.type === 'element' && child.tagName === 'p') {
      const el = only(child);
      const strongOut = el?.tagName === 'strong' && only(el);
      const a = el?.tagName === 'a' ? el : strongOut?.tagName === 'a' ? strongOut : null;
      if (a) {
        const primary = !!strongOut || only(a)?.tagName === 'strong';
        a.properties.className = ['v2-btn', ...(primary ? [] : ['v2-btn-ghost'])];
        // La flèche sort du texte (s'il y en avait une) pour glisser seule au survol.
        let last = a;
        while (last.children?.length) last = last.children[last.children.length - 1];
        if (last.type === 'text') last.value = last.value.replace(/\s*→\s*$/, '');
        a.children.push({ type: 'element', tagName: 'span', properties: { className: ['v2-art-arrow'], ariaHidden: 'true' }, children: [{ type: 'text', value: '→' }] });
        child.properties.className = ['v2-art-cta'];
      }
    } else walk(child);
  }
}

export default function rehypeCtaLinks() {
  return (tree) => walk(tree);
}
