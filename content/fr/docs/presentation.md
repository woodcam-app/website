---
title: "Présenter son travail"
weight: 40
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "La couleur du fond, la mise en situation dans une pièce et un rendu photoréaliste à enregistrer en PNG."
source: "docs/user/fr/presentation.md"
---
L’onglet **Vue** sert à regarder une pièce ou un assemblage, pas à le modifier : la
couleur derrière lui, une pièce meublée où le poser, et un rendu photoréaliste de lui dans
cette pièce. Rien de cela ne modifie le modèle — la fiche de débit, les plans et le G-code
ne changent pas — mais ce que vous choisissez est enregistré avec le document, et `Ctrl Z`
reprend un fond, une pièce ou un déplacement dans la pièce comme tout autre changement.

## Le fond {#backdrop}

**Vue › Couleur du fond** ouvre le sélecteur de couleur de votre ordinateur et met la
couleur choisie derrière le modèle. La vue suit le sélecteur tant qu’il est ouvert ; le
document prend la couleur une fois qu’elle est choisie. **Fond par défaut** remet le gris
foncé.

![La planche d’exemple sur un fond clair](docs/img/fr/presentation-backdrop.png)

- Chaque pièce et chaque assemblage garde son fond, enregistré avec lui : un fichier
  s’ouvre sur le fond où il a été laissé. Un fichier d’avant ce choix s’ouvre sur le gris.
- Choisir une couleur marque le document comme modifié, comme tout changement à
  enregistrer, et c’est une étape de l’historique : `Ctrl Z` remet la couleur d’avant,
  `Ctrl Maj Z` la nouvelle. Le temps passé dans le sélecteur n’y change rien : c’est une
  seule étape.
- Sur un fond clair, l’esquisse et le mètre prennent des couleurs plus soutenues pour
  rester visibles.
- Le fond ne change pas ce que fait **Fichier › Enregistrer l’image** : l’image reste
  blanche ou transparente, selon ce que vous y choisissez.

## La mise en situation {#room}

**Vue › Mise en situation** place la pièce ou l’assemblage dans une pièce meublée,
éclairée, posé au sol avec son ombre, pour le voir chez soi. La barre en haut de la vue
choisit la pièce :

- **Salon** : un parquet.
- **Cuisine** : un carrelage.
- **Atelier** : une dalle de béton.

![La mise en situation de la planche d’exemple : la barre de la pièce en haut de la vue](docs/img/fr/presentation-room.png)

### Placer le meuble dans la pièce {#room-place}

- Glissez le modèle pour le déplacer sur le sol. Il reste au sol et dans la pièce, et près
  d’un mur il vient s’y plaquer : un caisson s’adosse au mur sans laisser de jour
  derrière lui.
- `Maj` + glisser le tourne autour de la verticale, par pas de 15°.
- Glissez sur le sol ou un mur vide, ou tournez la molette, pour regarder autour de la
  pièce comme autour d’une pièce de bois.

### Ce qui est enregistré {#room-saved}

La pièce choisie et l’emplacement du meuble sont enregistrés avec le document. Chacun est
une étape de l’historique : `Ctrl Z` reprend la dernière pièce choisie ou le dernier
déplacement — tout le glissement, pas un morceau — et la vue suit, dans la pièce ou hors
d’elle. Un document
s’ouvre tout de même toujours dans la vue de CAO : la pièce est seulement présélectionnée,
et la prochaine **Mise en situation** retrouve la même pièce, le meuble là où vous l’avez
laissé.

### Quitter la pièce {#room-leave}

La pièce sert à regarder : tant qu’elle est affichée, les autres commandes, l’arbre et les
propriétés attendent, et rien n’est sélectionné. Une commande qui ne peut pas s’y faire
dit « Quittez d’abord la mise en situation (Échap) ». **Quitter la pièce**, `Échap` ou
**Mise en situation** à nouveau rend la vue de CAO telle qu’elle était. La mise en
situation ne démarre pas pendant qu’une esquisse est ouverte.

## Faire un rendu {#render}

**Rendu**, dans la barre de la pièce ou dans l’onglet **Vue**, calcule par lancer de
rayons un rendu photoréaliste de la vue de la pièce : la lumière renvoyée par les murs et
le sol, les ombres douces, le fil du bois. Il ne se fait que dans la pièce ; en dehors, le
bouton dit d’ouvrir d’abord la **Mise en situation**.

1. Placez la vue comme vous la voulez, puis cliquez sur **Rendu**. Le panneau affiche
   « Préparation du rendu… » en comptant les secondes pendant la construction du moteur
   de rendu, une seconde ou deux avec une carte graphique. Sur un ordinateur qui dessine
   sans carte graphique, elle peut prendre jusqu’à une minute environ et la fenêtre ne
   répond plus pendant ce temps : le panneau le dit avant, et un **Arrêter** cliqué alors
   agit dès que la fenêtre répond à nouveau.
2. L’image apparaît alors sur la vue et devient plus nette à chaque échantillon, que le
   panneau compte. Elle commence granuleuse ; c’est normal.
3. Cliquez sur **Arrêter** quand elle vous paraît assez nette. Elle s’arrête d’elle-même à
   1024 échantillons.
4. **Enregistrer en PNG** demande où et enregistre l’image. **Taille** choisit ses
   dimensions : comme à l’écran, ou l’une des tailles que propose **Fichier › Enregistrer
   l’image**, jusqu’à la 4K. Changer de taille relance le rendu à cette taille.

**Fermer** ou `Échap` remet la vue en direct. Bouger la caméra — un glisser ou la molette —
annule le rendu, puisque l’image ne montrerait plus ce qui est à l’écran ; quitter la
pièce ou en choisir une autre aussi.

Un rendu demande beaucoup à la carte graphique. Si elle l’abandonne (son pilote redémarre,
ou sa mémoire ne suffit pas pour une grande taille), le panneau le dit et la vue en direct
est affichée à la place ; rien d’autre n’est perdu. Réessayez, ou en plus petit.

## Vue en coupe {#section}

**Vue › Coupe** coupe la vue par un plan, pour voir à l’intérieur d’une pièce ou d’un
assemblage : la profondeur d’une rainure transversale, un fond logé dans sa rainure, une
tablette sur ses taquets. Le bandeau en haut de la vue règle le plan :

- Les boutons `X`, `Y` et `Z` le mettent perpendiculaire à cet axe, au milieu du modèle.
  Perpendiculaire à X, on garde ce qui est en deçà du plan et on regarde de droite ;
  perpendiculaire à Y, ce qui est derrière, vu de face ; perpendiculaire à Z, ce qui est
  dessous, vu de dessus — comme une coupe le long de cet axe se voit sur un plan, si bien
  qu’un caisson coupé perpendiculairement à Z à mi-hauteur se regarde par le dessus.
- **Face** le met sur la face choisie dans la vue, en entrant dans la matière. Choisissez
  d’abord la face.
- Faites glisser le curseur pour déplacer le plan dans le modèle ; le bandeau dit où il
  est. **Retourner** garde l’autre côté.

Là où le plan coupe un solide, la coupe est remplie d’une teinte plus foncée du bois de la
pièce, si bien qu’une planche se lit pleine et une rainure comme une rainure. C’est une
façon de regarder, comme le curseur d’éclaté : rien n’est enregistré, rien n’est modifié.
**Fermer la coupe** ou `Échap` remontre tout le modèle. Pour une coupe à imprimer, avec ses
hachures, voir les [vues en coupe](shop.md#sections) des plans.
