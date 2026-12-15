---
title: "Design IA : 3 méthodes pour des interfaces qui ont du style"
h1: "Design IA : 3 méthodes testées pour un agent de code qui livre des interfaces soignées"
description: "Test de 5 skills de design (temps, coût), références copiées d'un site, composants Zag.js et Ark UI. Regarde la vidéo et lis la méthode."
pubDate: 2026-12-14T16:00:00Z
author: "Jon"
image:
  url: "/images/blog/design-ia-3-methodes.webp"
  alt: "Illustration éditoriale : statue antique tenant un pinceau, un trait vert dessine le contour d'une interface"
category: "web"
tags: ["outils-ia", "open-source", "site-web", "logiciel-sur-mesure", "ia"]
featured: false
draft: false
readingTime: 10
youtubeId: "WJg2--e1XVY"
youtubeTitle: "Je copie un site de A à Z grâce à l'IA"
faqs:
  - question: "Quel skill de design choisir pour Claude Code ?"
    answer: "Ça dépend de ce que tu veux. Pour une page propre en 3 minutes, Taste Skill. Pour des interactions soignées, les skills d'Emil Kowalski. Mes mesures portent sur une seule page : prends-les comme un point de départ."
  - question: "Faut-il un skill de design si on donne des références ?"
    answer: "Les deux servent à des choses différentes. Le skill évite les erreurs, les références donnent la direction. Si tu ne dois en garder qu'un, garde les références."
  - question: "Ark UI ou shadcn/ui ?"
    answer: "shadcn/ui pour démarrer vite en React avec un look neutre. Ark UI pour un look à toi, dans plusieurs frameworks."
---

Ton agent de code te sort toujours la même interface, propre et sans âme. Voici ce que j’ai constaté : un agent suit bien des règles et copie bien des exemples, mais il invente mal un style. Le **design IA** qui a de la gueule repose donc sur trois méthodes : des skills pour les règles, des références pour la direction, des composants à toi pour la cohérence.

