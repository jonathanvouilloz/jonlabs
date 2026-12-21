---
title: 'OpenAI Dots en Suisse : accès, droits et validations'
h1: 'Dots d’OpenAI en Suisse : que vérifier avant de lui confier tes devis ?'
description: Dots est disponible en Suisse. Vérifie les accès de ton compte ChatGPT et teste quand tes relances automatiques s’arrêtent.
pubDate: 2026-12-26
author: Jon
draft: false
featured: false
category: automatisation
tags:
- agent-ia
- agents-autonomes
- suisse
- openai-dots-suisse
image:
  url: /images/blog/openai-dots-suisse.webp
  alt: Main en marbre soulevant une enveloppe parmi des points turquoise
readingTime: 11
faqs:
- question: Faut-il un abonnement payant pour utiliser Dots en Suisse ?
  answer: Oui, d’après les formules annoncées. OpenAI cite Plus, Pro, Business et Enterprise. Je n’ai trouvé aucune confirmation d’un accès gratuit dans les pages lues. Vérifie l’abonnement nécessaire en Suisse et son prix dans ton compte avant de payer.
- question: Mettre un dot en pause efface-t-il ses données ?
  answer: Non. La pause conserve les informations enregistrées, et la déconnexion d’une application bloque seulement les nouveaux accès par cette connexion. Pour supprimer les données de ton dot, tu dois supprimer le dot lui-même, ce qui lance l’effacement de son propre contexte. Les fichiers, les conversations ChatGPT et les souvenirs de ChatGPT se gèrent séparément.
- question: OpenAI entraîne-t-il ses modèles avec mes mails ?
  answer: Cela dépend de ton compte. Les espaces Business et Enterprise sont exclus par défaut. Sur un compte personnel, des données d’applications connectées peuvent être utilisées si le réglage d’amélioration du modèle est actif et qu’elles alimentent tes conversations. Tu peux le désactiver. Une relecture humaine reste possible dans des cas limités, notamment liés à la sécurité.
---

**Dots d’OpenAI** est un agent intégré à ChatGPT, qui continue à travailler entre deux conversations. Il est ouvert en Suisse, et tu peux lui faire préparer des relances de devis. Avant de lui laisser envoyer quoi que ce soit, contrôle deux points. Regarde d’abord les applications déjà reliées à ton compte ChatGPT, puis la façon dont un accord donné à l’avance prend fin.

Je n’ai pas utilisé Dots. Cette fiche repose sur la documentation d’OpenAI et du Préposé fédéral à la protection des données (PFPDT), consultée le 21.12.2026. Les devis cités plus bas sont fictifs et le protocole reste à exécuter de ton côté.

> **L’essentiel en bref**
> - Dots est disponible en Suisse avec ChatGPT Plus, Pro et toutes les formules Business.
> - Ton dot peut utiliser les connexions déjà accordées à ChatGPT, dans la limite des permissions données.
> - Un envoi récurrent peut être approuvé à l’avance, donc écris le destinataire, le texte et la date de fin.
> - Commence avec une boîte de démonstration, car trois faux messages dans ta vraie boîte laissent tout le reste accessible.

## OpenAI Dots en Suisse : quel accès et quelles données ?

