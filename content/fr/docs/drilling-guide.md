---
title: "Le guide de perçage"
weight: 26
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Chaque trou et usinage parcouru un réglage à la fois, pour la perceuse et la défonceuse, et le PDF pour l’établi."
source: "docs/user/fr/drilling-guide.md"
---
**Atelier › Guide de perçage** vous fait parcourir chaque trou et chaque usinage de la
pièce, un réglage à la fois, pour la perceuse à colonne ou la perceuse à main : quelle
face dessus, quel foret, où régler la butée, et où est chaque trou depuis un coin repéré.
Il est tiré des fonctions de la pièce, jamais saisi, et suit donc chaque modification.

## Ouvrir le guide {#open}

Cliquez sur **Guide de perçage** dans l’onglet **Atelier**, ou cherchez-le avec `Ctrl K`.
Le panneau s’ouvre à côté du modèle : la liste des étapes à gauche, l’étape affichée à
droite. Le modèle se tourne vers la face de l’étape et met ses trous et usinages en
évidence.

**‹ Précédente** et **Suivante ›**, ou `←` et `→`, passent d’une étape à l’autre ; `Début`
et `Fin` vont à la première et à la dernière ; un clic dans la liste va à une étape. Une
pièce sans trou ni usinage sur une face dit qu’il n’y a rien à guider.

## Une étape, un réglage {#steps}

Une étape, c’est tout ce que l’on perce sans toucher à la machine : une face dessus, un
foret dans le mandrin, une butée. Son titre dit les trois — « Face dessus — Ø8 mm foret à
bois, butée de profondeur 12 mm — 4 trous ». Des trous qui diffèrent par la face, le
foret, le diamètre ou la profondeur sont des étapes différentes.

Les étapes vont face par face, dans l’ordre qui retourne le moins la planche : le dessus
d’abord, puis le dessous, les chants et les bouts. Sur une face, le plus petit foret passe
en premier et la profondeur ne fait qu’augmenter, les trous traversants en dernier. Dans
une étape, les trous sont numérotés en zigzag depuis le coin repéré, rangée par rangée,
pour que la perceuse aille chaque fois au trou voisin.

