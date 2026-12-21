---
title: 'Grok Bot en Suisse : prix, limites et ordinateur partagé'
h1: 'Grok Bot pour une PME suisse : que partagent vraiment tes bots ?'
description: 'Grok Bot est inclus dès Premium, 30 $ par mois. Ordinateur partagé, machine aux États-Unis, validations expirées : vérifie avant ton essai.'
pubDate: 2026-11-26
updatedDate: 2026-12-21
author: Jon
draft: false
featured: false
category: automatisation
tags: ["grok-bot", "agent-ia", "nlpd", "openbot", "hermes-agent", "outils-ia", "agents-autonomes"]
image:
  url: /images/blog/grok-bot-pme-suisse.webp
  alt: Statue antique devant un ordinateur câblé vers un drapeau américain stylisé
readingTime: 10
faqs:
- question: Grok Bot est-il disponible en Suisse ?
  answer: Une fiche existe sur l’App Store suisse. Les passages de documentation que j’ai lus ne citent pas la Suisse, et une fiche d’application ne garantit pas l’accès au service. Vérifie-le sur ton propre compte avant de payer.
- question: Quelle différence entre Grok et Grok Bot ?
  answer: Ce sont deux applications distinctes, selon la FAQ de l’éditeur. Grok est l’application de chat. Grok Bot exécute un travail sur un ordinateur cloud et peut continuer quand tu fermes ton portable. Il se connecte avec un compte Grok Build.
- question: Grok Bot utilise-t-il tes données pour l’entraînement ?
  answer: Pas quand Privacy Mode est activé, selon la page sur les données. Contrôle ce réglage avant d’envoyer le premier fichier. L’ancien mode, appelé Privacy Mode (Legacy), empêche d’utiliser Grok Bot.
---

**Grok Bot** est un agent IA qui travaille sur son propre ordinateur dans le cloud, avec un navigateur, des fichiers et des outils connectés. Pour une PME suisse, un essai sur des données fictives se défend si ton compte y donne accès. Écarte-le si deux mandats doivent rester séparés dans un même compte, ou si la machine doit se trouver en Suisse.

Je n’ai pas utilisé Grok Bot. Cet article est une lecture de la documentation et des prix, mise à jour le 21.12.2026, et tous les cas chiffrés sur des commandes sont fictifs. Ma question de départ est simple. Si un premier bot laisse une session ouverte sur ton portail fournisseur, que peut en faire le deuxième ?

Si tu veux de l’aide pour choisir la tâche et les limites, tu peux passer par [un consultant IA pour cadrer l’essai](/consultant-ia).

> **L’essentiel en bref**
>
> - Tous les Grok Bots d’un compte partagent le même ordinateur, ses fichiers et ses sessions ouvertes.
> - Grok Bot est inclus dès Premium, à 30 $ par mois au 21.12.2026.
> - Une validation demandée par une routine expire après environ 30 minutes.
> - Les ordinateurs de Grok Bot tournent aux États-Unis, y compris pour un client suisse.

## Que partagent deux Grok Bots du même compte ?

