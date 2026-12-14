---
title: "Former un agent IA : voir, faire, corriger (cas réel)"
h1: "Former un agent IA comme un stagiaire : la méthode voir, faire, corriger, appliquée à un vrai agent mail"
description: "Un agent IA se forme comme un stagiaire : des exemples, de vrais cas, des corrections notées. La méthode voir, faire, corriger, sur un agent mail réel."
pubDate: 2026-12-10
author: "Jon"
image:
  url: "/images/blog/former-agent-ia-voir-faire-corriger.webp"
  alt: "Illustration : une boucle de fil teal relie un livre ouvert, une main mécanique qui écrit sur une feuille et une main de statue qui la corrige au crayon"
category: "automatisation"
tags: ["agent-ia", "hermes", "assistant-ia", "methode", "emails"]
featured: false
draft: false
readingTime: 12
slug: former-agent-ia-voir-faire-corriger
youtubeId: "tOxjgPTTYeE"
youtubeTitle: "Un agent Hermes qui gère les mails de Wildcat"
faqs:
  - question: "Former un agent IA, est-ce qu'il faut réentraîner le modèle ?"
    answer: "Non. Le modèle reste le même du premier au centième jour. Ce qui change, c'est ce que l'agent lit à chaque tâche : ses exemples, sa base de connaissances, sa mémoire et ses procédures. Former un agent, c'est remplir et corriger ces documents."
  - question: "Combien d'exemples faut-il donner à un agent IA ?"
    answer: "Quelques bons exemples réels valent mieux qu'une longue liste de règles. Pour un agent mail, une dizaine de vraies réponses de la personne qui répond d'habitude, couvrant les demandes fréquentes, suffit pour démarrer. La qualité compte plus que le nombre : l'agent copie aussi les défauts."
  - question: "Combien de temps avant de laisser un agent IA répondre seul ?"
    answer: "Chez Wildcat, la règle est de rester au moins deux semaines en brouillons validés, puis de mesurer la part des brouillons envoyés sans correction. Au-dessus de 70 %, on peut ouvrir l'envoi direct, mais seulement sur une liste fermée de sujets simples comme les horaires ou les tarifs."
  - question: "Que se passe-t-il si je corrige les réponses de l'agent directement dans ma boîte mail ?"
    answer: "La réponse part juste, mais l'agent ne le sait pas. Une correction qui n'est écrite ni dans sa mémoire ni dans sa base de connaissances est perdue, et il refera la même erreur. Il faut corriger là où il peut lire : un bouton de correction, un message à l'agent, une mise à jour du wiki."
  - question: "Cette méthode marche-t-elle avec d'autres outils qu'Hermes ?"
    answer: "Oui. La boucle voir, faire, corriger ne dépend pas de l'outil. Il faut trois choses : un endroit pour les exemples et les faits, un mode brouillon validé par un humain, et un endroit où les corrections sont notées et relues par l'agent. Hermes les offre d'origine avec sa mémoire et ses skills ; ailleurs, il faut les construire."
---
**Pour former un agent IA, on fait comme avec un stagiaire.** Tu lui montres des exemples réels, tu le laisses travailler sur de vrais cas en brouillon, et chaque correction que tu fais est écrite quelque part où il la relira. C’est la boucle « voir, faire, corriger » que l’auteur Scott Young, qui écrit sur l’apprentissage, décrit pour les humains. Elle marche aussi pour un agent, à une différence près : l’agent n’apprend que ce qui est noté.

Je l’applique depuis octobre sur Jerry, l’agent Hermes qui prépare les réponses aux mails de Wildcat, un camp de Muay Thai à Chiang Mai. L’architecture technique de cet agent est détaillée dans [l’article sur l’agent IA qui répond aux mails clients](/blog/agent-ia-repondre-mails-clients). Ici, je parle de la méthode : comment on passe d’un agent qui écrit comme un robot à un agent dont les brouillons partent sans retouche.

