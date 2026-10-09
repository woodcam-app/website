---
title: "Répétitions et symétrie"
weight: 6
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Un trou ou un usinage répété en ligne, autour d’un centre ou de l’autre côté."
source: "docs/user/fr/patterns.md"
---
Une rangée de patères, une couronne de trous pour un plateau tournant, une rainure sur les
deux faces d’une séparation : tracez le trou ou l’usinage une fois, puis répétez-le.
Chaque copie est refaite par sa propre opération : la fiche de débit liste chaque copie
comme un trou, une rainure ou une poche, mesurée depuis les repères comme l’original.

Ce qui se répète, c’est un **Trou**, un usinage nommé — **Rainure**, **Rainure
transversale**, **Feuillure**, **Poche**, **Rainure circulaire**, **Perçage en ligne** —
une **Extrusion**, un **Enlèvement**, une **Révolution**, un **Congé** ou un **Chanfrein**,
ou le corps entier. Sélectionnez-le d’abord dans l’arbre (ou faites un clic droit dessus) ;
les commandes sont dans **Forme › Répétition**, et aussi dans **Usinages › Répétition**.

## Dupliquer… : choisir comment {#duplicate}

**Dupliquer…** — dans le menu du clic droit sur une fonction de l’arbre, dans
**Forme › Répétition**, ou trouvé par Ctrl+K — demande comment répartir les copies,
puis ouvre ce formulaire avec la fonction cochée :

| Comment | Ouvre | Pour |
|---|---|---|
| **En ligne** | Répétition | des patères, des trous de taquets |
| **En grille (rangées et colonnes)** | Répétition avec **Grille** cochée | un panneau perforé |
| **Autour d’un axe (circulaire, polaire)** | Rép. circulaire | les trous de la ceinture d’une table ronde |
| **En symétrie par rapport à un plan** | Symétrie | les charnières de l’autre porte, l’autre moitié d’une pièce |
| **Le long d’un chemin (courbe ou arête)** | Rép. sur chemin | des trous le long d’une traverse cintrée |
| **Aux points d’une esquisse** | Rép. aux points | des cuvettes de charnières là où elles sont tracées |

Chaque formulaire copie la fonction sélectionnée et les autres cochées en tête. La copie
d’un trou est repercée, celle d’un bloc est extrudée à nouveau et réunie, celle d’un congé
arrondit la même arête du bloc copié : la fiche de débit et le G-code listent chaque copie
comme l’opération qu’elle est.

## Répétition linéaire : des copies en ligne {#linear}

1. Sélectionnez le trou ou l’usinage dans l’arbre. Pour en répéter plusieurs ensemble,
   cochez les autres en tête du formulaire : une case **Copier Hole2** pour chacun.
2. **Usinages › Répétition**.
3. **Direction** : selon un des axes de la pièce, ou le long d’une arête choisie dans la
   vue avant d’ouvrir le formulaire. **Sens inverse** fait partir la rangée de l’autre côté.
4. **Nombre, original compris** : `5` donne l’original et quatre copies.
5. **Répartir par** : **Pas d’une copie à la suivante**, ou **Longueur totale, de la
   première à la dernière** pour les étaler sur une longueur. Puis le **Pas** ou la
   **Longueur totale**.
6. Cliquez sur **Répéter**.

**Direction** propose aussi chaque ligne de chaque esquisse — la rangée la suit, quel que
soit son angle — et **D’un point d’esquisse vers un autre**, avec **Depuis** et **Vers**
pour choisir les deux points.

## Grille : rangées et colonnes {#grid}

Cochez **Grille : répéter la ligne dans une seconde direction** dans le formulaire de
Répétition (Dupliquer… **En grille** la coche pour vous). **Les rangées vont** selon un
autre axe ou une ligne d’esquisse, **Rangées, la première comprise** les compte et **Pas
entre les rangées** les écarte. La copie `i` le long de la ligne et `j` en travers porte le
numéro `i + j × nombre`, celui que **Copies à omettre** emploie. Une grille fait au plus
500 copies en tout.

![Un panneau perforé : un trou de 8 mm répété six fois sur trois](docs/img/fr/patterns-grid.svg)

## Répétition circulaire : des copies autour d’un centre {#circular}

**Usinages › Rép. circulaire** fait tourner les copies autour d’un axe : perpendiculaire à
une esquisse par un de ses points (**Tourner autour de** liste chaque point et centre de
cercle des esquisses), ou un des axes de la pièce par son origine. **Nombre, original
compris** et **Angle** — `360` les répartit régulièrement sur le tour, un angle plus petit
sur un arc. **Sens inverse** renverse le sens.

