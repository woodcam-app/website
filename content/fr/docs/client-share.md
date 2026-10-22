---
title: "Présentation client et réponse"
weight: 35
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Une page web hors ligne à envoyer au client — le projet en 3D, le devis, vos conditions — et son accord relu et gardé."
source: "docs/user/fr/client-share.md"
---
**Atelier › Présentation** crée une page web à envoyer à votre client par e-mail : le projet
en 3D, qu’il peut tourner, agrandir et éclater ; son encombrement ; ses matériaux et sa
finition ; votre devis et vos conditions ; et un court formulaire pour l’approuver ou dire
quoi modifier. **Atelier › Réponse client** relit sa réponse dans woodCAM.

Rien n’est mis en ligne. La page est un seul fichier `.html` qui contient tout — la vue 3D,
les photos des planches, votre logo — et elle fonctionne hors ligne, dans tout navigateur
récent, sur ordinateur, tablette ou téléphone. Elle n’envoie rien : le client vous envoie
par e-mail la réponse qu’elle rédige.

## Créer la présentation {#export}

1. Ouvrez le travail — l’assemblage, ou une pièce seule — et cliquez sur **Présentation**
   dans le groupe **Partager** de l’onglet **Atelier** (ou trouvez-la avec `Ctrl K`).
2. Choisissez la **Langue de la page** — celle de votre client, qui peut ne pas être la
   vôtre. Le devis est rédigé dans cette langue aussi.
3. Choisissez ce que le devis montre (**Devis**) :
   - **Toutes les lignes, comme le devis PDF** : les mêmes lignes, prix, marge, TVA et total
     que [Enregistrer le devis](costing.md).
   - **Totaux seulement** : le total HT, la TVA et le total TTC, sans prix par ligne, taux
     horaire ni marge.
   - **Sans devis** : le projet seul, pour avis avant chiffrage.
4. Choisissez le **Détail 3D**. *Standard* convient presque toujours ; *Léger* donne le plus
   petit fichier pour un grand travail, sans les arêtes ; *Complet* envoie exactement ce que
   la fenêtre affiche.
5. Indiquez pour qui et le **numéro de devis**, comme pour Enregistrer le devis.
6. Remplissez vos coordonnées une fois (**Vos coordonnées (gardées pour la prochaine fois)**) — raison sociale, adresse, l’e-mail où envoyer
   les réponses, vos conditions, la durée de validité d’un devis et votre logo. Elles sont
   gardées pour la présentation suivante.
7. Cliquez sur **Exporter…** et choisissez où enregistrer. La fenêtre indique la taille du
   fichier et sa *référence*, un code comme `WC1-3F9A2C71D0-2N9C-4598` qui désigne ce
   projet et ce total.

Le devis est chiffré exactement comme dans le [panneau Coût](costing.md), avec les heures
de main-d’œuvre que vous y avez saisies : la page ne peut pas afficher un autre total.

Ce que le client voit : chaque pièce dans son bois, les pièces peintes dans leur teinte,
une pièce placée sur une [photo de planche](board-photos.md) dans cette photo, et la
quincaillerie en métal. Pour un assemblage, un curseur l’éclate comme la vue éclatée de
la fenêtre.

## Ce que fait le client {#reply}

Le client ouvre le fichier, regarde, et en bas indique son nom, choisit *Approuver* ou
*Demander des modifications*, écrit ses commentaires et clique sur *Préparer ma
réponse*. La page rédige une courte réponse — la référence, sa décision, son nom, ses
commentaires et un code de contrôle — et propose *Envoyer par e-mail*, qui ouvre sa
messagerie avec votre adresse, et *Copier le texte* pour un webmail.

## Relire la réponse {#import}

1. Ouvrez le même document et cliquez sur **Réponse client** dans le groupe **Partager**.
2. Collez l’e-mail du client — le message entier convient, cité avec `>` ou non.
3. Cliquez sur **Vérifier**. woodCAM lit la réponse et dit si l’on peut s’y fier :
   - *Elle correspond* : le code de contrôle s’accorde avec ce qu’elle dit, et elle porte
     sur ce projet à ce total.
   - *Modifiée* : un mot ou la décision a été changé après l’envoi, ou la référence a été
     mal recopiée.
   - *Autre projet* ou *autre total* : le projet ou le devis a changé depuis l’export.
     Exportez une nouvelle présentation et renvoyez-la.
4. Cliquez sur **Enregistrer** pour garder une réponse qui correspond. Elle est écrite tout
   de suite dans le fichier du document — vos modifications non enregistrées ne le sont pas
   avec elle — et listée sous **Réponses gardées dans ce fichier**, la plus récente en
   premier. Le document doit avoir été enregistré une fois.

Les commentaires du client sont affichés dans tous les cas : une réponse sur un projet
plus ancien est lue quand même, elle n’est simplement pas enregistrée comme accord sur
celui-ci.

Le code de contrôle détecte les erreurs et les retouches ; ce n’est pas une signature.
Qui a envoyé la réponse, c’est l’e-mail qui le dit.

## Taille et confidentialité {#privacy}

Un meuble pèse quelques centaines de kilo-octets ; une cuisine entière en détail *Léger*,
quelques mégaoctets. Une photo de planche de plus de 3 Mo est laissée de côté et ses
pièces dessinées en bois. La page ne contient aucun chemin de fichier de votre ordinateur,
aucun prix de stock, aucun taux au-delà de ce qu’imprime le devis choisi.
