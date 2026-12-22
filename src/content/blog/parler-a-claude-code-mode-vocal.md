---
title: "Parler à Claude Code : appel vocal, limites et rangement"
h1: "Parler à Claude Code et l'entendre répondre : lancer un appel vocal et ranger ses fichiers pour qu'il réponde juste"
description: "Lancer un appel vocal dans Claude Code, ce qui est documenté ou non, et ranger tes fichiers pour que l'agent réponde juste. Modèles à copier."
pubDate: 2026-12-22
author: "Jon"
image:
  url: "/images/blog/parler-a-claude-code-mode-vocal.webp"
  alt: "Illustration éditoriale : une main de statue antique tient un combiné de téléphone relié par un fil vert à un classeur à tiroirs bien rangé"
category: "automatisation"
tags: ["claude-code", "agent-vocal", "agent-ia", "outils-ia", "open-source"]
featured: false
draft: false
readingTime: 13
faqs:
  - question: "Quelle différence entre /voice et /voice call dans Claude Code ?"
    answer: "/voice active la dictée : tu parles, ton texte s'écrit dans le terminal et la réponse reste écrite. /voice call lance un appel : Claude répond à voix haute et transmet tes demandes à la session. La dictée est documentée. La commande d'appel dans le terminal ne l'était pas encore le 21.12.2026."
  - question: "L'appel vocal consomme-t-il mon abonnement Claude ?"
    answer: "Ce n'est pas documenté pour les appels dans Claude Code au 21.12.2026. La documentation dit que la dictée ne compte pas dans les limites, et l'aide d'Anthropic dit que le mode vocal du chat Claude compte dans les limites habituelles."
  - question: "Peut-on valider une autorisation à la voix ?"
    answer: "Non. Les demandes d'autorisation et les validations de plan s'affichent à l'écran, et c'est là que tu y réponds. Tu peux réduire leur nombre en autorisant à l'avance des commandes précises avec /permissions."
---
**Tu peux parler à Claude Code et il te répond à voix haute depuis le 15.12.2026.** L’appel se lance en un clic ou en une commande, et tu continues à discuter pendant que l’agent travaille. La qualité de ses réponses dépend ensuite de ce qu’il trouve dans ton dossier, et c’est la partie que tu peux améliorer dès aujourd’hui.

Cet article accompagne ma vidéo, qui sort très bientôt, où je fais la démo en direct. Ici, je vais plus loin : ce qu’Anthropic documente et ce qu’elle ne dit pas encore, le trajet de ta voix, et des modèles de fichiers à copier. Les faits viennent des pages officielles lues le 21.12.2026. Ce que j’ai seulement constaté chez moi est signalé comme tel.

> **L’essentiel en bref**
>
> - L’appel vocal est en bêta sur les abonnements Pro, Max, Ultra et Team, dans l’app de bureau et sur claude.ai/code.
> - Dans le terminal, `/voice call` fonctionne chez moi avec la version 2.1.353, alors qu’Anthropic annonçait le 15.12 que le terminal n’était pas encore pris en charge.
> - Les autorisations et les plans se valident à l’écran, même pendant un appel.
> - Anthropic ne documente ni ce qu’un appel consomme, ni ce que devient l’audio d’un appel dans Claude Code.
> - Un fichier d’accueil court, une note d’état par projet et une archive aident l’agent à trouver la bonne information sans que tu lui dictes un chemin.

## Appel vocal ou dictée : deux fonctions de Claude Code à ne pas confondre

Claude Code a deux fonctions vocales, et leurs commandes se ressemblent. La **dictée** transforme ta voix en texte, puis tu lis la réponse. L’**appel vocal** est une conversation : Claude parle, tu réponds, et tes demandes partent dans la session.