L’article suit la vidéo, [à regarder ici](https://youtu.be/WJg2--e1XVY). Il couvre le design de sites web avec l’IA et celui d’une [application sur mesure](/services/application-sur-mesure), pour qui veut faire du design avec Claude Code, Codex ou Cursor. Les chiffres viennent de mon test du 13.12.2026 : une seule page, un seul modèle, un classement subjectif. C’est un test, pas une étude.

> **L’essentiel en bref**
>
> - Un skill de design donne des règles à l’agent. Il ne lui donne pas un style.
> - Dans mon test, le skill le plus rapide a coûté 1,32 $ en 2,9 minutes, le plus cher 4,38 $ en 11,2 minutes.
> - Une IA copie mieux qu’elle n’invente : des références valent plus qu’un prompt.
> - theimitator, mon outil, extrait le design d’un site au lieu de le photographier.
> - Pour une application, Zag.js et Ark UI donnent le comportement, ton CSS donne le look.

## Design IA : 5 skills de design testés sur la même page, avec leur temps et leur coût

Un skill est un fichier d’instructions que ton agent lit avant de travailler. Pour le design, il en existe beaucoup. J’ai pris quatre skills que j’utilisais déjà : Impeccable, Taste Skill, les skills d’Emil Kowalski et Hallmark. J’y ai ajouté design-craft, un skill à moi, qui fusionne les quatre. Tu peux [récupérer design-craft gratuitement](/design-craft).

D’après ce que j’ai observé dans mon test, Impeccable fait choisir une direction avant le code, tire au sort parmi plusieurs pistes et lance un relecteur. Taste Skill règle le résultat avec des curseurs. Les skills d’Emil Kowalski portent sur les micro-interactions, ces petits mouvements qui rendent une interface professionnelle. Hallmark pose des règles dures et tire un thème au sort. Je n’ai pas relu les dépôts : ce n’est pas la documentation des éditeurs.

### Le protocole

Même brief pour tous : la landing page d’un outil fictif, Calque. Même modèle, Claude Opus 5.5. Un agent neuf par skill, avec interdiction de me poser des questions.

| Skill | Durée | Tokens (lus + écrits) | Coût API | Agents |
|---|---|---|---|---|
| Impeccable | 11,2 min | 4,88 M | 4,38 $ | 3 |
| Taste Skill | 2,9 min | 0,96 M | 1,32 $ | 1 |
| Emil Kowalski | 4,8 min | 1,37 M | 1,44 $ | 1 |
| Hallmark | 4,8 min | 1,89 M | 1,96 $ | 1 |
| design-craft v1 | 10,0 min | 5,64 M | 3,91 $ | 3 |
| design-craft v2 | 16 min | 9,2 M | 7,01 $ | 2 |

Les coûts sont calculés aux tarifs API d’Opus 5.5 : 4 $ par million de tokens en entrée, 20 $ en sortie, 0,20 $ en lecture de cache, 8 $ en écriture de cache. La plupart des tokens sont des relectures de cache, parce que chaque tour relit tout le contexte. Avec un abonnement Claude, rien n’est facturé, mais ça compte dans ton quota. Les durées sont un peu gonflées : les quatre premiers skills tournaient en même temps.

Les skills qui coûtent le plus sont ceux qui lancent des relecteurs. Ce sont aussi ceux qui ont trouvé de vrais défauts : deux pour Impeccable, un bug du bouton copier et un débordement à 320 px pour design-craft v1.

### Mon classement, subjectif

1. Emil Kowalski, de loin le plus propre.
2. Taste Skill : sobre, rapide, un peu générique.
3. Hallmark : deux ou trois bonnes idées.
4. Impeccable : le concept le plus fort, mais bavard, avec une police qui ne me plaît pas.
5. design-craft v1, mon skill, dernier.

Le code des pages explique une partie du classement. Impeccable et design-craft v1 prennent tous deux Archivo, une police large, parce que leurs règles demandent une police « du monde du sujet ». Emil reste sur Geist, une police neutre. Côté mouvement, la page d’Emil contient 6 `@keyframes`. Celle de design-craft v1 n’en contient aucun : ses règles sont surtout des interdits, et l’agent en a déduit qu’il ne fallait rien animer.

J’ai donc réécrit design-craft en partant d’Emil : police neutre, produit animé en haut de page, cinq animations obligatoires, vraie navigation. La v2 est la plus chère du test et la plus lente. Mon verdict : « vraiment clean ».

Les skills d’Emil Kowalski sont gratuits. Il vend aussi un cours, que je n’ai pas pris.

Un skill donne des règles. L’agent les respecte et invente le reste. Aucune des cinq pages ne ressemblait à ce que j’avais en tête.

## Design IA par références : donne des exemples à ton agent plutôt que de lui demander d’inventer

Selon moi, l’IA est faible pour créer de zéro et forte pour copier ou s’inspirer d’un existant. Un designer commence par un moodboard. Ton agent, lui, travaille à l’aveugle tant que tu ne lui montres rien. C’est la même logique que pour [former un agent IA](/blog/former-agent-ia-voir-faire-corriger) : il apprend d’abord en voyant.

Mes sources de références :

- Les templates Framer, mon préféré : beaucoup de catégories, beaucoup d’animations.
- 21st.dev, pour des composants à réutiliser dans une application.
- Dribbble, plus orienté designers, utile en début de projet.
- Pinterest, avec des recherches du type « inspiration website ».

Garde trois ou quatre sites qui te parlent, pas vingt. Donne-les à l’agent en captures d’écran ou, mieux, avec l’outil de la section suivante.

Les bibliothèques de composants comme Magic UI sont jolies, mais tu dois les installer dans ton projet, et leur version pro est souvent payante. Prends-les comme source d’inspiration.

Entraîne aussi ton goût. Regarder ce qui te plaît ou non paraît improductif. C’est pourtant ce qui t’apprend à reconnaître, plus tard, ce qui colle à l’identité de ton projet. Ça se travaille chaque jour, sans raccourci. Et reste réaliste : on n’atteint pas un design d’exception en vingt minutes.

## theimitator : extraire le design d’un site au lieu de le capturer

Une capture d’écran est une photo. L’agent doit deviner la police exacte, les valeurs, l’espacement. Il ne voit ni le scroll, ni les apparitions, ni les survols.

J’ai donc codé **theimitator**, un outil open source sous licence MIT, disponible sur [GitHub](https://github.com/jonathanvouilloz/theimitator). Tu lui donnes une URL. Il ouvre un vrai navigateur et parcourt la page comme une personne : il scrolle à la molette, survole chaque élément, balaie la souris, ouvre le menu. Un enregistreur note ce qui change à l’écran toutes les 80 millisecondes. Peu importe avec quoi le site est construit, puisqu’il lit le résultat dans le navigateur.

Ce qui sort, c’est un dossier pour ton agent :

- `BRIEF.md` : la page section par section, avec textes, images et mouvement.
- `DESIGN.md` : le design system du site, avec couleurs, typo, rayons, ombres.
- des captures en 1440 px de large, plus 1920, 1024 et 390 ;
- les polices et les images.

Ensuite, `compare.mjs` rejoue le même parcours sur l’original et sur la copie, et sort les images côte à côte. L’agent corrige jusqu’à ce que les deux se confondent.

### Mon test sur un template Framer

J’ai copié le template Framer « createstudio » : beaucoup d’animations, pas de 3D. À mon œil, la copie atteint environ 90 à 95%, avec le responsive et le menu repris. C’est une estimation visuelle, pas une mesure. Le scrape de cette page longue a pris environ 14 minutes chez moi. Sur un template, j’ai mis 6 sur 10 aux captures seules, 8 sur 10 au design extrait. Cette note est une impression, d’un seul test.

### Les limites

Le README les donne. Le parcours complet ne se fait qu’en 1440×900. Les clics (hors menu), le glisser et le clavier ne sont pas explorés. Un rendu WebGL est vu comme une image, et un menu qui s’ouvre au survol ou plus bas dans la page peut passer à côté.

Mon conseil : ne copie pas un site entier. Récupère une section ou une animation que tu aimes, puis adapte-la avec tes couleurs et ton style. Copier un design à l’identique pose aussi une question de droits, sur laquelle je ne tranche pas. S’inspirer et adapter reste la voie sûre.

## Composants d’interface avec Zag.js et Ark UI plutôt que shadcn/ui : ma méthode en trois couches

Une application a besoin d’un design cohérent : mêmes boutons, mêmes champs, mêmes cartes partout. C’est un autre problème qu’un site vitrine. Pour le cadrer, commence par un [cahier des charges d’une application métier](/blog/cahier-des-charges-application-metier).

Les composants shadcn/ui, je les utilisais, et ils sont très bons en React. Selon sa documentation, « This is not a component library. It is how you build your component library. » Le code des composants est copié dans ton projet, avec un look cohérent dès le départ. Le changelog liste « Base UI as the Default » en juillet 2026, je n’ai lu que ce titre.

Je m’en sers moins maintenant, pour deux raisons : je veux partir d’une page blanche pour le look, et je veux des composants qui passent d’un framework à l’autre.

### Les trois couches

1. **Le comportement : Zag.js.** C’est « a framework agnostic toolkit for implementing complex, interactive, and accessible UI components ». Une machine à états par composant : elle sait s’il est ouvert, fermé, coché, et gère clavier et focus. Selon la documentation, « The machine APIs are completely unstyled ».
2. **Les composants : Ark UI.** Même équipe, composants prêts à poser pour React, Solid, Vue et Svelte. C’est « a headless component library that doesn’t include default styles ».
3. **Le style : mon CSS.** Chaque pièce porte des attributs `data-scope`, `data-part` et `data-state`. Mon CSS les vise, sans classe, et le même fichier sert React, Svelte ou du JavaScript pur.

Voici le Switch, le bouton à bascule :

```css
[data-scope="switch"][data-part="control"][data-state="checked"] { background: var(--ui-tone, var(--ui-fg)); }
[data-scope="switch"][data-part="thumb"][data-state="checked"] { transform: translateX(18px); }
[data-scope="switch"][data-part="root"]:not([data-disabled]):active [data-part="thumb"] { width: 23px; }
```

La dernière ligne élargit le pouce quand on appuie, comme sur iOS. Ce genre de détail est pénible à obtenir avec une bibliothèque déjà stylée.

### Zag.js, Ark UI ou shadcn/ui

| | Zag.js | Ark UI | shadcn/ui |
|---|---|---|---|
| Ce que c’est | Machines à états du comportement | Composants sans style, construits sur Zag | Composants stylés copiés dans ton projet |
| Frameworks | React, Vue, Solid, Svelte, JS pur | React, Vue, Solid, Svelte | React |
| Style livré | Aucun | Aucun | Tailwind et variables CSS |
| Qui possède le code | Le paquet npm | Le paquet npm | Toi, dans ton dépôt |
| Effort pour démarrer | Le plus haut | Moyen : tout le CSS à écrire | Le plus bas |
| Risque | Plus de code à écrire | Une page blanche à habiller | Des sites qui se ressemblent si tu ne retouches rien |

Soyons honnêtes : avec shadcn/ui aussi, tu possèdes le code et tu peux tout changer. La différence est le point de départ. shadcn/ui te donne un design fini en React et en Tailwind. Ark UI te donne un comportement fini et une page blanche pour le design.

### UI Vault, ma bibliothèque locale

Mes composants vivent dans UI Vault, un petit atelier local : un dossier par composant, avec son CSS et ses versions React ou Svelte. Un catalogue en Markdown, que mon agent lit avant de coder, liste tout. Un bouton réussi sur un projet repart sur le suivant, au lieu d’être refait.

J’applique cette méthode sur deux projets : une application de gestion en production avec Ark UI en React, et un autre projet avec Ark UI en Svelte. Quand j’ai choisi Ark pour l’un d’eux, il avait un sélecteur de date et Radix n’en avait pas. Je ne l’ai pas revérifié depuis.

## FAQ design IA : skills, références, shadcn/ui

### Quel skill de design choisir pour Claude Code ?

Ça dépend de ce que tu veux. Pour une page propre en 3 minutes, Taste Skill. Pour des interactions soignées, les skills d’Emil Kowalski. Les mesures sont dans le tableau plus haut, sur une seule page, donc prends-les comme un point de départ.

### Faut-il un skill de design si on donne des références ?

Les deux servent à des choses différentes. Le skill évite les erreurs, les références donnent la direction. Si tu ne dois en garder qu’un, garde les références.

### Ark UI ou shadcn/ui ?

shadcn/ui pour démarrer vite en React avec un look neutre. Ark UI pour un look à toi, dans plusieurs frameworks.

En bref, pour les questions voisines :

- Un agent de code peut-il livrer une interface complète seul ? Pour une page simple, oui. Sans règles ni références, le résultat reste générique, selon mon test.
- Un skill coûte-t-il cher ? Entre 1,32 $ et 7,01 $ par page dans mon test aux tarifs API, rien en facturation avec un abonnement mais ça consomme ton quota.
- Peut-on copier un site entier ? Ce n’est pas un conseil que je donne : récupère une section et adapte-la.

---

## Conclusion : par quoi commencer ce soir selon ton projet

Si tu fais un [site vitrine](/services/creation-site-web), commence par trois ou quatre références, puis un skill pour cadrer les règles. Si tu construis une application, pose d’abord tes composants. Dans les deux cas, ton goût reste le facteur limitant, et il se travaille.

Si tu veux qu’on regarde ton projet, écris-moi.

[**Discuter de ton application sur mesure →**](/contact?utm_source=blog&utm_medium=article&utm_campaign=design-ia-3-methodes)
---

## Sources et Références

Documentation relue le 14.12.2026.

- [Zag.js, introduction](https://zagjs.com/overview/introduction) : toolkit sans framework, API des machines sans style.
- [Ark UI, getting started](https://ark-ui.com/docs/overview/getting-started) : bibliothèque de composants sans style par défaut.
- [Ark UI, styling](https://ark-ui.com/docs/guides/styling) : style par les attributs `data-scope` et `data-part`.
- [shadcn/ui, documentation](https://ui.shadcn.com/docs) : principe de composants copiés dans le projet.
- [shadcn/ui, changelog](https://ui.shadcn.com/docs/changelog) : titre « Base UI as the Default », juillet 2026.
- [theimitator, dépôt et README](https://github.com/jonathanvouilloz/theimitator) : fonctionnement, sorties, limites, licence MIT.
- Test des skills de design : mes propres mesures du 13.12.2026.
