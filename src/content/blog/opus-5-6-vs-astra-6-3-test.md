---
title: "Opus 5.6 vs Astra 6.3 : test sur 3 projets réels"
h1: "Opus 5.6 vs Astra 6.3 : j’ai donné les mêmes trois projets aux deux modèles"
description: "Opus 5.6 contre Astra 6.3 sur un site 3D, un jeu et un film : temps, tokens, coût, résultats en images, et les briefs pour refaire le test."
pubDate: 2026-12-22T15:00:00Z
author: "Jon"
image:
  url: "/images/blog/opus-5-6-vs-astra-6-3-test.webp"
  alt: "Les deux jeux de ski créés par Opus 5.6 et Astra 6.3 à partir du même brief, côte à côte"
category: "automatisation"
tags: ["claude-code", "comparatif", "outils-ia", "agent-ia", "ia"]
featured: false
draft: false
readingTime: 10
youtubeId: "MNXmwwhvOm0"
youtubeTitle: "Opus 5.6 vs Astra 6.3 : lequel est le meilleur ?"
faqs:
  - question: "Opus 5.6 est-il meilleur qu’Astra 6.3 ?"
    answer: "Dans mon test, j’ai préféré Opus 5.6 pour le site et le jeu, et Astra 6.3 pour le film. Astra a été plus rapide sur les trois projets. Chaque projet n’a été lancé qu’une fois, donc c’est une indication, pas une preuve."
  - question: "Combien coûte Opus 5.6 par rapport à Astra 6.3 ?"
    answer: "Au 22.12.2026, Opus 5.6 coûte 4 $ par million de tokens en entrée et 20 $ en sortie. GPT-6.3 Astra coûte 8 $ et 40 $. Sur mes trois projets, Astra revient quand même moins cher, parce qu’il a écrit presque quatre fois moins de tokens."
  - question: "Comment lancer Claude Code et Codex sans leurs réglages personnels ?"
    answer: "Pars d’un dossier vide avec son propre dépôt git, coupe les réglages, les skills et les serveurs MCP avec les options de la ligne de commande, puis vérifie dans le journal qu’aucun fichier d’instructions n’a été chargé."
---
**J’ai préféré Opus 5.6 pour le site et le jeu, et Astra 6.3 pour le film.** Astra a fini les trois projets en 37 minutes, contre 56 pour Opus, et il a écrit presque quatre fois moins de tokens. Les deux ont reçu le même texte, sans skill ni fichier d’instructions, et un seul essai.

