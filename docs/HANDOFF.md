# HANDOFF — 2026-11-30 (main = rebrand-v2, en production)

## Features actives
| Feature | Fichier | Statut |
|---------|---------|--------|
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
Plan éditorial fin 2026 — la production du mandat du 19.11 est faite : 13 articles commités (26.11 → 24.12), poussés sur origin/main (`a879f48`, vérifié le 19.11). À chaque date de sortie : relire les prix de l'article du jour sur les pages des éditeurs et poser les liens retour, liste dans le fichier de feature. Attendent Jonathan : relecture de `agence-ia-suisse-romande` (brouillon) et de la charte, sort de `prestataire-ia-suisse-ou-francais`, tests n8n et OpenClaw, contradictions du site (TVA transfrontalière, hébergement, Bexio).
Commit : [e3eee3d] feat(blog): serveur-mcp-entreprise (24.12) prêt

> Décisions structurantes → `docs/DECISIONS.md`. Tâches côté Jonathan → `cerveau/10-Projets/jonlabs/jonlabs-human.md`.