Un enlèvement rond — un cercle entier creusé dans la face — se perce avec les trous, comme
le trou qu’il est : au foret à bois sous 15 mm, à la mèche Forstner jusqu’à 50 mm, et à la
scie cloche quand il traverse et dépasse cette taille. Il rejoint les trous du même
foret, du même diamètre et de la même profondeur dans une seule étape. Un cercle borgne de
plus de 50 mm n’a pas de foret qui laisse son fond plat : il reste une étape de défonceuse
(voir [plus bas](#tap-cut)). La fiche de débit range ces cercles avec les trous, et la
liste d’outils nomme leur foret.

La ligne d’outil nomme le foret de votre bibliothèque d’outils (voir [CNC : outils et
G-code](cnc.md#tool-library)). Une étape traversante demande de placer une planche martyre sous la
face, pour que le foret n’éclate pas la face opposée.

## Lire les cotes {#positions}

Chaque position se mesure depuis le coin repéré ▲ sur le dessin de l’étape, les deux
cotes, jamais depuis le trou précédent — comme on accroche le mètre au coin. Le dessin
montre la face vue de dessus, jamais en miroir, et la liste dessous donne à chaque trou ou
usinage ses deux cotes, dans l’ordre du perçage.

C’est le même coin que celui des feuilles d’usinage du [plan](shop.md#drawing) : la
feuille et le guide sont toujours d’accord.

## Retourner la planche {#flips}

La première étape de chaque face dit comment y retourner la planche : dans sa longueur,
bout pour bout, ou sur la face qui va dessous, puis quelle face est en haut, laquelle est
vers vous, et où est le coin ▲. Un petit dessin montre la planche posée, la face du
dessus grisée et le coin cerclé.

## Tarauder et défoncer {#tap-cut}

Un trou taraudé est percé au diamètre d’avant-trou avec les autres trous de la face, puis
taraudé dans une étape à lui une fois la face percée : « Face dessus — tarauder M6×1 sur
15 mm ».

Un trou lamé ou fraisé est percé au diamètre de l’avant-trou avec les autres trous de la
face, puis reçoit sa tête avec le second outil dans une étape à lui, une par taille de
tête, avant tout taraudage : « Face dessus — lamage ⌀10 mm, 6 mm de profondeur — 2 trous »
à la mèche Forstner, « Face dessus — fraisure à 90° ⌀9 mm — 1 trou » à la fraise à
chanfreiner.

Rainures, feuillures, rainures transversales, poches, rainures circulaires et enlèvements
trop larges ou de forme trop libre pour être percés viennent après les trous de la face, chacune nommée pour ce qu’elle est et regroupée par largeur et
profondeur, avec la fraise choisie dans la bibliothèque. Chaque usinage est situé par son
coin le plus proche ou son centre depuis ▲.

Les profils d’arête — arrondi, gorge, doucine, baguette, chanfrein ou bec-de-corbin —
viennent en dernier, une fois chaque face percée et usinée, listés sous les étapes comme
la table de défonceuse est réglée : la fraise, le nombre d’arêtes et leur longueur en
tout, en combien de passes, comment la planche est posée (la face profilée à plat sur la
table et le roulement contre le chant, ou sur chant quand le profil est retourné) et la
fraise de la bibliothèque, ou qu’elle n’y est pas.

## Cocher les étapes {#ticks}

Cochez une étape une fois faite, dans la liste ou sous son dessin, ou appuyez sur
`Espace`. Les coches sont gardées pour le fichier de cette pièce sur cet ordinateur, par le
réglage de l’étape et non par son numéro : un trou ajouté sur une autre face insère une
étape, et vos coches restent où elles étaient. Le guide s’ouvre sur la première étape non
cochée.

## Changer l’ordre {#order}

L’ordre prévu convient à la plupart des panneaux, pas à tous les ateliers. Glissez une
étape vers le haut ou le bas de la liste, ou appuyez sur `Alt+↑` / `Alt+↓` pour déplacer
l’étape affichée. Dans un assemblage, une étape reste sur son panneau ; glissez un panneau
par son titre, ou appuyez sur `Alt+Maj+↑` / `Alt+Maj+↓`, pour le percer à un autre moment.
L’ordre est enregistré avec la pièce ou l’assemblage, s’annule comme toute modification, et
le PDF le suit. La façon de retourner la planche est redite partout où l’ordre change de face.

Tout ordre est permis, mais une étape impossible à faire là où elle est mise est marquée ⚠
et dit pourquoi : un lamage, un fraisage ou un taraudage avant le perçage de ses trous, ou
un trou percé après qu’un foret plus gros a déjà creusé le même endroit. Un trou ajouté
ensuite prend la place que lui donne le planificateur. **Ordre prévu**, sous la liste,
remet tout en place.

## Un assemblage {#assembly}

Dans la fenêtre d’assemblage, la même commande parcourt chaque pièce qui a des trous ou
des usinages, avec les trous que percent ses assemblages. Les planches percées pareil —
même taille et même bois, chaque cote identique depuis ▲, comme les deux côtés d’un
caisson — ne font qu’une série : « Left side, Right side — 720 mm × 560 mm × 18 mm —
percez-en 2 comme celle-ci ». La liste est titrée par planche, et les coches sont
gardées planche par planche. Les pièces sans rien à percer n’y figurent pas.

## Millimètres ou pouces {#units}

**mm** et **in** en haut du guide le font lire — ses textes, ses dessins et son PDF — en
millimètres ou en pouces, quelles que soient les unités de la pièce, qui garde les siennes.
Le choix est gardé pour ce fichier : une planche métrique percée dans un atelier en pouces
rouvre en pouces ; les coches restent où elles étaient.

## Imprimer {#print}

**Enregistrer en PDF** écrit le guide à emporter à l’établi : une première page avec les
planches, les forets et outils à préparer et chaque étape dans l’ordre, puis une page A4
par étape. Le fichier est proposé sous le nom « Side panel drilling guide.pdf ».
`Ctrl K` le trouve aussi.

## Ce que le guide ne contient pas {#not-guided}

Une fonction qui n’a pas été construite n’a rien à percer : le guide la nomme, et
parcourt le reste. Un trou percé en biais, un perçage en ligne et le travail d’assemblage
situé depuis les repères de la fiche de débit sont listés sous les étapes comme hors du
guide, avec la raison ; voir la [fiche de débit](shop.md#cut-sheet) pour ceux-là.