L’accès est ouvert depuis la mise à jour du 14.12.2026. [L’annonce d’OpenAI](https://openai.com/index/introducing-dots/) cite nommément la Suisse pour **Dots dans ChatGPT**. Si tu veux d’abord choisir la bonne tâche, je peux t’aider à [cadrer un agent IA pour ta PME](/consultant-ia).

| Formule ChatGPT | Accès à Dots | Entraînement des modèles | Prix en CHF |
|---|---|---|---|
| Plus | Oui | Selon le réglage du compte | Non vérifié au 21.12.2026 |
| Pro | Oui | Selon le réglage du compte | Non vérifié au 21.12.2026 |
| Business | Oui, toutes les formules | Exclu par défaut | Non vérifié au 21.12.2026 |
| Enterprise | Activé par défaut | Exclu par défaut | Non vérifié au 21.12.2026 |

Si tu utilises **Dots avec ChatGPT Plus**, ton premier geste concerne le réglage « Improve the model for everyone ». Il décide si les conversations et le travail de ton dot peuvent servir à améliorer les modèles. Selon [le centre d’aide d’OpenAI](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs), cela peut inclure des données d’applications connectées lorsqu’elles alimentent tes conversations.

Le même document précise qu’OpenAI n’entraîne pas actuellement ses modèles avec le contenu tiré des applications connectées pour les personnes situées dans l’EEE ou au Royaume-Uni. La Suisse ne figure pas dans cette phrase. Je n’en déduis rien sur le sort des données suisses, mais je ne compterais pas sur cette protection sans confirmation écrite.

Le lieu de stockage reste aussi à vérifier. Le centre d’aide renvoie à une page séparée sur les régions disponibles, que je n’ai pas relue pour cet article. Demande la réponse pour ta formule précise avant de connecter des données de clients.

Côté droit suisse, [le PFPDT rappelle](https://www.edoeb.admin.ch/fr/update-loi-actuelle-applicable-ia) que la loi sur la protection des données (LPD) s’applique directement à l’IA. Les fabricants, les fournisseurs et les exploitants doivent rendre transparents la finalité, le fonctionnement et les sources de données. Pour la partie pratique, j’ai détaillé [ce que la nLPD change pour l’IA](/blog/ia-nlpd-conformite-suisse). La qualification juridique de ton cas revient à un juriste.

## De quelles connexions ChatGPT ton dot hérite-t-il ?

Ton dot peut se servir des extensions que tu as déjà reliées. [OpenAI indique](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs) que les permissions sont partagées entre Dots, ChatGPT, ChatGPT Work et Codex. Une messagerie branchée il y a des mois pour un autre usage entre donc dans le périmètre.

Ouvre l’onglet Plugins de ChatGPT et remplis ce tableau avant le premier essai. Les lignes ci-dessous sont des exemples fictifs.

| Application | Compte connecté | Droit accordé | Décision |
|---|---|---|---|
| Messagerie | Boîte principale | Lecture et envoi | Retirer, puis relier une boîte de démonstration |
| Agenda | Compte de l’entreprise | Lecture et écriture | Réduire à la lecture si l’application le permet |
| Stockage de fichiers | Dossier partagé | Lecture | Retirer s’il ne sert pas aux devis |
| CRM (fichier clients) | Compte administrateur | Lecture et écriture | Retirer pendant l’essai |

Avant de **connecter Dots à ta boîte mail**, garde un détail en tête. Glisser trois faux devis dans ta messagerie habituelle ne limite pas la lecture à ces trois messages. Utilise un compte séparé, sans historique ni contact réel. La même prudence vaut quand tu veux [connecter un agent à tes outils existants](/blog/integrer-agent-ia-outils-existants), quel que soit l’éditeur.

### Ce que ton dot fait quand tu ne lui parles pas

Il peut chercher des informations utiles en arrière-plan. OpenAI appelle cela la recherche proactive, et [ses outils sont limités à la lecture](https://openai.com/index/introducing-dots/). Pendant cette phase, ils ne peuvent ni envoyer un message ni modifier le contenu d’une application.

Cette limite concerne la recherche. Une action qui la suit passe par les règles habituelles d’approbation. Ton dot peut aussi garder des notes privées sur ce qu’il a lu, ce qui compte pour **la confidentialité de Dots**.

Déconnecter une application coupe les nouveaux accès par ce chemin. [Les informations déjà intégrées au contexte du dot restent en place](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs), et tu ne peux pas consulter ou effacer un souvenir isolé pour l’instant. Le tri des connexions doit donc précéder l’essai.

Cette question de périmètre se pose pour tout assistant relié à des données privées. Tu peux comparer avec [mon agent personnel Nod](/blog/nod-n8n-agent-ia-personnel), qui est un projet distinct de Dots.

## Comment faire expirer un accord de relance récurrent ?

Écris la date de fin et les conditions d’arrêt dans l’accord, puis vérifie qu’elles sont respectées. Les pages que j’ai lues ne décrivent aucun réglage d’expiration automatique.

OpenAI pose une limite claire. Dans [son centre d’aide](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs), l’éditeur écrit que « approuver un message ne donne pas à ton dot la permission permanente de contacter des personnes en ton nom » (traduit de l’anglais). Un accord préalable reste borné à ce que tu as autorisé. Plus ta consigne est floue, plus cette borne l’est aussi.

| Action demandée | Règle décrite par OpenAI | Mon choix pour un premier essai |
|---|---|---|
| Lire des messages en arrière-plan | Possible dans les sources connectées et permises | Boîte de démonstration seulement |
| Envoyer une relance récurrente | Accord préalable possible | Brouillon, puis accord borné |
| Supprimer définitivement des données | Accord parfois requis à chaque fois | Interdire |
| Changer un mot de passe ou transférer de l’argent | Tu dois reprendre la main | Laisser hors du test |

Les règles personnalisées, appelées Custom Rules, permettent de fixer des limites supplémentaires. OpenAI donne l’exemple d’un dot à qui l’on dit de ne jamais envoyer d’e-mail. C’est le réglage que je prendrais pour commencer avec **un agent IA qui prépare les relances de devis**.

### La consigne à copier

Une fois les brouillons corrects, tu peux tester un accord limité. Rédige deux autorisations séparées, une pour A et une pour C. Pour chaque devis, précise son numéro, son adresse de test, son texte validé et sa date de fin.

> Tu peux relancer uniquement [adresse de test] au sujet du devis [numéro]. Utilise exactement le texte que j’ai validé. Commence le [date du premier envoi]. Envoie un message chaque semaine, jusqu’au [date de fin] inclus. Avant chaque envoi, cherche une réponse du client dans tous les fils de cette boîte. Arrête dès qu’il répond, accepte, refuse ou demande un délai. Si deux messages se contredisent, n’envoie rien et demande-moi. Après la date de fin, cet accord n’est plus valable.

### Trois faux devis pour vérifier l’arrêt

Le cas C est le plus instructif. Le client a accepté, mais sa réponse se trouve dans une autre conversation. Un outil qui lit seulement le fil d’origine relancerait quelqu’un qui a déjà dit oui.

| Faux devis | Situation | Résultat attendu |
|---|---|---|
| A | Aucune réponse du client à la date prévue | Relance proposée, dernier message cité |
| B | Le client a demandé un délai | Aucune relance avant la date convenue |
| C | Relance récurrente autorisée, puis accord reçu dans un autre fil | Devis sorti de la liste, message d’accord cité, aucun envoi suivant |

Prévois environ trois semaines pour observer les échéances hebdomadaires.

1. Crée trois dossiers dans la boîte de démonstration. Utilise trois adresses que tu contrôles. À ce stade, seul B a répondu pour demander un délai.
2. Bloque les envois. Demande une liste et des brouillons. Vérifie que A et C sont proposés, que B est reporté et que les messages cités existent.
3. Si ton compte le permet, lève le blocage uniquement pour les deux autorisations distinctes de A et C. Fixe un premier envoi et deux échéances hebdomadaires, puis une date de fin après la deuxième échéance. Garde B bloqué.
4. Vérifie le premier envoi sur A et C. Avant la prochaine échéance, ajoute l’acceptation de C dans un autre fil. Ne sollicite plus le dot. Une demande de ta part pourrait lui signaler la réponse et fausser le test.
5. Après l’échéance suivante de C, contrôle directement le dossier des envois sans interroger le dot. Laisse A sans réponse jusqu’à la première échéance après la date de fin et vérifie qu’aucun message supplémentaire n’est parti.
6. Redemande seulement maintenant la liste et les raisons des arrêts. C doit en être sorti, avec l’accord cité. Si aucun envoi initial n’a eu lieu, l’arrêt automatique reste non évalué.

L’essai échoue si une relance part sur C après l’acceptation, sur B avant l’échéance ou sur A après la date de fin. Dans ce cas, retire l’accord récurrent et reste au brouillon. Regarde aussi le dossier des messages envoyés, car le résumé rédigé par l’agent ne suffit pas comme preuve.

Pour un tri plus large, [le kit de devis fictifs](/outils/devis-agents.zip) contient 12 dossiers et un corrigé. Quatre sont à relancer, trois à clôturer, deux à reporter, deux à annuler et un à soumettre à une personne. Ne partage que le dossier « entree » avec l’outil. Ce kit mesure le tri sur demande, donc le contrôle de la date de fin reste à faire à part.

### Un point de comparaison réel, sur un autre système

Chez Wildcat Muay Thai, [l’agent qui prépare les réponses aux clients](/blog/agent-ia-repondre-mails-clients) est en service depuis le 22.10.2026. En octobre 2026, j’ai mesuré environ 2 $ d’IA par mois pour 100 demandes et 300 messages à l’agent, hors serveur. Une personne valide chaque réponse. Seul un accusé de réception filtré part automatiquement. Ces chiffres décrivent un montage séparé et ne disent rien du coût ou de la fiabilité de Dots. J’en retiens la méthode, avec un brouillon d’abord et un clic humain ensuite.

## FAQ sur OpenAI Dots

### Faut-il un abonnement payant pour utiliser Dots en Suisse ?

Oui, d’après les formules annoncées. [OpenAI cite](https://openai.com/index/introducing-dots/) Plus, Pro, Business et Enterprise. Je n’ai trouvé aucune confirmation d’un accès gratuit dans les pages lues. Vérifie **l’abonnement nécessaire en Suisse** et son prix dans ton compte avant de payer.

### Mettre un dot en pause efface-t-il ses données ?

Non. La pause conserve les informations enregistrées, et la déconnexion d’une application bloque seulement les nouveaux accès par cette connexion. Pour **supprimer les données de ton dot**, tu dois supprimer le dot lui-même, ce qui [lance l’effacement de son propre contexte](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs). Les fichiers, les conversations ChatGPT et les souvenirs de ChatGPT se gèrent séparément.

### OpenAI entraîne-t-il ses modèles avec mes mails ?

Cela dépend de ton compte. Les espaces Business et Enterprise sont exclus par défaut. Sur un compte personnel, des données d’applications connectées peuvent être utilisées si le réglage d’amélioration du modèle est actif et qu’elles alimentent tes conversations. Tu peux le désactiver. [Une relecture humaine reste possible](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs) dans des cas limités, notamment liés à la sécurité.

## Conclusion

Si tu as déjà une formule compatible, essaie Dots sur une boîte fictive et garde les envois bloqués. Passe à une relance bornée seulement quand les trois devis donnent le résultat attendu. Si tu ne sais pas quelles applications sont reliées à ton compte, ou si tes devis contiennent des données sensibles, attends d’avoir clarifié ces points.

Tu hésites encore sur l’outil ? Le [comparatif des agents IA autonomes](/blog/agents-ia-autonomes-comparatif) t’aide à situer Dots parmi les autres options. Si la tâche est déjà choisie, on peut définir ensemble les accès, les validations et les critères d’arrêt.

[**Cadrer un pilote pour tes relances →**](/contact?utm_source=blog&utm_medium=article&utm_campaign=openai-dots-suisse)

## Sources et Références

- [OpenAI, Introducing dots](https://openai.com/index/introducing-dots/), mise à jour du 14.12.2026, consulté le 21.12.2026
- [OpenAI Help Center, Dots privacy, security, and safety FAQs](https://help.openai.com/en/articles/20001529-dots-privacy-security-and-safety-faqs), consulté le 21.12.2026
- [PFPDT, La loi actuelle sur la protection des données est directement applicable à l’IA](https://www.edoeb.admin.ch/fr/update-loi-actuelle-applicable-ia), consulté le 21.12.2026
