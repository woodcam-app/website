---
title: "Usiner les deux faces"
weight: 38
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Une planche ou un panneau retourné bout pour bout sur deux goupilles entre ses étapes."
source: "docs/user/fr/two-sided.md"
---
Une pièce qui porte du travail sur ses deux grandes faces — une tablette avec des trous de
taquets dessus et une rainure dessous, une porte avec des cuvettes de charnières à
l’intérieur et une poignée creusée à l’extérieur — est usinée en deux étapes. La planche
est retournée entre les deux sur deux goupilles, pour que le travail de la seconde face
tombe exactement où le modèle le place, sans mesurer ni refaire le zéro.

## Quand la planche est retournée {#when}

Le panneau **G-code** retourne la planche de lui-même quand les deux faces portent du
travail : la face qui en a le moins est usinée d’abord, l’autre ensuite, et le contour
toujours dans la dernière étape, pour que la pièce reste tenue dans la planche pendant tout
le reste. La première face peut recevoir des trous, des poches, des rainures, des rainures
transversales et des feuillures ; jamais le contour.

Sous **Retournement** dans les réglages, **Retourner la planche** choisit :

| Choix | Signifie |
|---|---|
| **Quand les deux faces ont du travail** | par défaut |
| **Toujours** | deux étapes même quand une seule face a du travail, la première ne perçant que les goupilles |
| **Jamais** | une étape : le travail de l’autre face est listé sous *Hors des programmes*, pour après le détourage |

## Les goupilles {#pins}

Deux goupilles Ø8 mm tiennent la planche pour la seconde étape. La première étape perce
leurs trous avant tout le reste, à travers la chute et 10 mm dans la martyre :

- sur la ligne autour de laquelle la planche tourne, à mi-longueur (X) ;
- l’une au-delà du chant avant, l’autre au-delà du chant arrière, à 3 mm de la coupe du
  contour.

La planche doit donc être plus grande que la pièce. **Chute autour de la pièce (mm)**, 30 mm
au départ, dit de combien votre planche dépasse la pièce de chaque côté ; avec une fraise
de contour de 12 mm, les goupilles demandent 26 mm. Les lignes des deux étapes et les
en-têtes des deux programmes donnent le X et le Y des goupilles, les mêmes dans les deux.

## Retourner la planche {#turn}

![La planche vue de dessus : la pièce dans sa chute, son bout gauche foncé, l’axe autour duquel elle tourne en pointillé avec une goupille dans la chute à chaque bout, et une flèche qui fait passer le bout gauche à droite](docs/img/two-sided-flip.svg)

Entre les étapes, à la machine :

1. Lancez l’étape 1. Elle perce d’abord les deux trous de goupille, puis usine le travail
   de la première face. Ne bougez plus l’origine.
2. Soulevez la planche et retournez-la *bout pour bout*, autour de Y : le bout gauche
   passe à droite, le chant avant reste vers vous. Le panneau G-code montre la même image
   sur l’étape qui suit le retournement.
3. Placez une goupille Ø8 dans chaque trou de goupille de la martyre. Coupez-les au plus à
   l’épaisseur de la planche plus 10 mm, pour qu’elles restent sous le dessus.
4. Enfoncez la planche sur les deux goupilles et serrez-la.
5. Lancez l’étape 2, avec la même origine et le même Z0. Son travail et le contour
   tombent où le modèle les place.

Chaque étape est un programme : **Enregistrer le G-code…** écrit `nom_setup1.nc` et
`nom_setup2.nc`.

## Quand c’est refusé {#refused}

La planche n’est pas retournée, et le travail de la première face est listé sous *Hors des
programmes* avec la raison, quand :

- la chute est trop petite pour les goupilles : la raison donne les millimètres qu’elles
  demandent — prenez une planche plus grande et augmentez **Chute autour de la pièce** ;
- la bibliothèque d’outils n’a ni foret de 8 mm, ni fraise pour percer le trou en hélice,
  assez long pour la planche et la martyre : ajoutez-en un dans la
  [liste d’outils](cnc.md#tool-library).

## Panneaux imbriqués {#sheets}

L’[imbrication pour la CN](nesting.md) retourne de même tout un panneau quand une de ses pièces
porte du travail sur son autre face. L’étape 1 a le dessous du panneau en haut et usine
l’autre face de chaque pièce, après avoir percé deux goupilles sur la ligne médiane du
panneau, à au moins 200 mm l’une de l’autre, dans la chute, à l’écart de toute pièce. Le
panneau est retourné bout pour bout sur les goupilles, et l’étape 2 usine le reste et les
contours. Les programmes du panneau sont enregistrés en `nom_setup1.nc` et `nom_setup2.nc`
(`nom_sheet2_setup1.nc`… avec plusieurs panneaux). Quand la ligne médiane n’a pas la place
des goupilles — une pièce la traverse — ou que **Retourner la planche** est sur **Jamais**,
le travail de l’autre face est listé pour après le détourage.

## Pages liées {#related}

- [CN : outils et G-code](cnc.md) : les étapes, l’origine, les réglages et les
  programmes.
- [Simuler un programme](simulation.md) : les deux étapes passées sur le brut, la seconde
  par-dessous.
- [Imbrication pour la CN](nesting.md) : les pièces imbriquées sur des panneaux, un
  programme par panneau.
