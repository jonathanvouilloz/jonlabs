// N'est appelé que si aucun fichier de dist/ ni aucune redirection ne correspond : 410 sur /jonvolio, 404 ailleurs.
import gone from '../api/gone.js';

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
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