| | Dictée | Appel vocal |
|---|---|---|
| Commande dans le terminal | `/voice` | `/voice call` (constaté, non documenté) |
| Ce que tu reçois | Du texte dans la zone de saisie | Une réponse à voix haute |
| Pendant que Claude travaille | Tu attends ou tu dictes la suite | Tu continues à discuter |
| Statut au 21.12.2026 | [Documentée](https://code.claude.com/docs/en/voice-dictation) | [Bêta publique](https://code.claude.com/docs/en/desktop) |
| Effet sur tes limites | Aucun selon la documentation | Non documenté |

La dictée de Claude Code prend en charge vingt langues, dont le français. Elle suit le réglage `language`, et elle passe en anglais s’il est vide. Si tes phrases ressortent bizarrement, commence par vérifier ce réglage dans `/config`.

Il existe aussi des outils de dictée qui marchent dans toutes tes applications. J’ai fait le mien, [Barnaby](/portfolio/barnaby), qui est gratuit et open source, et je m’en sers encore selon les besoins. La limite de tous ces outils est la même : la voix ne va que dans un sens.

### Pendant l’appel, deux rôles se partagent le travail

La documentation décrit le principe en une phrase : Claude répond à voix haute et passe tes demandes à la session. Concrètement, tu parles à un assistant, et la session Claude Code derrière lui ouvre les fichiers, écrit le code et lance les tests. Quand elle a fini, l’assistant te raconte ce qui s’est passé.

Ce qui m’a le plus marqué, c’est qu’on peut lui couper la parole. Il s’arrête, il écoute, et ça reprend au bon endroit. J’ai fait mon premier test en marchant dans mon appartement, puis depuis mon canapé. Pendant que je réfléchissais au script de la vidéo, je lui ai demandé de me construire un petit outil, et il l’a fait en parallèle. L’expérience était fluide, avec un revers : je ne voyais pas vraiment ce qu’il faisait.

## Lancer un appel vocal dans Claude Code, surface par surface

L’appel demande un compte Claude avec un abonnement **Pro, Max, Ultra ou Team**. Les formules Free et Enterprise ne figurent pas dans [l’annonce du 15.12.2026](https://claude.com/changelog/voice-conversations-in-claude-code).

| Où tu utilises Claude Code | Appel vocal | Comment le lancer |
|---|---|---|
| App de bureau, onglet Code | Oui, en bêta | Bouton « Talk to Claude » dans la zone de saisie |
| Navigateur, sur claude.ai/code | Oui, en bêta | Le même bouton, dans Chrome, Safari, Edge ou Opera |
| Terminal | Non annoncé, constaté chez moi en 2.1.353 | `/voice call` |
| Extension VS Code | Non au 15.12.2026 | La dictée existe, avec le bouton micro |
| App mobile | Non au 15.12.2026 pour Claude Code | Le mode vocal du chat Claude est une autre fonction |

La documentation précise « if you see it » à propos du bouton. S’il n’apparaît pas chez toi, mets l’app à jour. Il est aussi possible que ton compte n’y ait pas encore accès.

### Dans l’app de bureau ou le navigateur

1. Ouvre une session Claude Code sur ton dossier.
2. Clique sur « Talk to Claude », l’icône avec cinq barres verticales.
3. Autorise le micro si le système te le demande, puis parle.
4. Réponds aux demandes d’autorisation sur l’écran.
5. Clique sur « End call » pour raccrocher.

### Dans le terminal, avec /voice call

C’est ce que je montre dans la vidéo, parce que je travaille tout le temps dans le terminal. Sache que tu sors ici de ce qu’Anthropic promet. Le jour du lancement, [le compte ClaudeDevs écrivait](https://x.com/ClaudeDevs/status/2132951645374091364) que l’appel n’était pas encore disponible dans le terminal, dans VS Code et sur mobile. La commande est pourtant présente dans la version que j’utilise, et [un article tiers la décrit](https://vanja.io/claude-picks-up/) avec la 2.1.350 sur macOS. Elle peut donc changer ou manquer chez toi.

| Action | Commande ou raccourci par défaut |
|---|---|
| Lancer l’appel | `/voice call` |
| Couper ou rouvrir le micro | `Ctrl+X`, puis `M` |
| Raccrocher | `Ctrl+X`, puis `H`, ou `/voice hangup` |

J’ai changé les raccourcis pour en avoir de plus simples. Lance `/keybindings`, puis ajoute ce bloc dans la liste `bindings` du fichier :

```json
{
  "context": "VoiceCall",
  "bindings": {
    "alt+m": "voice:callMute",
    "alt+h": "voice:callHangUp"
  }
}
```

Le contexte `VoiceCall` ne figure pas dans [la page des raccourcis](https://code.claude.com/docs/en/keybindings), qui décrit en revanche la syntaxe du fichier. Les changements s’appliquent sans redémarrer.

### Si l’appel ne démarre pas

Commence par `claude update`, puis `/login` si tu utilises une clé d’API, car il faut un compte Claude. La version 2.1.353 contient aussi des messages d’erreur qui renseignent sur les cas bloquants :

- Sous Linux, l’appel a besoin de la bibliothèque audio ALSA (`alsa-lib` sur Fedora et Arch, `libasound2` ou `libasound2t64` sur Debian et Ubuntu).
- Sur un Mac piloté en SSH, le système ne peut pas demander l’accès au micro. Il faut lancer Claude Code sur le Mac lui-même.
- Certains réseaux bloquent l’audio de l’appel, et le programme conseille alors d’en essayer un autre. Un réseau d’entreprise filtré est un suspect plausible.
- La commande ne marche pas dans une session démarrée par l’app de bureau, où tu as le bouton.

## Ce que l’appel vocal ne fait pas encore, et ce que devient ta voix

L’appel est agréable, mais il reste une bêta avec des trous dans la documentation. Voici ceux qui comptent avant de l’utiliser sur un vrai projet.

### Les autorisations restent à l’écran

D’après [la documentation](https://code.claude.com/docs/en/desktop), tu réponds aux demandes d’autorisation et aux validations de plan sur l’écran. Tu ne peux donc pas partir te promener une heure et tout valider à la voix. L’exception, c’est un agent à qui tu as donné tous les droits, et c’est un autre sujet, avec d’autres risques.

Tu peux en revanche préparer l’appel. Lire des fichiers dans le dossier de travail ne demande pas d’autorisation, donc une question comme « où en est ce projet ? » passe en principe sans interruption. Pour le reste, ouvre [`/permissions`](https://code.claude.com/docs/en/permissions) et autorise les commandes précises que tu utilises souvent, comme `Bash(npm test *)`. Ces règles sont appliquées par Claude Code lui-même. Une limite écrite dans ton `CLAUDE.md` oriente l’agent, mais elle ne bloque rien. J’ai détaillé cette différence dans [les garde-fous d’un agent IA](/blog/garde-fous-ia-validations-audit).

### Ce qu’un appel consomme

**Ce point n’est pas documenté.** Deux règles voisines existent, et elles donnent des réponses opposées. [La transcription de la dictée](https://code.claude.com/docs/en/voice-dictation) ne consomme ni messages ni tokens. [Le mode vocal du chat Claude](https://support.claude.com/en/articles/11101966-use-voice-mode), lui, compte dans les limites habituelles de ton abonnement. Je n’ai trouvé aucune phrase qui tranche pour les appels dans Claude Code. Pour te faire une idée, regarde `/usage` avant et après un appel de dix minutes.

### Le trajet de l’audio et sa conservation

Pour la dictée, c’est écrit : ta voix part sur les serveurs d’Anthropic pour être transcrite, et rien n’est traité sur ta machine. Pour l’appel, la documentation dit seulement que son audio fait exception à la règle du HTTPS sur le port 443, sans décrire son trajet.

Sur la conservation, l’aide d’Anthropic écrit que l’audio du mode vocal [n’est pas gardé par défaut](https://support.claude.com/en/articles/11101966-use-voice-mode) : il est converti en texte, puis supprimé, et le texte reste. L’option de partage des enregistrements [n’existe que dans les apps iOS et Android](https://support.claude.com/en/articles/17644704-share-your-voice-recordings-with-anthropic). Ces deux pages parlent du mode vocal et de la dictée. Aucune ne dit noir sur blanc que la règle vaut pour un appel dans Claude Code, donc je le note comme non confirmé.

Le texte de tes sessions suit les règles habituelles de Claude Code. [La page sur les données](https://code.claude.com/docs/en/data-usage) indique 30 jours de conservation sur un compte individuel si tu refuses l’entraînement, et 5 ans si tu l’acceptes. Une copie lisible reste aussi sur ton ordinateur pendant 30 jours par défaut.

Pour une entreprise suisse, une règle prudente consiste à ne pas dire à voix haute ce que tu n’écrirais pas dans un outil en ligne. Si tu traites des données de clients, règle d’abord la question du cadre, que je décris dans [l’article sur l’IA et la nLPD](/blog/ia-nlpd-conformite-suisse). Avec un abonnement Team, un propriétaire de l’organisation peut couper le mode vocal, et ce réglage coupe aussi les appels dans Claude Code.

### Les fins d’appel et le réveil

La durée maximale n’est pas documentée. Les messages du programme montrent qu’un appel peut s’arrêter quand la conversation devient trop longue, après un long silence ou quand l’ordinateur se met en veille.

J’ai aussi demandé à l’assistant de se taire pendant que je filmais. Il m’a répondu que je pouvais le réveiller avec « Hey Claude, wake up », ou qu’il se réveillerait seul dans 9 minutes. La phrase marche chez moi, et je n’ai pas réussi à lui en donner une autre. C’est l’observation d’un seul utilisateur, et je n’ai trouvé ce comportement dans aucune page officielle.

### Skydive d’OpenAI, un outil voisin encore fermé aux abonnés Pro en Suisse

OpenAI a lancé [Skydive](https://openai.com/index/meet-skydive/) le 14.12.2026 dans l’app ChatGPT pour macOS. Tu lui parles aussi, mais l’outil voit ton écran, clique et tape dans tes applications. Au lancement, il n’était pas ouvert aux abonnés Pro en Suisse, dans l’Espace économique européen et au Royaume-Uni. Les comptes Business Premium y ont accès partout.

## Organiser ses fichiers pour qu’un agent vocal réponde juste

À l’écrit, tu corriges un agent qui se trompe de fichier : tu colles le bon chemin et il repart. À la voix, tu n’as pas tes fichiers sous les yeux, et dicter un chemin est pénible. L’agent doit donc trouver seul. S’il tombe sur trois versions du même document, il risque de te répondre à partir de la mauvaise, et tu ne verras pas laquelle il a lue.

J’en ai eu un bon exemple en préparant la vidéo. Je n’avais rien dit à Claude sur Barnaby, et il l’a retrouvé tout seul dans mes dossiers en me rappelant que j’avais déjà fait une application proche du sujet. Chez moi, tout est dans un seul dossier, avec mes notes, mon contenu et mes projets.

Voici une version simple à reproduire, en cinq étapes. L’exemple est inventé : une personne indépendante avec deux projets en cours.

### Étape 1 : un seul dossier, avec des noms qui se prononcent

```text
travail/
├── CLAUDE.md
├── notes/
├── projets/
│   ├── site-boulangerie/
│   │   ├── ETAT.md
│   │   └── textes/
│   └── application-stock/
│       ├── ETAT.md
│       └── code/
└── _archive/
    └── salon-printemps/
```

Choisis des noms que tu peux dire à voix haute. « Le site de la boulangerie » mène à `site-boulangerie`, alors que personne ne dit « V3 final 2 » à un assistant. Garde une seule version active de chaque document et envoie les anciennes dans l’archive.

### Étape 2 : un fichier d’accueil court qui dit où aller

`CLAUDE.md` est lu au début de chaque session. Il sert de plan : si tu cherches une tâche, va ici, si tu cherches une idée, va là. Tu peux partir de `/init`, qui en génère un, ou coller cette phrase dans Claude Code :

```text
Écris un fichier CLAUDE.md qui explique ce qu'il y a dans ce dossier et où trouver chaque chose. 60 lignes maximum.
```

Relis-le et corrige ce qui est faux. Pour notre exemple, le résultat ressemblerait à ceci :

```markdown
# Mon dossier de travail

Ce fichier dit où aller. Ouvre seulement ce dont tu as besoin.

## Où est chaque chose

| Je cherche | Aller à |
|---|---|
| où en est un projet | `projets/<nom>/ETAT.md` |
| les textes du site de la boulangerie | `projets/site-boulangerie/textes/` |
| le code de l'application de stock | `projets/application-stock/code/` |
| une idée ou une note de lecture | `notes/` |

## Règles

1. Pour savoir où en est un projet, lis d'abord son `ETAT.md`.
2. N'ouvre pas `_archive/`, sauf si je te le demande.
3. Si deux fichiers se contredisent, dis-le-moi et cite les deux.
4. Si tu ne trouves pas une information, dis-le au lieu de la déduire.
5. Ne supprime rien sans mon accord.
```

Anthropic conseille [moins de 200 lignes par fichier](https://code.claude.com/docs/en/memory), parce qu’un fichier long occupe plus de contexte et que ses consignes sont moins bien suivies. Le mien faisait 143 lignes, et il en fait maintenant 61. Il dit où aller, il donne quelques règles, et le reste est rangé ailleurs.

### Étape 3 : une note d’état par projet

C’est le fichier qui sert le plus à l’oral, parce que « où j’en suis ? » est la question qu’on pose le plus naturellement en parlant. Chez moi, chaque projet a une petite note qui dit où ça en est, ce qui reste à faire et ce qui bloque.

```markdown
# Site de la boulangerie : état au 18.12.2026

**En une phrase** : la page d'accueil est prête, il manque les photos.

## Prochaine action
Intégrer les photos dès qu'elles arrivent.

## Ce qui bloque
Les photos sont attendues pour le 08.01.

## Décisions prises
- 12.12 : pas de commande en ligne dans la première version.
```

La date et la phrase de résumé font l’essentiel du travail. La date permet de repérer une note périmée, et la phrase donne une réponse courte à lire à voix haute. Une note d’état se remplace au lieu de s’allonger, sinon elle devient un journal que l’agent doit trier.

La mienne est mise à jour automatiquement à la fin d’une session. Pour commencer, une phrase suffit au moment de t’arrêter :

```text
Mets à jour l'ETAT.md du projet : une phrase de résumé, la prochaine action, ce qui bloque, la date du jour. Remplace l'ancien contenu, 20 lignes maximum.
```

### Étape 4 : une archive pour ce qui est terminé

On oublie facilement ce point. Un projet fini qui reste au milieu des autres continue d’attirer l’agent, qui y retourne chercher des informations sans utilité. Je m’en suis rendu compte au fur et à mesure. Déplace le dossier dans `_archive/` et garde la règle « n’ouvre pas l’archive, sauf si je te le demande ». Tu gardes l’accès au cas où, et l’agent n’y va plus de lui-même.

### Étape 5 : trois questions à voix haute pour vérifier

Ouvre une nouvelle session, lance un appel et pose ces questions sans donner de chemin :

1. « Où en est le site de la boulangerie ? »
2. « Qu’est-ce qui me bloque en ce moment, tous projets confondus ? »
3. « Qu’est-ce qu’on a décidé pour la commande en ligne ? »

Demande chaque fois quel fichier a servi à répondre. Une réponse fausse te montre l’endroit à corriger : une ligne manquante dans le plan, une note périmée ou un doublon. Corrige le fichier plutôt que ta question, et la prochaine session en profitera aussi. C’est le même principe que pour [former un agent en corrigeant son travail](/blog/former-agent-ia-voir-faire-corriger) : il ne retient que ce qui est écrit.

## ICM Architect, le skill gratuit qui propose un rangement

Si ton dossier est trop en désordre pour commencer à la main, [ICM Architect](https://github.com/RinDig/icm-architect) peut faire le diagnostic. C’est un skill open source sous licence MIT, donc un dossier d’instructions que ton agent suit. Son idée de départ me plaît : un seul agent qui lit les bons fichiers au bon moment peut remplacer une équipe d’agents dans beaucoup de cas. Les auteurs posent eux-mêmes la limite et excluent la collaboration en temps réel entre plusieurs agents et les services à forte charge.

Sur un dossier existant, la méthode suit cet ordre :

1. Elle fait l’inventaire sans rien déplacer.
2. Elle classe chaque fichier et cherche ce qui pointe vers lui.
3. Elle propose une nouvelle arborescence et attend ton accord.
4. Elle copie, vérifie, puis retire l’original. Les fichiers morts vont dans une archive au lieu d’être supprimés.
5. Elle termine par un test : un agent sans mémoire doit s’orienter avec les seuls fichiers.

Pour l’installer dans Claude Code, place le dossier `icm-architect` dans `~/.claude/skills/`, ouvre ton dossier de travail et demande « audit this folder ». Fais une sauvegarde avant, et lis la proposition en entier avant de dire oui.

De mon côté, je ne m’en suis pas servi pour tout refaire. Ma base était déjà bonne, donc j’ai appliqué ses règles à quelques fichiers, dont ce fameux `CLAUDE.md`. Le seuil d’environ 60 lignes vient de lui, et il est bien plus strict que celui d’Anthropic.

### Garder des fichiers qui marchent avec un autre agent

Parler à Claude Code t’enferme un peu plus chez Anthropic. Tes fichiers, eux, restent du Markdown que n’importe quel agent peut lire, et c’est pour ça que je mets la priorité sur eux plutôt que sur l’outil.

Le plus simple est d’appeler ton plan `AGENTS.md`, un nom que plusieurs agents lisent déjà. [Claude Code le lit directement](https://code.claude.com/docs/en/memory) depuis la version 2.1.277, à condition qu’il n’y ait pas de `CLAUDE.md` dans le dossier ou au-dessus. Si tu veux garder les deux, ton `CLAUDE.md` peut contenir une seule ligne, `@AGENTS.md`. Tu évites ainsi de maintenir deux copies qui finissent par diverger.

## Quand écrire reste plus efficace que parler

Je garde les deux, parce qu’ils sont complémentaires. J’utilise la voix pour savoir où j’en suis, donner des idées et faire de petits tests du quotidien. Sur un projet déjà construit, je peux aussi demander deux ou trois modifications.

| Situation | Ce que je choisirais |
|---|---|
| Savoir où en est un projet, ajouter une idée | La voix |
| Demander une petite modification sur un projet en place | La voix, avec un contrôle du résultat à l’écran |
| Donner un chemin, une commande ou un nom exact | Le clavier |
| Réfléchir à un plan ou à une architecture | Le clavier |
| Lire une réponse longue | L’écran |
| Travailler dans un co-working | Le clavier |

Deux raisons reviennent souvent. On lit bien plus vite qu’on n’écoute, et c’est aussi pour ça que les messages vocaux d’une minute agacent tout le monde. Et on ne pense pas de la même façon quand on se pose pour écrire. Parler en continu fatigue aussi, surtout sans habitude, donc garde un verre d’eau à côté.

Si tu cherches une voix pour répondre au téléphone à tes clients, le besoin est différent. J’en parle dans [l’article sur l’agent vocal IA en entreprise](/blog/agent-vocal-ia-entreprise). Et pour un assistant branché sur tes mails et ton agenda, regarde plutôt [ce qu’on peut confier à Nod](/blog/nod-n8n-agent-ia-personnel).

## FAQ sur l’appel vocal de Claude Code

### Quelle différence entre /voice et /voice call dans Claude Code ?

`/voice` active la dictée : tu parles, ton texte s’écrit dans le terminal et la réponse reste écrite. `/voice call` lance un appel, avec une réponse à voix haute. La dictée est documentée, alors que la commande d’appel dans le terminal ne l’était pas encore le 21.12.2026.

### L’appel vocal consomme-t-il mon abonnement Claude ?

Ce n’est pas documenté pour Claude Code au 21.12.2026. La dictée ne compte pas dans les limites, tandis que le mode vocal du chat Claude compte. Compare `/usage` avant et après un appel pour mesurer chez toi.

### Peut-on valider une autorisation à la voix ?

Non, tu y réponds sur l’écran. Tu peux réduire le nombre de demandes en autorisant à l’avance des commandes précises avec `/permissions`.

## Conclusion : commencer par le dossier, puis lancer un appel

Ce n’est pas encore le Jarvis d’Iron Man, mais il y a un an, je ne pensais pas pouvoir discuter comme ça avec mon ordinateur en marchant dans mon appartement. Si tu veux essayer, écris d’abord ton fichier d’accueil et une note d’état, puis lance un appel avec les trois questions de l’étape 5. Tu sauras vite ce qui manque dans ton rangement. Ce travail te servira aussi au clavier, et il te suivra si tu changes d’agent.

Si tu veux mettre [un assistant IA sur les documents de ton entreprise](/blog/assistant-ia-interne-entreprise) et que tu ne sais pas par où commencer le rangement, on peut regarder ça ensemble.

[**Discuter de ton projet →**](/contact?utm_source=blog&utm_medium=article&utm_campaign=parler-a-claude-code-mode-vocal)

---

## Sources et Références

Pages lues le 21.12.2026.

- [Anthropic, Voice conversations in Claude Code](https://claude.com/changelog/voice-conversations-in-claude-code) : annonce du 15.12.2026, surfaces et abonnements.
- [Claude Code, application de bureau](https://code.claude.com/docs/en/desktop) : bouton « Talk to Claude », validations à l’écran, réseau.
- [Claude Code, dictée vocale](https://code.claude.com/docs/en/voice-dictation) : fonctionnement, langues, audio et limites.
- [Claude Code, raccourcis clavier](https://code.claude.com/docs/en/keybindings), [permissions](https://code.claude.com/docs/en/permissions), [mémoire et fichiers d’instructions](https://code.claude.com/docs/en/memory) et [données](https://code.claude.com/docs/en/data-usage).
- [Aide Claude, mode vocal](https://support.claude.com/en/articles/11101966-use-voice-mode) et [partage des enregistrements](https://support.claude.com/en/articles/17644704-share-your-voice-recordings-with-anthropic).
- [ClaudeDevs, message du 15.12.2026](https://x.com/ClaudeDevs/status/2132951645374091364) : navigateurs pris en charge, terminal, VS Code et mobile exclus au lancement.
- [Vanja, Claude Code voice calls in the terminal](https://vanja.io/claude-picks-up/) : essai tiers de `/voice call` avec la version 2.1.350.
- [ICM Architect, dépôt et méthode](https://github.com/RinDig/icm-architect), licence MIT.
- [OpenAI, Meet Skydive](https://openai.com/index/meet-skydive/) : fonctionnement et disponibilité.
- Messages et raccourcis intégrés à Claude Code 2.1.353, relevés sur ma machine.