> **L’essentiel en bref**
>
> - Une compétence s’apprend en boucle : voir un exemple, faire soi-même, être corrigé vite. Deux études connues le montrent chez l’humain.
> - Pour un agent, le plus efficace, ce sont de vraies réponses de ton équipe : elles font disparaître le ton robot.
> - L’agent doit travailler sur de vrais cas dès le début, en brouillon, avec un humain qui valide chaque envoi.
> - Le modèle ne change jamais. Une correction qui n’est pas écrite dans sa mémoire ou sa base de connaissances est perdue.
> - Un chiffre simple, la part des brouillons envoyés sans correction, dit quand lâcher la main, sujet par sujet.

> **La version courte est sur X.** J’ai résumé cette méthode en petit guide, sans les études ni la FAQ, sur [mon compte X](https://x.com/jonvolio). Ici, je vais au fond : les études, le cas complet, les coûts et les limites.

## La boucle voir, faire, corriger, d’où elle vient

Dans un article de 2022, [See-Do-Feedback](https://www.scotthyoung.com/blog/2022/04/21/see-do-feedback/), il ramène la pratique à trois temps :

1. **Voir** : regarder un exemple de quelqu’un qui sait résoudre le problème.
2. **Faire** : résoudre soi-même un vrai problème.
3. **Corriger** : vérifier si on a juste, et ce qu’on a raté.

Puis on recommence. Pour lui, apprendre efficacement, c’est surtout régler les détails de cette boucle. Il s’appuie sur deux études qui, à première vue, se contredisent.

### Les exemples battent les exercices (au début)

En 1985, John Sweller et Graham Cooper font travailler des lycéens qui découvrent l’algèbre. Un groupe résout des exercices. L’autre groupe étudie des exercices déjà résolus, étape par étape. Au test final, le groupe des exemples fait mieux, alors que l’autre groupe avait réussi tous ses exercices d’entraînement ([effet de l’exemple résolu](https://en.wikipedia.org/wiki/Worked-example_effect)).

L’explication : quand tu découvres un sujet, chercher la solution prend toute ton attention. Il ne t’en reste plus pour comprendre la méthode. L’exemple te montre le bon chemin au lieu de te le faire deviner.

Une nuance importante : l’effet s’inverse quand on maîtrise déjà le sujet. Les exemples servent donc au démarrage, puis on les retire petit à petit.

### Faire bat relire

En 2011, Jeffrey Karpicke et Janell Blunt publient dans *Science* une étude sur des étudiants qui apprennent un texte scientifique. Certains le relisent plusieurs fois ou font une carte mentale. D’autres le lisent, puis se forcent à le réécrire de mémoire. Le groupe qui se rappelle apprend le plus, y compris sur des questions de compréhension. Et les étudiants pariaient sur l’inverse ([PubMed](https://pubmed.ncbi.nlm.nih.gov/21252317/)).

Les deux études ne se contredisent pas. Ceux qui se rappelaient avaient lu le texte une fois : on ne se rappelle pas ce qu’on n’a jamais vu. Et l’algèbre était un sujet nouveau et complexe. La règle qui en sort : quelques exemples d’abord, surtout quand le sujet est difficile, puis pratiquer sans les avoir sous les yeux.

### Pourquoi la correction compte autant

Scott donne trois raisons. La correction répare l’erreur. Elle renforce ce qui a marché. Et elle dit où mettre l’effort au prochain tour, sinon on s’épuise sur les mauvaises choses. Avec une condition : une erreur n’aide que si le retour arrive vite.

## Pourquoi la boucle marche aussi pour un agent IA

Les études de Scott portent sur des humains. Un agent IA n’a pas de cerveau, et je ne vais pas prétendre le contraire. Mais les trois temps se transposent bien, pour des raisons propres aux modèles de langage.

**Voir.** Un modèle de langage suit mieux quelques exemples qu’une description de la tâche. C’est documenté depuis l’article qui a présenté GPT-3, dont le titre dit tout : [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165) (« les modèles de langage apprennent avec quelques exemples »).

**Faire.** Un agent qui travaille sur de vrais cas montre ses vraies erreurs. Celles qu’on n’aurait jamais imaginées en écrivant une consigne.

**Corriger.** C’est là que la différence avec l’humain est la plus nette. Ton stagiaire retient ce que tu lui dis. Le modèle, lui, ne change pas : il est le même le premier et le centième jour. Ce qui change, ce sont les documents qu’il lit à chaque tâche :

- ses **exemples** (les réponses de référence) ;
- sa **base de connaissances** (les faits : prix, horaires, conditions) ;
- sa **mémoire** (les règles apprises en route) ;
- ses **procédures**, qu’Hermes appelle des skills et qu’il s’écrit lui-même quand il réussit un travail ([documentation Hermes](https://hermes-agent.nousresearch.com/docs)). Le même mot désigne les [skills de design d’un agent de code](/blog/design-ia-3-methodes).

Former un agent, c’est remplir et corriger ces quatre documents. Une correction qui n’arrive dans aucun d’eux est perdue.

## Comment former un agent IA : le cas de l’agent mail de Wildcat

Wildcat reçoit chaque semaine des questions par mail et par le formulaire du site : les prix, le visa pour la Thaïlande, le logement, les disponibilités. Meaw, la propriétaire, répondait à la main, souvent en retard. Aujourd’hui, un petit programme relève la boîte, l’IA écrit un brouillon, et la carte arrive dans le groupe Telegram de l’équipe. Meaw clique, le mail part. Jerry, l’agent Hermes, vit dans le même groupe : on lui parle, il se souvient.

Voici comment la boucle s’est jouée.

### Voir : les vraies réponses de Meaw

La première version avait des consignes de style : sois chaleureux, sois court, tutoie le client. Les brouillons étaient polis, propres, et sonnaient comme un robot.

Ce qui a changé les choses : donner à l’IA de vrais mails envoyés par Meaw. L’agent a vu comment elle salue, ce qu’elle dit d’abord, comment elle parle des prix, comment elle termine. Le ton robot a disparu.

Même logique pour les faits. Jerry a parcouru le site de Wildcat et en a tiré un wiki : des fichiers texte courts, une page par sujet, chaque fait avec sa source. Quand un client demande le prix de dix séances, le brouillon dit 3000 bahts parce que ce prix est écrit dans le wiki. Et quand un prix, un créneau ou une promesse n’a pas de source, le brouillon le dit et la question part à Meaw.

**À retenir pour ton agent :** rassemble une dizaine de vraies réponses de la personne qui répond d’habitude, sur les demandes les plus fréquentes. Choisis les bonnes : l’agent copie aussi les défauts.

### Faire : des brouillons sur de vrais mails dès le premier jour

Dès la mise en route, Jerry prépare un brouillon pour chaque vrai mail. Il lui faut entre 10 et 45 secondes. La carte arrive avec un résumé de la demande, ce qu’il faut vérifier, le mail d’origine et le brouillon.

Il ne peut rien envoyer seul. C’est voulu, et c’est aussi ce qui rend la pratique sans risque : il fait, quelqu’un regarde. La seule exception est un accusé de réception court, dans la langue du client, sans prix ni lien.

Il y a eu une boucle plus courte avant celle-ci, pour choisir le modèle d’IA. J’ai testé plusieurs modèles bon marché sur 10 vraies demandes. GLM 5.3 a gagné : le plus rapide, et aucune réponse cassée. Une boucle courte comme celle-là va vite mais reste artificielle. La vraie formation, ce sont les mails de tous les jours.

**À retenir pour ton agent :** commence en mode brouillon sur tes vrais cas, avec une validation humaine avant chaque envoi. Prévois au moins deux semaines.

### Corriger : trois boutons et une phrase

Chaque carte porte trois boutons :

- **Send** : le brouillon est bon, il part tel quel ;
- **Fix** : Meaw écrit ce qui ne va pas, Jerry refait le brouillon ;
- **Already answered** : elle a déjà répondu ailleurs, par WhatsApp par exemple.

Et surtout, on peut parler à Jerry dans le groupe. Par exemple : « Jerry, retiens que les cours du dimanche sont annulés en décembre. » Il le note dans sa mémoire, et les brouillons de la semaine suivante l’appliquent. Un nouveau tarif ? Il l’ajoute au wiki.

Pour que le retour arrive vite, comme le demande Scott, une carte sans clic depuis 24 heures revient chaque matin en bas du groupe, avec le nombre de jours d’attente. Rien ne s’endort.

**Le piège à éviter :** corriger le brouillon directement dans la boîte mail, sans rien dire à l’agent. La réponse part juste, mais Jerry n’en sait rien et refera la même erreur. C’est corriger une copie sans jamais la rendre à l’élève.

### Mesurer : la note du lundi

Chaque lundi, une ligne arrive dans le groupe : combien de brouillons sont partis, et combien sans passer par Fix. L’objectif est de 70%.

Ce chiffre fait deux choses. Il montre si la formation avance. Et il dit quand lâcher la main : au-dessus de 70% sur la durée, l’étape suivante est de laisser Jerry répondre seul, mais seulement sur une liste fermée de sujets simples, comme les horaires ou les tarifs. Le reste continue en brouillon.

C’est la logique de Scott jusqu’au bout : beaucoup d’aide au début, puis de moins en moins, au rythme des progrès. L’agent gagne son autonomie sujet par sujet.

> **Tu veux un agent formé de cette façon ?** Les exemples, le wiki, le mode brouillon, les deux semaines de rodage et la note du lundi : c’est la méthode que j’applique quand je mets en place mon [agent IA sur mesure Hermès](/hermes) dans une entreprise. [Discuter de ton projet →](/contact?utm_source=blog&utm_medium=article&utm_campaign=former-agent-ia-voir-faire-corriger-milieu)

## Les deux réglages de la boucle

Scott termine sur deux réglages. Ils comptent autant pour un agent.

### La taille du morceau

Au début, on confie à l’agent un morceau précis : préparer les réponses aux demandes de clients. Chez Wildcat, les newsletters et les notifications sont écartées par des règles fixes avant même que l’IA ne lise quoi que ce soit. Jerry ne touche ni à WhatsApp, ni à Instagram, ni aux réservations.

Un morceau petit, c’est une boucle rapide : beaucoup de cas, beaucoup de corrections, des progrès visibles. Tu élargis ensuite. C’est aussi ce que je conseille dans [la feuille de route pour déployer un agent IA](/blog/implementer-agent-ia-etapes) : un cas d’usage cadré avant tout le reste.

### Les boucles courtes et la vraie vie

Une boucle courte (10 demandes de test, un tableau de résultats) donne une réponse en une heure. Elle sert à trancher une question précise, comme le choix du modèle. Mais elle ne remplace pas la vraie vie : les mails mal écrits, les questions à moitié posées, le client qui a déjà écrit sur WhatsApp. Il faut les deux, dans cet ordre.

## Ce que coûte cette formation

En argent, presque rien. Chez Wildcat, l’agent revient à environ 2 dollars par mois pour 100 demandes de clients et 300 messages à Jerry, soit un demi-centime par brouillon, mesuré sur 49 vrais mails. Tout le système tient dans environ 600 Mo de mémoire sur un petit serveur.

En temps, il faut être honnête : les deux premières semaines, quelqu’un regarde chaque brouillon. C’est le prix de la boucle. La bonne nouvelle, c’est que ce temps ne s’ajoute pas vraiment : Meaw répondait déjà à ces mails à la main. Elle passe d’écrire à relire, puis de relire à cliquer.

## Les limites de la méthode

- **Un agent ne progresse pas tout seul.** Sans personne pour corriger, il stagne. La boucle demande un humain présent, surtout au début.
- **Il copie ce que tu lui montres.** Des réponses de référence bâclées donnent des brouillons bâclés.
- **Une mauvaise règle reste.** Ce que l’agent note dans sa mémoire, il faut pouvoir le relire et l’effacer. Une consigne mal comprise un jour peut ressortir des semaines plus tard.
- **La mémoire est une porte.** Si un mail d’inconnu pouvait écrire dans la mémoire de l’agent, il pourrait y glisser une fausse règle. Chez Wildcat, l’IA qui lit les mails n’a aucun outil, et seule l’équipe enrichit la mémoire. Le détail est dans [l’article sur l’architecture de l’agent](/blog/agent-ia-repondre-mails-clients).
- **Les études portent sur des humains.** La boucle se transpose bien aux agents, mais la mécanique n’est pas la même. Chez l’humain, c’est le cerveau qui change ; chez l’agent, ce sont les documents qu’il lit.

## FAQ sur la formation d’un agent IA

### Former un agent IA, est-ce qu’il faut réentraîner le modèle ?

Non. Le modèle reste le même du premier au centième jour. Ce qui change, c’est ce que l’agent lit à chaque tâche : ses exemples, sa base de connaissances, sa mémoire et ses procédures. Former un agent, c’est remplir et corriger ces documents.

### Combien d’exemples faut-il donner à un agent IA ?

Quelques bons exemples réels valent mieux qu’une longue liste de règles. Pour un agent mail, une dizaine de vraies réponses de la personne qui répond d’habitude, couvrant les demandes fréquentes, suffit pour démarrer. La qualité compte plus que le nombre : l’agent copie aussi les défauts.

### Combien de temps avant de laisser un agent IA répondre seul ?

Chez Wildcat, la règle est de rester au moins deux semaines en brouillons validés, puis de mesurer la part des brouillons envoyés sans correction. Au-dessus de 70%, on peut ouvrir l’envoi direct, mais seulement sur une liste fermée de sujets simples comme les horaires ou les tarifs.

### Que se passe-t-il si je corrige les réponses de l’agent directement dans ma boîte mail ?

La réponse part juste, mais l’agent ne le sait pas. Une correction qui n’est écrite ni dans sa mémoire ni dans sa base de connaissances est perdue, et il refera la même erreur. Il faut corriger là où il peut lire : un bouton de correction, un message à l’agent, une mise à jour du wiki.

### Cette méthode marche-t-elle avec d’autres outils qu’Hermes ?

Oui. La boucle voir, faire, corriger ne dépend pas de l’outil. Il faut trois choses : un endroit pour les exemples et les faits, un mode brouillon validé par un humain, et un endroit où les corrections sont notées et relues par l’agent. Hermes les offre d’origine avec sa mémoire et ses skills ; ailleurs, il faut les construire.

## Conclusion

Un agent IA progresse quand on le forme. Montre-lui de vrais exemples. Fais-le travailler sur de vrais cas, en brouillon. Écris chaque correction là où il la relira. Et donne-toi un chiffre qui dit quand lui laisser la main, sujet par sujet.

Si tu te demandes par quel outil commencer, [l’article sur Hermes Agent pour les PME](/blog/hermes-agent-ia-pme) explique ce qu’il fait et ce qu’il coûte, et [le guide d’installation d’Hermes](/blog/installer-hermes-agent) le met en route sur ton serveur. Et si tu préfères qu’on le fasse ensemble, c’est l’objet de [l’offre Hermès](/hermes).

[**Discuter de ton projet →**](/contact?utm_source=blog&utm_medium=article&utm_campaign=former-agent-ia-voir-faire-corriger)

---

## Sources et Références

Accès le 10.12.2026.

- Scott H. Young, [See-Do-Feedback : The Right Way To Practice](https://www.scotthyoung.com/blog/2022/04/21/see-do-feedback/), 2022.
- Sweller, J. et Cooper, G. A., « The Use of Worked Examples as a Substitute for Problem Solving in Learning Algebra », *Cognition and Instruction*, 1985. Résumé : [Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect).
- Karpicke, J. D. et Blunt, J. R., « Retrieval Practice Produces More Learning than Elaborative Studying with Concept Mapping », *Science*, 2011 : [PubMed](https://pubmed.ncbi.nlm.nih.gov/21252317/).
- Brown, T. et al., [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165), 2020.
- Nous Research, [documentation de Hermes Agent](https://hermes-agent.nousresearch.com/docs).
