# HANDOFF — 2026-12-18 (main = rebrand-v2, en production)

## Features actives
| Feature | Fichier | Statut |
|---------|---------|--------|
| Hébergement Cloudflare (remplace Vercel) | docs/features/hosting-cloudflare.md | **EN PRODUCTION 30.12** — `www.jonlabs.ch` servi par le Worker `jonlabs`, `check-parity.mjs` sans écart. Publication à chaque push sur `main` et chaque matin (deploy hook). Reste : envoi réel du formulaire de contact et lecture des vidéos sur Safari, non testés |
| Lisibilité des articles (liens, boutons, titres) et mise à jour du top VPS Hermes | `src/styles/v2.css` (bloc « Page article »), `src/plugins/rehype-cta-links.mjs`, `src/content/blog/meilleurs-vps-hermes-agent-suisse.md` | **EN LIGNE 18.12** (`458d016`, `3160c12`) — vérifié par `npm run build` (réussi), capture du build local à 1440 et 390 px, puis `curl` en production : la fiche Hikube et le bouton de `/blog/geo-seo-ia` sont servis. Reste : fiche hosttech sans capture (le site bloque le navigateur automatisé, abandonné par Jonathan), animation de survol pas vue en mouvement, prix Hikube relevés une seule fois le 18.12 (les autres datent du 12.10), captures prises depuis une IP hors Suisse (Hetzner, Exoscale, Metanet en anglais ou allemand) |
| Page vidéos YouTube | `src/pages/videos-youtube.astro` + liste `src/data/hub.ts` | **EN LIGNE 30.11** (`70fc2c9`) — vérifié par `curl` : `https://www.jonlabs.ch/videos-youtube` répond 200 avec 15 `VideoObject`, l'accueil met le Nod en avant. Reste : contrôler le dock mobile à 5 liens sur écran étroit ; descriptions des vidéos = titre (récupérer celles de YouTube si on veut mieux). Nouvelle vidéo = une ligne en tête de `videos` |
| Plan éditorial fin 2026 (systèmes et agents IA) | docs/features/plan-editorial-fin-2026.md | **EN COURS 19.11** — 15 articles sur 20 écrits (22.11 → 24.12), dont 13 commités et poussés ; `agence-ia-suisse-romande` en brouillon ; `prestataire-ia-suisse-ou-francais`, n8n et les trois OpenClaw attendent Jonathan |
| Tri contenu « focus IA » | docs/features/tri-contenu-focus-ia.md | **EN COURS** — en ligne 09.11, bilan 23.11 → 09.12 |
| Cas client Swiss Dental Care | docs/features/cas-client-swiss-dental-care.md | VALIDÉ — publication production autorisée le 14.10.2026 |
| Canonical non-www, cannibalisation, dispersion | docs/features/canonical-cannibalisation.md | **EN COURS** — lots A+B livrés, C/D gelés jusqu'à S+3. Les 3 villes retirées le 09.11 (`ville-la-grand`, `saint-julien-en-genevois`, `la-roche-sur-foron`) sortent du périmètre ; le fichier `villes-frontalieres-ctr.md` est supprimé (cause couverte ici) |
| Silo mobile « agence application mobile » | docs/features/silo-mobile-agence.md | S+4 MESURÉ 08.09 — CTR toujours nul. Offre app mobile conservée dans le pivot IA |
| Refonte piliers micro-intentions / AIO | docs/features/refonte-piliers-micro-intentions.md | EN COURS — Lots A & B poussés, reste CTR blog + C + D/E/F |
| Polish global & design system | docs/features/polish-design-system.md | EN COURS |
| Refonte SEO / clusters | docs/features/refonte-seo-clusters.md | EN ATTENTE — plan 3 clusters en partie caduc après le pivot focus IA du 09.11 (SEO local/GMB/GEO abandonnés ; plan maître `restructuration-clusters.md` supprimé). Garde la carte du code `/developpement-web`. Mesure : nouvelle baseline 09.11 |
| Chantier SEO IA (consultant IA) | docs/planSEOIA.md | EN ATTENTE — Phase 3 ; devient le cœur du pivot focus IA (09.11) |
| Devis Cabinet Grange-Canal | docs/features/devis-cabinet-grange-canal.md | CODE FINI — attend le call |
| Refonte blueprint (design/typo) | docs/features/refonte-blueprint.md | BOUCLÉE — reste `/epic-recap` |
| Portfolio projets perso (Barnaby, Inkmesh, Quikform) | docs/features/portfolio-projets-perso.md | **CODE FINI 19.11** — reste : vérifier le rendu de `/portfolio/inkmesh` et le mobile |
| Home confiance et résultat client | docs/features/home-trust-roi.md | **CODE FINI 19.11** — reste : aligner la meta description de la home, vérifier le rendu des pages qui utilisent `CaseSpec`/`Faq` |
| Rebrand v2 (DA freelance systèmes IA) | docs/features/rebrand-v2.md | **EN PRODUCTION 17.11** — reste tests manuels (formulaire contact, Cal.com, dock mobile) + captures/chiffres des cas IA (tâches Jon) |
| Comparatif outils web pour agents IA | docs/features/comparatif-browser-agents-ia.md | **EN LIGNE 16.11** — reste indexation GSC + benchmark maison |
| Refresh piliers IA (kirako) | mergé dans main (`1cca170`) | **EN LIGNE 21.09** — mesurer vs baseline 428 imp / 0 clic |

## Reprendre ici
Session du 18.12 close, rien en attente d'approbation ; arbre propre hormis `visual/refs/miniatures-youtube/` (non suivi, hors session).
Plan éditorial fin 2026 — 13 articles commités (26.11 → 24.12). À chaque date de sortie : relire les prix de l'article du jour sur les pages des éditeurs et poser les liens retour, liste dans le fichier de feature. Attendent Jonathan : relecture de `agence-ia-suisse-romande` (brouillon) et de la charte, sort de `prestataire-ia-suisse-ou-francais`, tests n8n et OpenClaw, contradictions du site (TVA transfrontalière, hébergement, Bexio).
Commit : [3160c12] feat(blog): survol animé des boutons d'article

> Décisions structurantes → `docs/DECISIONS.md`. Tâches côté Jonathan → `cerveau/10-Projets/jonlabs/jonlabs-human.md`.