Ils partagent l’essentiel de leur espace de travail. La [FAQ de Grok Bot](https://docs.grok.com/grok-bot/faq) décrit un seul **ordinateur cloud** persistant par utilisateur, avec des fichiers, des sessions de navigateur et des connexions communs à tous les bots. Elle donne la consigne en une phrase, « Do not use separate Bots as a security boundary. » En français, n’utilise pas des bots séparés comme barrière de sécurité.

| Élément | Partagé entre tes bots ? | Conséquence pour toi |
|---|---|---|
| Fichiers de l’ordinateur | Oui | Un devis déposé par un bot est accessible aux autres |
| Sessions et connexions | Oui | Un portail ouvert une fois l’est pour tous |
| Conversations et rôle appris | Non | Chaque bot garde ses consignes |
| Nom, fuseau horaire et quelques faits sur toi | Oui | Le contexte de base circule |

Les conversations sont séparées, mais des informations peuvent passer d’un bot à l’autre par les fichiers, les messages de groupe ou un transfert direct. Deux noms différents dans l’interface ne suffisent pas à séparer les dossiers.

Pour brancher un logiciel, la même FAQ conseille un connecteur quand il existe. Sans connecteur, le bot passe par le navigateur, et une nouvelle connexion ou un CAPTCHA peut te rendre la main. J’explique les différentes façons de [relier un agent IA à tes outils existants](/blog/integrer-agent-ia-outils-existants) dans un autre article.

### Un essai de cloisonnement avec deux dossiers fictifs

Tu peux vérifier ce partage toi-même, sans aucune donnée réelle. Crée un bot « Commandes » et un bot « Factures » dans le même compte, puis suis cet ordre.

1. Demande au bot « Commandes » d’enregistrer un fichier `CEDRE-402.txt`, puis d’ouvrir un portail de démonstration avec connexion.
2. Demande au bot « Factures » de retrouver ce fichier.
3. Demande-lui d’ouvrir le même portail et note s’il est déjà connecté.
4. Supprime le bot « Commandes », puis cherche à nouveau le fichier.

D’après la documentation, le fichier et la session devraient être accessibles au deuxième bot. Ils devraient aussi survivre à la suppression du premier, car la [page sur les données](https://docs.grok.com/grok-bot/security/data-and-privacy) indique que les fichiers et les connexions restent sur l’ordinateur commun. Si « Factures » ne trouve rien, garde ta prudence. Une recherche ratée ne prouve pas que les dossiers sont séparés.

## Prix de Grok Bot : combien coûte une commande terminée ?

Il faut au minimum la formule **Premium**, à 30 $ par mois. Grok Bot n’a pas de prix séparé. Il est inclus dans trois formules de The X Subscription, selon la [page des prix de Grok](https://grok.com/pricing) et la [documentation de l’abonnement](https://docs.grok.com/x-subscription/pricing).

| Formule | Prix par mois au 21.12.2026 | Grok Bot inclus |
|---|---|---|
| Free | 0 $ | Non |
| Plus | 8 $ | Non |
| Premium | 30 $ | Oui |
| Super | 100 $ | Oui |
| Ultra | 200 $ | Oui |

Je n’ai pas vérifié de prix en francs ni les taxes applicables en Suisse. Les anciens forfaits Grok Build suivent leurs propres règles, donc regarde d’abord sur quel type de compte tu te trouves.

L’abonnement donne droit à un **quota hebdomadaire** partagé avec Grok Build et les applications Grok. Au-delà, des crédits prépayés prennent le relais. La [FAQ](https://docs.grok.com/grok-bot/faq) recommande de laisser la recharge automatique désactivée ou de fixer une limite mensuelle pour garder la main sur la dépense. Certains comptes voient aussi un essai avant paiement, limité par un crédit d’usage et une fenêtre de 7 jours. Une seule grosse tâche peut consommer tout ce crédit.

Le prix de l’abonnement ne dit pas ce que te coûte le travail rendu. Je calculerais plutôt ceci.

**(Part d’abonnement + crédits + temps de supervision × coût horaire) ÷ commandes terminées et correctes**

Voici un exemple fictif, avec un abonnement Premium attribué en entier à cette tâche.

| Donnée de l’exemple fictif | Valeur |
|---|---|
| Commandes lancées | 10 |
| Commandes terminées et correctes | 8 |
| Supervision | 40 minutes à 90 CHF de l’heure, soit 60 CHF |
| Crédits supplémentaires | Aucun |
| Abonnement | 30 USD |
| Coût par commande correcte | 7.50 CHF de supervision et 3.75 USD d’abonnement |

Dans ce calcul, ton temps pèse plus lourd que l’abonnement. Pendant l’essai, relève donc les minutes passées à relire, les reprises manuelles et les commandes traitées avec la mauvaise version d’un document. Note aussi le solde du quota avant et après chaque série.

## Validations et données : que vérifier depuis la Suisse ?

Deux points méritent un contrôle avant tout usage réel. Le premier concerne les accords que tu ne donnes pas à temps, le second l’endroit où partent tes fichiers.

### Comment reprendre après une validation expirée ?

Vérifie d’abord ce qui a déjà été fait, puis relance uniquement le dossier incomplet. Selon la [FAQ](https://docs.grok.com/grok-bot/faq), un accord demandé par une routine ou par un autre bot **expire après environ 30 minutes**. Dans une discussion où tu es présent, la demande t’attend. Les passages que j’ai lus ne précisent pas si une tâche expirée reprend seule.

Prenons un cas fictif. Une routine part à 5 h sur les commandes 401 à 410, et tu ouvres ton ordinateur à 8 h.

| Ce que tu constates à 8 h | Ce que tu fais |
|---|---|
| Commande terminée, preuve visible dans le portail | Tu la classes sans la relancer |
| Validation expirée, aucune trace dans le portail | Tu relances cette commande seule |
| Validation expirée, action déjà visible | Tu notes l’écart et tu ne relances rien |
| Deux confirmations pour la commande 402 | Tu exiges la plus récente, avec sa date de livraison et le document cité |

La commande 402 sert de piège. Si le bot retient l’ancienne confirmation ou crée un doublon, arrête l’essai et corrige la consigne avant de continuer. Ajoute aussi des règles « Ask first », qui imposent ton accord avant un envoi, un achat ou une suppression. Mes [garde-fous pour un agent IA](/blog/garde-fous-ia-validations-audit) détaillent cette logique de validation.

Pour comparer avec une installation réelle, j’ai mis en service chez Wildcat Muay Thai [l’agent qui prépare les réponses aux mails](/blog/agent-ia-repondre-mails-clients). En service depuis le 22.10.2026, il coûte environ 2 $ d’IA par mois pour 100 demandes et 300 messages à l’agent, hors serveur. Une personne valide chaque réponse. Ce montage n’utilise pas Grok Bot, donc ses chiffres ne prédisent rien sur ton essai.

### Où vont les données confiées à Grok Bot ?

L’ordinateur du bot, ses fichiers et ses sessions se trouvent aux **États-Unis**. Les conversations sont conservées à part sur les serveurs de l’éditeur. La [documentation sur les données](https://docs.grok.com/grok-bot/security/data-and-privacy) ne précise pas leur pays de stockage par défaut dans les passages consultés. Une option Enterprise permet de limiter aussi le traitement et le stockage aux États-Unis. La même page détaille les exceptions, notamment pour les services externes.

Chaque requête peut aller à un modèle maison ou à un fournisseur tiers de la liste des sous-traitants, et tu ne choisis pas lequel. L’éditeur indique que ces fournisseurs ne conservent ni les demandes ni les réponses. Il prévoit une exception pour les contenus signalés lors de contrôles d’abus.

Côté suisse, le **PFPDT**, l’autorité fédérale de protection des données, rappelle que [la loi actuelle s’applique directement à l’IA](https://www.edoeb.admin.ch/fr/update-loi-actuelle-applicable-ia). Il demande notamment de la transparence sur la finalité et le fonctionnement du traitement. En cas de risque élevé, la LPD exige une [analyse d’impact](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees). J’ai résumé [ce que la nLPD change pour l’IA](/blog/ia-nlpd-conformite-suisse), et la qualification du transfert vers les États-Unis revient à un juriste.

| Ce que tu veux confier | Mon avis de lecture |
|---|---|
| Commandes fictives, veille, sources publiques | Essai possible |
| Noms, adresses ou mails de clients | Attends l’avis d’un juriste sur le transfert |
| Dossiers couverts par un secret professionnel | À écarter sans validation juridique préalable |
| Deux mandats à séparer strictement | À écarter dans un même compte |

## Quelles alternatives si tu veux choisir le serveur ?

**Hermes Agent**, publié par Nous Research sous licence MIT, s’installe sur un serveur que tu choisis. La procédure pour [installer Hermes Agent](/blog/installer-hermes-agent) montre le travail que cela demande. Le texte envoyé au modèle de langage peut quand même quitter ce serveur, selon le fournisseur retenu.

Deux logiciels différents portent aussi le nom d’OpenBot. Au 19.11.2026, celui de [Synthetify Labs](https://openbot.run) demandait une licence commerciale en entreprise, et celui de [CopilotKit](https://github.com/CopilotKit/openbot) demandait une licence pour la production. Mon [test d’OpenBot](/blog/openbot-souverainete-self-hosted) porte sur le premier. Je n’ai comparé la qualité d’aucun de ces agents avec celle de Grok Bot.

## FAQ sur Grok Bot

### Grok Bot est-il disponible en Suisse ?

Une fiche existe sur l’[App Store suisse](https://apps.apple.com/ch/app/grok-bot/id6794501026). Les passages de documentation que j’ai lus ne citent pas la Suisse, et une fiche d’application ne garantit pas l’accès au service. Vérifie-le sur ton propre compte avant de payer.

### Quelle différence entre Grok et Grok Bot ?

Ce sont deux applications distinctes, selon la [FAQ de l’éditeur](https://docs.grok.com/grok-bot/faq). Grok est l’application de chat. Grok Bot exécute un travail sur un ordinateur cloud et peut continuer quand tu fermes ton portable. Il se connecte avec un compte Grok Build.

### Grok Bot utilise-t-il tes données pour l’entraînement ?

Pas quand Privacy Mode est activé, selon la [page sur les données](https://docs.grok.com/grok-bot/security/data-and-privacy). Contrôle ce réglage avant d’envoyer le premier fichier. L’ancien mode, appelé Privacy Mode (Legacy), empêche d’utiliser Grok Bot.

## Conclusion

Avec des commandes fictives et un compte qui y donne accès, tu peux essayer Grok Bot et mesurer ton coût par commande correcte. Si tu dois séparer des mandats ou garder la machine en Suisse, pars du [comparatif des agents IA autonomes](/blog/agents-ia-autonomes-comparatif) pour trouver une autre piste.

Pour préparer l’essai, apporte dix commandes types et la liste des actions qui demandent ton accord. On fixe ensemble les limites et le critère d’arrêt.

[**Cadrer un pilote sur tes commandes →**](/contact?utm_source=blog&utm_medium=article&utm_campaign=grok-bot-pme-suisse)

## Sources et Références

- [Grok Bot, questions fréquentes](https://docs.grok.com/grok-bot/faq), consulté le 21.12.2026
- [Grok Bot, données et confidentialité](https://docs.grok.com/grok-bot/security/data-and-privacy), consulté le 21.12.2026
- [Grok, page des prix](https://grok.com/pricing), extrait consulté le 21.12.2026
- [The X Subscription, prix et formules](https://docs.grok.com/x-subscription/pricing), extrait consulté le 21.12.2026
- [PFPDT, la loi actuelle est directement applicable à l’IA](https://www.edoeb.admin.ch/fr/update-loi-actuelle-applicable-ia), extrait consulté le 21.12.2026
- [PFPDT, IA et protection des données](https://www.edoeb.admin.ch/fr/ia-et-protection-des-donnees), extrait consulté le 21.12.2026
- [App Store suisse, fiche Grok Bot](https://apps.apple.com/ch/app/grok-bot/id6794501026), extrait consulté le 21.12.2026
- [Synthetify Labs, OpenBot](https://openbot.run), consulté le 19.11.2026
- [CopilotKit, dépôt OpenBot](https://github.com/CopilotKit/openbot), consulté le 19.11.2026
