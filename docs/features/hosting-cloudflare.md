# Hébergement Cloudflare Workers

> **Statut** : PRÊT, bascule du domaine à faire · **Préparé** : 2026-12-30 · branche `cloudflare-migration`

## Ce que ça fait
Le site est servi par un Worker Cloudflare `jonlabs` (compte qui détient déjà la zone `jonlabs.ch`) à la place de Vercel. Tout est en fichiers statiques ; le code du Worker ne tourne que pour les vidéos et pour les adresses sans fichier ni redirection (404 et 410).

## Comment ça marche
```
npm run build
  astro build ─► dist/
  postbuild   ─► og-images.mjs, puis cloudflare-assets.mjs (vercel.json ─► dist/_redirects et dist/_headers)
npx wrangler deploy ─► Worker « jonlabs »

/videos/* ─► worker/index.js (réponses partielles 206)
autre requête ─► _redirects (308) ─► fichier de dist/ ─► sinon worker/index.js : 410 sur /jonvolio, 404 ailleurs
```

## Carte du code
| Fichier | Rôle |
|---|---|
| `vercel.json` | **Source unique des redirections**, lue par Vercel et par le script ci-dessous |
| `scripts/cloudflare-assets.mjs` | Traduit `vercel.json` ; le build échoue sur une règle non traduisible (motif, `has`, non permanente) |
| `worker/index.js` | Vidéos lues par morceaux (en-tête Range, exigé par Safari, ignoré par les fichiers statiques Cloudflare), 404 et 410 (la page 410 vient de `api/gone.js`, partagée avec Vercel) |
| `src/pages/404.astro` | Page 404 (Vercel affichait la sienne, Cloudflare n'en a pas) |
| `wrangler.jsonc` | Nom du Worker, dossier servi, barre finale |
| `scripts/check-parity.mjs` | Contrôle d'un déploiement : redirections, sitemap, fichiers, en-têtes, 404, 410 |
| `.github/workflows/scheduled-publish.yml` | Rebuild quotidien par deploy hook |

### Décisions clés
- **`vercel.json` reste la source tant que Vercel sert de retour arrière.** Ensuite : le renommer, supprimer `api/` et déplacer la page 410 dans `worker/`.
- **Barre finale en 308** par une règle `/*/`, comme sur Vercel. `html_handling` seul répond 307, et 404 pour une ancienne URL redirigée écrite avec une barre finale.
- **`noindex` des adresses de test** : la règle de `_headers` porte sur l'hôte `*.workers.dev`. Elle est la même dans tous les déploiements et ne peut pas s'appliquer à `www.jonlabs.ch`.
- **Écarts restants avec Vercel** : un fichier `.html` demandé avec son extension (`/decks/….html`) répond 307 vers l'adresse sans extension au lieu de 200 ; `/index.html` de même.

## Tester
```bash
npm run build
npx wrangler deploy --name jonlabs-test
node scripts/check-parity.mjs https://jonlabs-test.jonathan-vouilloz.workers.dev
```
En local : `npx wrangler dev`, puis le même script sur `http://localhost:8787`.

## Configuration
- Aucune variable d'environnement ni secret de build ou d'exécution : la clé Web3Forms est publique et dans le code.
- Workers Builds (branche `main`) : build `npm run build`, déploiement `npx wrangler deploy`.
- Secret GitHub `DEPLOY_HOOK` : URL du deploy hook Workers Builds. Remplace `VERCEL_DEPLOY_HOOK_URL`.

## Bascule
1. Fusionner la branche dans `main`, puis importer le dépôt dans Workers & Pages (Workers Builds) : le Worker `jonlabs` se crée et se déploie sur son adresse `workers.dev`. Y lancer `check-parity.mjs`.
2. Créer le deploy hook (branche `main`) et le secret GitHub `DEPLOY_HOOK`.
3. Créer la Redirect Rule de la zone, avant de toucher au DNS. Condition : `(http.host eq "jonlabs.ch") or (http.host eq "www.jonlabs.ch" and not ssl)`. Cible dynamique : `concat("https://www.jonlabs.ch", http.request.uri.path)`, statut 308, query string conservée.
4. Noter les enregistrements DNS actuels : A `jonlabs.ch` → `216.150.1.1` ; CNAME `www` → `632f875444654ce9.vercel-dns-017.com`.
5. Supprimer le CNAME `www`, puis ajouter `www.jonlabs.ch` en Custom Domain du Worker. Ne pas y ajouter l'apex : le Worker le servirait en 200 au lieu de rediriger.
6. Remplacer le A de l'apex par `AAAA 100::` proxifié (adresse factice : la Redirect Rule répond avant). Ne pas toucher aux MX et TXT (mail Infomaniak).
7. Contrôler : `node scripts/check-parity.mjs https://www.jonlabs.ch`, puis `curl -sI "https://jonlabs.ch/blog?a=1"` et `curl -sI http://www.jonlabs.ch/` (308 vers `https://www.jonlabs.ch/…`).

**Retour arrière** : retirer le Custom Domain, désactiver la Redirect Rule, remettre les deux enregistrements de l'étape 4 en « DNS only ». Vercel ne sert le site que si son équipe est débloquée.