Elle peut aussi tourner autour de l’axe de l’alésage d’un trou, ou d’une arête droite,
choisis dans la vue avant d’ouvrir le formulaire : l’alésage d’un trou central est l’axe
naturel des trous qui l’entourent.

![Le socle d’un plateau tournant : huit trous autour de son centre](docs/img/fr/patterns-round.svg)

## Symétrie : le même usinage de l’autre côté {#mirror}

**Usinages › Symétrie** refait le trou ou l’usinage sélectionné en symétrique, **Par
rapport à** au milieu de la pièce (d’équerre à X, Y ou Z) ou à une face plane choisie avant
d’ouvrir le formulaire. Un trou percé par le dessus est percé par le dessous quand la
symétrie est de face à face, comme à l’établi.

**Par rapport à** propose aussi un plan d’équerre à X, Y ou Z au **Décalage depuis
l’origine** que vous tapez, et le plan passant par une ligne d’esquisse, d’équerre à son
esquisse.

Cochez **Copier aussi le corps entier** pour mettre en symétrie tout ce qui précède :
modélisez la moitié d’une pièce symétrique, puis faites-en la symétrie par rapport à son
bout. Les deux moitiés ne font qu’un solide, et chaque trou, rainure et usinage de la
moitié est listé à nouveau pour la moitié symétrique.

![Une demi-tablette et ses trois trous, mise en symétrie par rapport à son bout](docs/img/fr/patterns-half.svg)

## Le long d’un chemin {#along-a-path}

**Forme › Rép. sur chemin** répartit les copies le long des lignes et arcs d’une esquisse,
bout à bout dans l’ordre du tracé, ou le long d’une arête droite ou ronde choisie dans la
vue. Les copies partent du point de la fonction le plus proche du chemin et sont espacées
comme un mètre ruban le mesure. Cochez **Tourner chaque copie avec le chemin** pour une
mortaise qui doit rester d’équerre à une courbe ; laissez-la décochée pour des trous ronds.
Une copie qui tomberait au-delà de la fin du chemin échoue seule ; un cercle complet refait
le tour.

![Une traverse cintrée : cinq trous le long de l’arc](docs/img/fr/patterns-along.svg)

## Aux points d’une esquisse {#at-points}

**Forme › Rép. aux points** copie la fonction à chaque point d’une esquisse : tracez
l’emplacement des charnières, percez-en une, copiez-la aux autres. Les copies glissent du
point de la fonction — le centre d’un trou — vers chaque repère ; un repère sur l’original
ne reçoit pas de copie. Supprimez un repère, sa copie disparaît avec lui.

![Une porte d’armoire : un trou de charnière copié aux autres repères](docs/img/fr/patterns-points.svg)

## Omettre des copies {#skip}

**Copies à omettre** prend les numéros des copies à sauter — `2, 5` — ou cliquez une copie
dans la vue pendant que le formulaire est ouvert : elle est omise, et un second clic la
remet. La ligne sous le formulaire dit lesquelles sont omises. L’original est la copie 0 et
est toujours taillé. Une copie omise n’est pas un échec : elle n’est simplement pas
taillée, et la fiche de débit ne la liste pas.

## Exemple : une planche de portemanteau {#example}

1. Une planche de 600 × 300 × 18 sur le plan de dessus.
2. Une **Rainure** sur la face du dessus, guide contre le chant arrière (« facing +Y ») :
   **Depuis le guide** `12`, **Largeur** `6`, **Profondeur** `8`.
3. Une esquisse sur la face du dessus avec un **Point** en `x 100`, `y 150` ; un
   **Perçage** de `8` mm, **Débouchant**.
4. Sélectionnez le trou, **Répétition** : selon l’axe X de la pièce, **Nombre** `5`, **Pas**
   `100`. Cinq trous, à 100 mm l’un de l’autre.
5. Sélectionnez la rainure, **Symétrie**, **Par rapport à** au milieu de la pièce
   d’équerre à Y : la même rainure le long de l’avant.

![La planche de portemanteau : cinq trous de 8 mm à 100 mm d’entraxe, et une rainure le long de chaque grand chant](docs/img/fr/patterns-coat-rack.svg)

## Quand une copie ne tient pas {#copy-failed}

Une copie qui tombe hors de la pièce, ou qui ne peut pas être taillée là où elle arrive,
échoue seule. La répétition se construit quand même avec les autres copies, et sa ligne
dans l’arbre dit combien de copies ont échoué et pourquoi — pour ne pas débiter une
planche à laquelle il manque un trou sans le savoir. Changez le nombre ou le pas et
**Appliquer**.

## Pages liées {#related}

- [Usinages](operations.md) : les trous et usinages que répète une répétition.
- [Paramètres](parameters.md) : un nombre ou un pas qui suit une valeur nommée.
