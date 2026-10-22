---
title: "Simuler un programme"
weight: 27
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Les programmes passés sur le brut avant d’usiner — lecture et défilement, la durée de chaque étape, chaque entaille ou bois laissé."
source: "docs/user/fr/simulation.md"
---
**Atelier › Simuler** passe les programmes CNC de la pièce sur le brut avant qu’aucune
planche ne soit bridée : vous regardez le brut s’usiner mouvement par mouvement, vous voyez
combien de temps chaque étape prend sur votre machine, et vous obtenez la liste de chaque
endroit où les fraises ont enlevé du bois que la pièce garde, ou laissé du bois qu’elle
n’a pas. Rien n’est envoyé à la machine.

## Ouvrir la simulation {#open}

Cliquez sur **Simuler** dans l’onglet **Atelier**, à côté de **G-code**, ou trouvez-la avec
`Ctrl K`. Le panneau s’ouvre sur la droite de la vue, et la pièce est remplacée par son
brut — la planche à sa taille finie, d’où partent les programmes — avec la fraise
au-dessus.

Le passage est préparé exactement comme le panneau G-code l’écrirait : le même
post-processeur, les mêmes hauteurs, attaches et temporisation de broche, tels que vous
les avez réglés en dernier (voir [CNC : outils et G-code](cnc.md#settings)). Changez un
réglage dans le panneau G-code, puis rouvrez la simulation pour en voir l’effet. Une
modification de la pièce relance la simulation depuis le début.

## Lire et faire défiler {#play}

- **Lecture** déroule le programme ; **Pause** l’arrête où il en est. Arrivé au bout,
  **Lecture** reprend du début.
- Le *curseur* couvre tout le passage : faites-le glisser à n’importe quel moment, en
  avant ou en arrière, et le brut montre ce qu’il en reste à ce moment-là.
- La liste de *vitesse* déroule le passage plus vite que la machine : ×20 par défaut,
  puisqu’un vrai programme dure des minutes.
- L’horloge sous le curseur indique « 4:12 sur 18:40 — étape 2 » : le moment montré, la
  durée de tout le passage, et l’étape en cours.

Quand le panneau a le focus, `Espace` lance et arrête la lecture, `Début` et `Fin` vont au
début et à la fin, et `←` `→` avancent ou reculent d’un centième du passage. `Échap`
ferme le panneau et rend la pièce.

Le brut est usiné des deux côtés : quand la planche est retournée pour une deuxième
étape, les usinages par-dessous apparaissent sous le brut. Un trou débouchant se voit
comme un trou.

## Combien de temps {#time}

La ligne de chaque étape donne sa durée et son nombre de changements d’outil — le
premier outil d’une étape compte, puisque la planche vient d’être bridée. La durée est
celle de votre machine, telle que **Fichier › Préférences…** la décrit sous
**Défonceuse CN** :

- **Vitesse rapide** — la vitesse de la machine hors usinage ; aucune avance ne va plus
  vite.
- **Accélération** — la vitesse à laquelle elle accélère et ralentit. Les mouvements
  courts et les angles vifs n’atteignent jamais leur avance, si bien qu’une poche pleine
  d’allers-retours prend plus longtemps que sa longueur à son avance.
- **Changement d’outil** — le temps qu’il vous faut pour changer de fraise et régler sa
  longueur, ou celui de votre changeur. La temporisation de la broche après chaque
  démarrage s’y ajoute.

Retourner la planche entre deux étapes est votre temps, pas celui du programme, et n’est
pas compté. Les mêmes durées s’affichent dans le panneau G-code.

## Problèmes trouvés {#problems}

Sous les étapes, le panneau liste ce que la vérification a trouvé en comparant le brut
simulé au modèle, colonne par colonne, tous les quarts de millimètre :

- *Entaille* — du bois enlevé que la pièce garde. Elle indique la profondeur, la
  taille, la fonction dont le parcours l’a faite, et où elle se trouve en X et Y dans cette
  étape, depuis l’origine du G-code. Une entaille veut dire que le programme est faux :
  ne le lancez pas, et signalez-le.
- *Bois laissé* — du bois que la pièce n’a pas. La plupart est attendu : les coins
  d’une poche carrée qu’une fraise ronde ne peut pas atteindre, un arrondi ou un chanfrein
  laissé au rabot ou à la table de défonceuse, une fonction que le panneau G-code liste
  comme non usinée. Chacun est nommé avec sa taille et sa place, pour savoir quoi finir à
  la main.

Les entailles viennent d’abord, la plus profonde en premier. Cliquez sur un problème pour
le cadrer dans la vue : la vue se tourne vers lui et l’entoure d’une boîte rouge. Quand
rien n’est trouvé, le panneau dit que les programmes usinent la pièce comme elle est
modélisée.

Un écart plus étroit qu’une colonne de la vérification, ou moins profond qu’un dixième de
millimètre, n’est pas signalé ; ni le bois qu’un chant plaqué remplacera, puisque le
contour est usiné plus court de l’épaisseur du chant exprès (voir [Placage de
chant](edge-banding.md)).

## Ce que la simulation ne montre pas {#limits}

La simulation, c’est la géométrie des programmes. Elle ne connaît ni vos brides, ni la
planéité de votre martyr, ni une fraise qui fléchit, ni une attache qui casse ; elle
n’usine pas une pièce qui a bougé. Vérifiez les brides par rapport aux hauteurs de
sécurité et de dégagement, et la première passe à l’œil, comme le dit [Avant
d’usiner](cnc.md#safety).

## Pages liées {#related}

- [CNC : outils et G-code](cnc.md) : les réglages avec lesquels le passage est préparé, et
  l’aperçu des parcours.
- [Le guide de perçage](drilling-guide.md) : les mêmes trous et usinages, pour la perceuse
  à colonne et la défonceuse à main.