Cet article accompagne [ma vidéo](https://youtu.be/MNXmwwhvOm0). Tu y trouveras ce que la vidéo ne montre pas : les tokens, les coûts, la façon dont chaque modèle a construit ses projets, et [les briefs avec le lanceur](/outils/bench-opus-astra.zip) pour refaire le test chez toi.

> **L’essentiel en bref**
>
> - Trois projets : un site avec de la 3D, un jeu de ski et un film en papier découpé, tout en code.
> - Astra a été plus rapide à chaque fois, de 27 à 44 % selon le projet.
> - Opus a ajouté des choses que je n’avais pas demandées. Astra s’en est tenu plus près du brief.
> - Coût équivalent en API pour les trois projets : 12,29 $ affichés pour Opus, environ 7 $ calculés pour Astra.
> - Un essai par projet, un seul juge : fais le test sur ton propre besoin avant de choisir.

## Opus 5.6 et Astra 6.3 en deux tableaux

Anthropic a sorti [Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) le 21.12.2026, au même prix que la version d’avant. En face, j’ai pris [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/), le modèle d’OpenAI.

| Prix API au 22.12.2026, par million de tokens | Opus 5.6 | Astra 6.3 |
|---|---|---|
| Entrée | 4 $ | 8 $ |
| Sortie | 20 $ | 40 $ |

| Scores publiés par Anthropic | Opus 5.6 | Astra 6.3 | Gemini 4 Neon |
|---|---|---|---|
| Index Artificial Analysis v5.1 | 65 | 61 | 59 |
| AutomationBench 1.5 (tâches d’entreprise) | 63 % | 45 % | 71 % |

Ces scores viennent de l’annonce d’Anthropic, donc du vendeur. OpenAI publie aussi un index Artificial Analysis, mais dans une autre version (5.0.2), et les deux ne se comparent pas. Même dans le tableau d’Anthropic, Gemini reste devant sur les tâches d’entreprise.

Ces tableaux ne disent pas ce que le modèle fera sur ton projet. C’est pour ça que je leur ai donné du travail.

## Le protocole : deux modèles, le même brief, aucune aide

Chaque modèle a travaillé dans un dossier vide, avec les mêmes règles :

1. Le même brief, mot pour mot.
2. Aucun skill à moi, aucun serveur MCP, aucune mémoire, aucun fichier d’instructions.
3. Le réglage d’effort `high` des deux côtés, et un seul passage.
4. Tout doit sortir du code : aucune image générée, aucun modèle 3D ni son téléchargé.

Couper sa configuration est plus difficile qu’il n’y paraît. Si tu lances Claude Code normalement, il charge tes skills, tes serveurs MCP et ton `CLAUDE.md`, et tu testes alors ton installation autant que le modèle. Voici les options que j’ai utilisées :

```bash
# Opus 5.6, dans Claude Code
claude -p --model claude-opus-5-6 --effort high \
  --setting-sources "" --strict-mcp-config --disable-slash-commands "$brief"

# Astra 6.3, dans Codex
codex exec -m gpt-6.3-astra -c model_reasoning_effort=high \
  --ignore-user-config --ignore-rules \
  --disable plugins --disable apps --disable image_generation "$brief"
```

Deux pièges à connaître. Un dossier placé dans un dépôt git existant remonte jusqu’à la racine et charge ses instructions, donc chaque test a son propre `git init`. Et le dossier personnel contient d’autres réglages, donc le lanceur donne à chaque agent un faux `HOME`. Codex a gardé ses quatre skills d’usine, que je n’ai pas retirés.

Le lanceur complet laisse l’agent agir sans demander d’accord. Lance-le dans une machine virtuelle ou un conteneur, pas sur ton poste de travail.

## Test 1 : un site avec des meubles en 3D

Le client est inventé : une menuiserie de Bulle qui lance une table, un banc et une étagère. La page doit montrer les meubles en 3D, une vue éclatée de la table qui s’assemble au défilement, un configurateur avec le prix en direct et des plans cotés. Le style demandé tient en deux mots : éditorial suisse.

![Le site de la menuiserie fait par Opus 5.6 et par Astra 6.3, sans skill](/images/blog/opus-5-6-vs-astra-6-3-test-site-sans-skill.webp)

La différence la plus intéressante est dans le code :

| | Opus 5.6 | Astra 6.3 |
|---|---|---|
| Moteur 3D | Three.js, chargé depuis un CDN | Écrit à la main, sur un canevas 2D |
| Sans connexion | Les plans cotés remplacent la plupart des vues 3D | La page marche entièrement |
| Taille du fichier | 118 Ko | 43 Ko |
| Durée | 16 min 41 | 12 min 15 |

Opus a pris le plus de risques. Le nom de la collection remplit l’écran derrière les meubles, et la section de visite dessine une carte des distances depuis Bulle, en cercles et en traits, comme un plan de menuisier. Je n’avais jamais vu ça. Je suis moins fan du fond bleu clair.

Un détail à relire si tu fais ce genre de page : le brief disait que le mélèze coûte 300 CHF de moins que le chêne, dans une liste de trois meubles. Opus a appliqué le rabais aux trois, et il l’a signalé dans son compte rendu pour que le client confirme.

## Test 2 : un jeu de ski dans le navigateur

Le brief tient en quelques lignes : une descente sans fin, des sapins et des rochers à éviter, une vitesse qui augmente, des sons, et des commandes au clavier et au doigt. Je n’ai essayé que le clavier.

Sans se voir, les deux modèles ont appelé leur jeu « Schuss ».

![Le jeu de ski d’Opus 5.6 et celui d’Astra 6.3](/images/blog/opus-5-6-vs-astra-6-3-test-jeu.webp)

Astra a fait le plus joli des deux, avec un télésiège, un écran d’accueil soigné et une petite musique. On tourne à gauche, on tourne à droite, et ça marche bien.

Opus a fait le plus amusant. On peut sauter avec la barre d’espace, passer des portes de slalom, et la lumière change au fil de la descente. L’écran d’accueil s’enchaîne avec la course sans coupure. Rien de tout ça n’était dans le brief. Il lui a fallu 18 min 54, contre 12 min 50 pour Astra.

Le même écart revient côté technique : Opus utilise Three.js, avec deux adresses de secours si la première tombe. Astra dessine à nouveau toute sa 3D sur un canevas 2D, et son jeu se lance hors ligne.

## Test 3 : un film en papier découpé

C’est celui qui m’intéressait le plus. Pour [Nooria](https://nooria.app), mon application pour enfants, je fabrique de petits films en papier découpé, avec une chaîne d’outils que j’ai mis du temps à construire. J’ai donné le script d’un de ces films aux deux modèles, en vertical et en 45 secondes, sans images générées et sans voix en ligne.

![Une image du film d’Opus 5.6 et une du film d’Astra 6.3, sur le même script](/images/blog/opus-5-6-vs-astra-6-3-test-film.webp)

Opus a construit des marionnettes articulées, avec du grain de papier et des ombres. Il a aussi ajouté deux idées à l’histoire : en classe, les autres enfants cachent chacun quelque chose, et à la fin Noé lève la main en premier.

Astra a écrit deux petits programmes en C, un pour le rendu du papier et un pour la musique, pilotés par un script Python. Son film était prêt en 11 min 31, contre 20 min 45.

J’ai une légère préférence pour celui d’Astra. Son style est plus vif, et je le trouve presque plus réussi que celui de mes propres films.

Aucun des deux ne parle. Opus l’explique : la seule voix française installée sur la machine était trop robotique, donc il a remplacé les voix par des instruments. Il précise aussi qu’il ne peut pas écouter le résultat. C’est à toi de vérifier le son.

## Temps, tokens et coût

Les six projets tournaient en même temps sur mon portable, un ThinkPad T14s. Les durées sont donc gonflées pour les deux.

| | Opus 5.6 | Astra 6.3 |
|---|---|---|
| Site | 16 min 41 | 12 min 15 |
| Jeu | 18 min 54 | 12 min 50 |
| Film | 20 min 45 | 11 min 31 |
| **Total** | **56 min** | **37 min** |
| Tokens écrits | 293 000 | 77 000 |
| Coût équivalent API | 12,29 $ (affiché) | environ 7 $ (calculé) |

Claude Code affiche un prix à la fin de chaque session. Codex donne seulement les tokens. J’ai donc fait le calcul avec les tarifs d’OpenAI : 8 $ par million en entrée, 10 $ quand l’entrée est écrite dans le cache, 0,40 $ quand elle en est relue, et 40 $ en sortie. Le journal de Codex ne sépare pas les deux premiers, donc le total tombe entre 6,66 $ et 7,02 $.

Le résultat surprend au premier regard. Le token d’Astra coûte deux fois plus cher, et la facture est plus basse d’environ 40 %. **Un prix par token ne dit rien tant que tu ne sais pas combien de tokens le modèle écrit.** Compare le prix d’une tâche finie.

Je paie un abonnement pour ces outils, donc rien ne m’a été facturé en plus. Et `high` ne veut pas forcément dire la même chose chez Anthropic et chez OpenAI : le réglage porte le même nom, pas forcément le même effort.

## Et avec un skill de design ?

J’ai relancé le site avec le même brief et une seule ligne en plus, qui demande de suivre [design-craft](/design-craft), mon skill de design. C’est un fichier texte qui décrit une méthode : poser un système visuel, construire, vérifier, puis faire relire.

![Le site de la menuiserie refait avec le skill design-craft](/images/blog/opus-5-6-vs-astra-6-3-test-site-avec-skill.webp)

| | Opus 5.6 | Astra 6.3 |
|---|---|---|
| Sans skill | 16 min 41, 4,19 $ | 12 min 15, environ 2,40 $ |
| Avec design-craft | 27 min 46, 6,63 $ | 13 min 43, environ 3,60 $ |

Les deux modèles ont écrit leur système visuel dans un fichier `DESIGN.md`, avec la police, les couleurs et les espacements. Opus est parti sur Geist et un seul bleu, Astra sur Helvetica et un rouge brique.

Sur la page d’Opus, j’ai aimé la texture du bois, la table qui s’assemble au défilement et la sobriété des plans cotés. Le grand titre posé derrière les meubles a disparu. Sur celle d’Astra, je préfère les ombres et la matière des meubles, mais je trouve la page moins jolie dans l’ensemble, avec quelques défauts d’affichage.

Un skill donne des règles et enlève des erreurs. Il ne donne pas de style. Pour ça, il faut des références, et c’est le sujet de [mes trois méthodes de design avec l’IA](/blog/design-ia-3-methodes).

Attention si tu regardes la vidéo : j’ai inversé les onglets pendant le tournage. Les premiers sites que j’y commente sont ceux faits avec le skill. Les étiquettes à l’écran et les images de cet article donnent la bonne version. Le site d’Astra sans skill n’apparaît pas dans la vidéo : ma préférence pour Opus vient donc de ses deux pages, comparées à celle d’Astra avec le skill.

## Lequel choisir ?

| Ton besoin | Ce que je prendrais |
|---|---|
| Un prototype où tu veux des idées en plus | Opus 5.6 |
| Une demande précise, à livrer vite | Astra 6.3 |
| Une page qui doit marcher sans connexion | Astra 6.3, d’après ce test |
| Un brief flou ou incomplet | Opus 5.6, qui a listé le plus de points à valider |
| Un gros volume de tâches payées à l’API | Mesure le coût de dix tâches réelles avec les deux |

Ces choix reposent sur un seul essai par projet et sur mon goût. Relance le même brief demain et tu auras une autre page. Pour une entreprise, la question de l’endroit où partent les données passe avant celle du meilleur modèle, et je la traite dans [l’article sur l’IA et la nLPD](/blog/ia-nlpd-conformite-suisse).

## Refaire le test sur ton cas

1. Choisis un vrai besoin, assez petit pour tenir dans une demi-page.
2. Écris le brief une seule fois : le contexte, ce qui est attendu, les contraintes, le fichier à livrer.
3. Donne-le aux deux modèles dans deux dossiers vides, avec ta configuration coupée.
4. Ouvre les résultats sans regarder lequel est lequel, et note ce que tu garderais.
5. Compare ensuite la durée, le coût et le temps qu’il te faudrait pour finir le travail.

[Télécharge les briefs et le lanceur](/outils/bench-opus-astra.zip) si tu veux partir des miens.

## FAQ

### Opus 5.6 est-il meilleur qu’Astra 6.3 ?

Dans mon test, j’ai préféré Opus pour le site et le jeu, et Astra pour le film. Astra a été plus rapide partout. Avec un seul essai par projet, c’est une indication, pas une preuve.

### Combien coûte Opus 5.6 par rapport à Astra 6.3 ?

Opus 5.6 coûte 4 $ par million de tokens en entrée et 20 $ en sortie, Astra 8 $ et 40 $. Sur mes trois projets, Astra revient moins cher, parce qu’il a écrit presque quatre fois moins de tokens.

### Comment lancer Claude Code et Codex sans leurs réglages personnels ?

Pars d’un dossier vide avec son propre dépôt git, coupe les réglages, les skills et les serveurs MCP avec les options montrées plus haut, puis cherche dans le journal si un fichier d’instructions a été chargé.

## Conclusion

Les deux modèles ont livré un site, un jeu et un film qui fonctionnent, du premier coup, avec un texte d’une demi-page. L’écart se joue sur la manière : Opus ajoute des idées et prend son temps, Astra va droit au but. Prends une tâche de ta semaine, donne-la aux deux, et tu sauras lequel te convient.

Si tu veux intégrer un de ces modèles dans ton entreprise et que tu hésites sur le choix, on peut faire ce test ensemble sur un de tes cas.

[**Discuter de ton projet →**](/contact?utm_source=blog&utm_medium=article&utm_campaign=opus-5-6-vs-astra-6-3-test)

---

## Sources et Références

Pages lues le 22.12.2026.

- [Anthropic, Claude Opus 5.6](https://www.anthropic.com/news/claude-opus-5-6) : date de sortie, prix, scores.
- [OpenAI, GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/) : prix, dont la relecture du cache.
- [OpenAI, documentation des modèles](https://developers.openai.com/api/docs/models) : identifiant du modèle. Le [détail d’Astra](https://developers.openai.com/api/docs/models/gpt-6.3-astra) donne les prix du cache.
- Journaux des huit sessions, relevés sur ma machine : durées, tokens et coût affiché par Claude Code.
