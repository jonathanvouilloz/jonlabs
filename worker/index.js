// Appelé pour /videos/* (run_worker_first) et quand aucun fichier de dist/ ni aucune redirection ne correspond.
import gone from '../api/gone.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname.startsWith('/videos/')) {
      const file = await env.ASSETS.fetch(request);
      if (file.status !== 404) return partial(request, file);
    }
    if (pathname === '/jonvolio' || pathname.startsWith('/jonvolio/')) {
      // api/gone.js garde la signature Node de Vercel : page 410 unique pour les deux hébergeurs.
      let body;
      const headers = new Headers();
      const res = { setHeader: (k, v) => headers.set(k, v), end: (html) => (body = html) };
      gone(request, res);
      return new Response(body, { status: res.statusCode, headers });
    }
    // Page demandée par son URL propre : un 404 sous /_astro/ n'hérite pas du cache d'un an.
    const page = await env.ASSETS.fetch(new URL('/404', request.url));
    return new Response(page.body, { status: 404, headers: page.headers });
  },
};

// Les fichiers statiques Cloudflare ignorent l'en-tête Range, dont Safari a besoin pour lire une vidéo.
// shortcut: le fichier entier passe en mémoire (128 Mo par Worker), passer à R2 si une vidéo dépasse 25 Mo.
async function partial(request, file) {
  const headers = new Headers(file.headers);
  headers.set('Accept-Ranges', 'bytes');
  const [, first, last] = request.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/) ?? [];
  const ifRange = request.headers.get('If-Range');
  if (request.method !== 'GET' || file.status !== 200 || !(first || last) || (ifRange && ifRange !== headers.get('ETag'))) {
    return new Response(file.body, { status: file.status, headers });
  }
  const bytes = await file.arrayBuffer();
  const size = bytes.byteLength;
  // « -500 » demande les 500 derniers octets.
  const start = first ? Number(first) : Math.max(0, size - Number(last));
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
