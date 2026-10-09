---
title: "Imbrication pour la CN"
weight: 22
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Les pièces en panneau de tout un assemblage imbriquées sur des panneaux, un programme par panneau, les trous d’abord et les contours en dernier."
source: "docs/user/fr/nesting.md"
---
**Atelier › Imbrication CN** place chaque pièce en panneau d’un assemblage sur des panneaux
entiers, comme une défonceuse CN usine un travail : les trous, rainures et contours des
pièces tous usinés dans le panneau, un programme par panneau. Servez-vous-en quand c’est la
défonceuse, et non la scie, qui débite les panneaux. Pour une scie à panneaux, prenez
plutôt le [plan de débit](shop.md) : ses coupes vont d’un bord à l’autre.

## Ouvrir l’imbrication {#open}

Ouvrez l’assemblage, puis cliquez sur **Imbrication CN** dans l’onglet **Atelier**, à côté
de **G-code**, ou trouvez-la avec `Ctrl K`. Elle porte sur tout l’assemblage : rien n’est à
choisir. Chaque pièce en panneau — contreplaqué, MDF, aggloméré, mélaminé, OSB, stratifié —
est imbriquée, un exemplaire par occurrence. Une pièce en bois massif est listée sous
*Non imbriqué* : elle se débite à la scie.

![Le panneau Imbrication CN sur un caisson bas généré : chaque panneau avec ses pièces par lettre](docs/img/fr/nesting-sheets.png)

Le panneau montre une image par panneau, tel qu’il est posé sur la machine : son coin avant
gauche, où se font les zéros X et Y, en bas à gauche, marqué *X0 Y0*. Chaque pièce porte
sa *lettre*, celle que lui donne la [notice de montage](assembly-guide.md), et son nom ;
une pièce tournée d’un quart pour se placer est marquée ⟲. Le titre de chaque panneau donne
son matériau, sa taille, la durée sur votre machine avec ses changements d’outil, et sa part
de chute.

## Le panneau et le fil {#sheet}

Tapez la **Longueur** et la **Largeur** du panneau en millimètres : 2440 × 1220 par défaut.
Chaque matériau et chaque épaisseur des pièces reçoit des panneaux de cette taille, autant
qu’il en faut.

Une pièce se pose son fil dans le sens de celui du panneau — le placage de parement du
contreplaqué court dans la longueur — et n’est tournée que si son propre fil la traverse.
Le MDF et les autres panneaux de fibres n’ont pas de fil : leurs pièces tournent librement
pour se placer. Cochez **Ignorer le fil** pour un travail peint, où le veinage ne se voit
pas : chaque pièce peut alors tourner.

Les pièces sont écartées du diamètre de la fraise plus 2 mm, et jamais de moins de 10 mm,
pour qu’une âme de bois reste entre deux coupes ; 10 mm sont laissés tout autour de chaque
panneau, dont les chants d’usine sont rarement nets. Le résumé au-dessus des panneaux donne
l’écart et la fraise.

## L’ordre des coupes {#order}

Le programme de chaque panneau usine dans cet ordre :

1. *Les trous*, de toutes les pièces, un foret à la fois.
2. *Les rainures, rainures transversales, feuillures et poches*, une fraise à la fois.
3. *Les contours intérieurs* : les ouvertures qui traversent une pièce.
4. *Les contours*, la plus petite pièce d’abord, jusqu’à une *peau d’oignon* de 0,3 mm
   au-dessus de la martyre, pour que chaque pièce reste tenue au panneau pendant qu’on
   découpe les autres.
5. *La passe de peau* : chaque contour encore une fois, la plus petite pièce d’abord, à
   travers jusque dans la martyre.

Une pièce de moins de 0,1 m² garde *quatre ponts*, un au milieu de chaque côté assez long
pour en porter un, pendant les deux passes : l’aspiration ne tient pas une si petite pièce
une fois la peau coupée. Cassez les ponts et poncez-les à fleur une fois le panneau sorti.
Chaque rampe d’entrée dans le bois fait au plus 3°.

## Régler la machine {#machine}

Le post-processeur (GRBL, LinuxCNC ou Mach3), les hauteurs, la taille des ponts et la
temporisation de la broche sont ceux du [panneau G-code](cnc.md#settings) : réglez-les là
une fois. L’en-tête du programme dit comment poser le panneau :

- **X et Y** : le coin avant gauche du panneau, sa longueur selon X.
- *Z0* : le *dessus de la martyre*, pas le dessus du panneau, pour ne pas avoir à
  palper l’épaisseur du panneau. Le programme entre de 0,3 mm dans la martyre à la passe de
  peau.

L’usinage sur l’*autre face* d’une pièce — un trou percé par-dessous — est fait panneau
retourné : une première étape, le dessous du panneau en haut, l’usine après avoir percé deux
goupilles sur la ligne médiane du panneau, puis le panneau est retourné bout pour bout sur
elles pour le reste (voir [Usiner les deux faces](two-sided.md#sheets)). Quand la ligne
médiane n’a pas la place des goupilles, ou que le retournement est désactivé, l’en-tête et
le panneau le listent sous *Hors des programmes*, par pièce : usinez-le une fois la pièce
détourée et retournée. De même
pour ce que la défonceuse ne peut pas faire du tout, comme un trou de tourillon dans un chant.

## Enregistrer les programmes {#save}

Cliquez sur **Enregistrer les programmes…** et nommez un fichier. Un seul panneau est
enregistré sous ce nom ; plusieurs le sont à côté, en `nom_sheet1.nc`, `nom_sheet2.nc`…
dans l’ordre où ils sont usinés. Un panneau retourné a un programme par étape :
`nom_sheet2_setup1.nc` et `nom_sheet2_setup2.nc`. Chaque programme nomme son panneau dans ses premières
lignes, pour que le bon aille sur la machine.

Avant d’usiner le premier panneau, passez son programme à vide au-dessus de la martyre,
comme pour tout programme (voir [Avant d’usiner](cnc.md#safety)).

## Pages liées {#related}

- [CNC : outils et G-code](cnc.md) : la bibliothèque d’outils, les réglages et les trois
  post-processeurs.
- [Simuler un programme](simulation.md) : les programmes d’une pièce passés sur son brut.
- [Documents d’atelier](shop.md) : le plan de débit pour la scie à panneaux.
- [Le générateur de caissons](cabinet.md) : tout un caisson à imbriquer.
