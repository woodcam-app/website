---
title: "CNC : outils et G-code"
weight: 25
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "La bibliothèque d’outils, les étapes, les trois post-processeurs, l’aperçu des parcours, et ce qu’il faut vérifier avant d’usiner."
source: "docs/user/fr/cnc.md"
---
Pour une défonceuse CNC, l’onglet **Atelier** tient votre bibliothèque d’outils, liste les
outils qu’une pièce demande, calcule ses parcours d’outil, les montre sur la pièce et écrit
le G-code, un programme par étape, pour GRBL, Carbide Motion, Onefinity, LinuxCNC ou Mach3 —
ou le programme qu’ouvre le logiciel d’une machine à panneaux Homag ou Biesse.

## Avant d’usiner {#safety}

> *Vérifiez chaque programme avant d’usiner du bois.* woodCAM ne connaît ni votre
> machine, ni vos serrages, ni la fraise dans votre pince. Ouvrez le programme dans un
> simulateur de G-code, ou faites-le tourner d’abord à vide, le zéro Z réglé bien
> au-dessus du brut, et suivez chaque mouvement. Vérifiez que l’outil demandé est celui qui
> est monté, au diamètre et à la longueur que dit le programme ; que le zéro Z est là où le
> programme le dit (l’en-tête l’indique) ; qu’aucun parcours ne passe sur un serrage ; et
> que les coupes traversantes ne descendent pas plus bas que votre martyr ne le permet.
> Restez à la machine, l’arrêt d’urgence à portée de main.

L’en-tête de chaque programme donne la pièce, l’étape et comment poser la planche, la
taille du brut, l’origine pièce, les hauteurs de sécurité et de dégagement, les outils et
ce que le programme n’usine pas. Lisez-le à la machine.

## La bibliothèque d’outils {#tool-library}

**Liste d’outils** ouvre les besoins de la pièce et, en dessous, la **Bibliothèque de
l’atelier** : les fraises, forets et lames que possède votre atelier. Une nouvelle
installation part d’un jeu courant (les noms des outils sont en anglais) :

| Outil | Type | Pour |
|---|---|---|
| 3, 6 and 8 mm upcut spiral | Fraise hélicoïdale montante | poches, petits trous |
| 6 and 12 mm straight | Fraise droite | rainures, rainures transversales, feuillures |
| 6 mm downcut spiral | Fraise hélicoïdale descendante | arêtes du dessus nettes dans le placage |
| 1/4" and 12 mm compression | Fraise à compression | contours à travers le contreplaqué |
| 90° V-bit | Fraise à graver en V | chanfreins, gravure |
| 5, 8 and 10 mm brad-point drill | Foret à bois | taquets, tourillons |
| 35 mm hinge Forstner | Mèche Forstner | cuvettes de charnières |
| 250 mm saw blade, 3.2 mm kerf | Lame de scie | les réglages de scie de la fiche de débit |

**Ajouter un outil** demande son nom, son **Type** et ses dimensions — **Diamètre**,
**Longueur de coupe**, **Queue**, **Dents** — et ses conditions de coupe : **Vitesse**,
**Avance**, **Avance en plongée**, **Prise de passe** et **Pas latéral**. **Modifier** en
change un, et **Retirer** demande de cliquer une seconde fois, et le signale quand la pièce
ouverte l’utilise. Les valeurs sont vérifiées pendant la frappe : une prise de passe plus
profonde que la longueur de coupe est refusée.

La **Scie cloche** est un type à part : le guide de perçage et la liste d’outils la
nomment pour un trou de plus de 50 mm qui traverse la planche. La défonceuse n’en fait
jamais tourner : un programme perce ce trou à la mèche Forstner ou le taille en hélice.

La bibliothèque est à vous, pas à la pièce : elle est gardée dans un fichier du dossier de
réglages de woodCAM (le panneau dit où) et sert à toutes les pièces. Chaque outil garde son
numéro `T3` à vie, si bien qu’un programme n’usine jamais avec une autre fraise parce
qu’une autre a été supprimée.

## Ce que demande une pièce {#tool-list}

Le tableau de la **Liste d’outils** donne, pour chaque opération de la pièce, ce qu’elle
demande — une fraise de la largeur de la rainure qui atteint sa profondeur, un foret du
diamètre du trou — et l’outil de la bibliothèque qui le fait. Un besoin qu’aucun outil ne
couvre est signalé : ajoutez l’outil ou changez la fonction. Le travail à la main ou sur
une autre machine (les joues d’un tenon à la scie sur table, un congé à la fraise à
arrondir) est compté à part.

## Étapes, origine et zéro Z {#setups}

**G-code** calcule les parcours d’après les opérations de la pièce, jamais d’après sa
forme : une **Rainure** est défoncée comme une rainure avec la fraise de sa largeur, un
**Perçage** percé avec le foret de son diamètre.

- *Le brut est la pièce à sa cote finie* : la longueur, la largeur et l’épaisseur de la pièce,
  débitée d’abord à la scie (voir la [fiche de débit](shop.md#cut-sheet)). Chaque trou
  est situé depuis ses chants finis. Un chant [plaqué](edge-banding.md) est usiné plus
  court de l’épaisseur de la bande, comme la fiche de débit le scie : le contour découpe
  le panneau 1 mm plus étroit pour une bande de 1 mm, et la bande le ramène à la cote.
- *Une étape par face qui porte du travail.* Du travail sur une grande face, c’est une
  étape ; sur les deux, deux, et la planche est retournée bout pour bout, autour de Y, entre
  les deux, sur deux goupilles que la première étape perce dans la chute (voir
  [Usiner les deux faces](two-sided.md)). Le contour est usiné en dernier, dans la dernière étape, pour que la pièce reste
  tenue dans le panneau pendant tout le reste.
- *X0 Y0 est le coin avant gauche du brut* tel qu’il est posé sur la machine, X dans sa
  longueur, Y en s’éloignant de vous. `Z0` est **Sur le dessus du brut** ou **Sur la
  table (dessous du brut)**. La ligne de chaque étape dit quelle face est en haut, quel
  grand chant est vers vous — l’avant ou l’arrière, tels que la fiche de débit les
  repère — quel bout est à gauche, et où est l’origine.
- Le panneau résume chaque étape : le temps qu’elle prend et les mètres de déplacement.
  Le temps est celui de votre machine, telle que **Fichier › Préférences…** la décrit sous
  **Défonceuse CN** : sa vitesse rapide, la vitesse à laquelle elle accélère et ralentit
  (les mouvements courts et les angles vifs coûtent donc ce qu’ils coûtent sur la machine)
  et la durée d’un changement d’outil — chaque étape commence par un, et chaque nouvelle
  fraise en ajoute un. Retourner la planche n’est pas compté.

## Réglages {#settings}

Les réglages décrivent votre machine : ils sont gardés dans la fenêtre, pas dans la pièce.
**Valeurs par défaut** les remet.

| Réglage | Au départ | Signifie |
|---|---|---|
| **Post-processeur** | GRBL | la commande numérique pour laquelle le programme est écrit |
| `Z0` | Sur le dessus du brut | où est le zéro Z |
| **Temporisation broche (s)** | 2 | l’attente après le démarrage de la broche |
| **Z de sécurité (mm)** | 15 | hauteur des déplacements entre opérations : au-dessus de vos serrages |
| **Z de dégagement (mm)** | 3 | hauteur entre les passes d’une opération |
| **Dans le martyr (mm)** | 0,3 | de combien une coupe traversante dépasse le dessous du brut |
| **Surépaisseur de finition (mm)** | 0,3 | laissée sur les parois d’une poche pour la passe de finition |
| **Angle de rampe (°)** | 10 | les fraises entrent dans le bois en rampe, jamais en plongée |
| **Sens** | En avalant | fraisage **En avalant** ou **En opposition** |
| **Laisser des ponts** | coché | les ponts tiennent la pièce dans le panneau sur le contour |
| **Largeur**, **Hauteur**, **Espacement des ponts** | 8, 3, 300 mm | le bois que laisse chaque pont, au-dessus du dessous du brut, un pont par 300 mm de côté |
| **Retourner la planche** | Quand les deux faces ont du travail | ou **Toujours**, ou **Jamais** : voir [Usiner les deux faces](two-sided.md#when) |
| **Chute autour de la pièce (mm)** | 30 | de combien la planche dépasse la pièce : les goupilles y sont percées |

Décochez **Laisser des ponts** pour une pièce vissée ou tenue par le vide.

## Les post-processeurs {#posts}

| Post-processeur | Enregistre | Changement d’outil |
|---|---|---|
| GRBL | `.nc` | pas de changeur : la broche s’arrête sur `M0` et un commentaire nomme l’outil à monter ; appuyez sur départ cycle |
| Carbide Motion | `.nc` | `M6 T..` : Carbide Motion demande l’outil et, avec un BitSetter, le mesure ; sans BitSetter, refaites le zéro Z avec le nouvel outil. Pas de `G43`, qu’il ignore |
| Onefinity / Buildbotics | `.nc` | `T.. M6` lance le réglage de changement d’outil du contrôleur (d’usine, une pause qui demande l’outil) : refaites le Z avec le nouvel outil. Ni `G43`, ni `G40` ou `G94`, que son micrologiciel ne prend pas |
| LinuxCNC | `.ngc` | `T.. M6`, avec la correction de longueur de la table d’outils (`G43 H..`) |
| Mach3 | `.tap` | `T.. M6` et `G43 H..` ; outils 1 à 254 ; laissez « G04 Dwell param in Milliseconds » décoché. Mach4, réglé comme Mach3, prend le même programme |
| Homag woodWOP (MPR) | `.mpr` | pas du G-code : voir [Machines à panneaux](#panel-machines) |
| Biesse bSolid (CIX) | `.cix` | pas du G-code : voir [Machines à panneaux](#panel-machines) |

Le post-processeur Onefinity est pour le contrôleur qu’Onefinity a bâti sur Buildbotics
(Woodworker, Machinist, Journeyman). La série Elite a un contrôleur Masso : essayez-y le
post-processeur GRBL ou Mach3, et vérifiez d’abord le programme dans le vide.

Chaque programme est en millimètres, en absolu, avec les arcs en `G2`/`G3`. Les
commentaires sont dans la langue de l’interface, sans accents, pour qu’aucune commande
numérique ne reçoive un octet qu’elle ne sait pas lire.

**Enregistrer le G-code…** demande un seul nom de fichier. Une pièce à une étape est
enregistrée sous ce nom ; à deux, en `nom_setup1.nc` et `nom_setup2.nc`, qui se trient dans
l’ordre où on les usine.

## Machines à panneaux : Homag et Biesse {#panel-machines}

> *Non vérifié sur une machine.* Personne n’a encore usiné avec ces deux formats sur une
> Homag ou une Biesse. Ils sont écrits d’après ce qui est publié sur ces formats, et
> le choix du post-processeur, le panneau et le premier commentaire de chaque fichier le
> disent. Ouvrez chaque programme dans woodWOP ou bSolid et vérifiez chaque usinage avant
> de couper ; si cela fonctionne, dites-le-nous, et l’avertissement disparaîtra.

Une machine à panneaux ne reçoit pas de G-code. Son logiciel prend le *travail* — un
perçage de tel diamètre et telle profondeur ici, ce parcours fraisé avec tel outil — et
écrit lui-même le code de la machine, en choisissant la mèche dans la tête de perçage et
les vitesses dans ses données d’outils. Ces post-processeurs écrivent donc le travail :

| Post-processeur | Chaque perçage | Chaque parcours fraisé |
|---|---|---|
| Homag woodWOP (MPR) | un perçage vertical (`BohrVert`) avec son diamètre et sa profondeur, débouchant quand il atteint le dessous | un contour de lignes et d’arcs et un fraisage de contour (`Konturfraesen`) le long de celui-ci, avec le numéro et l’avance de l’outil |
| Biesse bSolid (CIX) | un perçage vertical (`BV`) avec son diamètre et sa profondeur | un fraisage (`ROUT`) avec le diamètre de l’outil, et son parcours de lignes et d’arcs |

- Un parcours est celui du centre de l’outil, sans correction à ajouter par la
  machine : woodCAM l’a déjà décalé. Rampes, trous hélicoïdaux et passes restent tels
  que calculés ; la plongée au début et la remontée à la fin sont laissées à la machine.
- Les outils sont à faire correspondre. Un contour woodWOP donne le numéro d’outil de
  woodCAM, un parcours bSolid seulement son diamètre : donnez à chacun l’outil de la
  machine avant d’usiner. L’en-tête liste chaque outil avec son diamètre et sa vitesse.
- Le repère est celui de la machine. Les deux partent du coin avant gauche du brut.
  woodWOP compte Z vers le haut depuis le dessous du panneau ; bSolid compte les
  profondeurs vers le bas depuis le dessus, depuis le coin de référence 1 — vérifiez que
  c’est l’avant gauche sur votre machine. `Z0` et **Temporisation broche (s)** ne
  s’appliquent pas.
- Chaque étape est son propre fichier, comme pour une défonceuse : on retourne le panneau
  entre les deux.

## Voir les parcours {#preview}

Dans la fenêtre pièce, cochez **Montrer les parcours dans la vue** dans le panneau G-code :
les coupes sont tracées sur la pièce à la couleur de chaque outil, les rapides en tirets.
Avec deux étapes, une case par étape montre ou masque chacune. Le panneau G-code de la
fenêtre d’assemblage ne trace pas de parcours : lisez-y les étapes et les outils.

![Le panneau G-code à côté du panneau d’exemple, ses parcours tracés dessus](docs/img/fr/cnc-gcode.png)

## Ce qui n’est pas usiné, et pourquoi {#not-machined}

Un programme n’usine que ce qu’une défonceuse 3 axes atteint par-dessus la face qui est en
haut. Le reste est listé sous **Hors des programmes**, avec la raison, et sous **Pas
d’outil pour** quand la bibliothèque n’a pas l’outil :

- les trous et les rainures dans un *chant ou un bout* : perceuse à colonne, gabarit de
  tourillonnage, table de défonceuse ;
- une poche dont le contour a des courbes ou des angles rentrants, et une pièce dont le
  contour n’est pas un rectangle : le brut est usiné et la forme vous est laissée ;
- congés, chanfreins, formes de révolution et enlèvements : travail à la main ou autre
  machine ;
- les angles intérieurs vifs : la fraise laisse son rayon, à reprendre au ciseau, comme le
  dit la fiche de débit.

## Les assemblages dans les programmes {#joints}

Demandés depuis la fenêtre d’assemblage, les programmes d’une pièce comprennent le travail
de ses assemblages : les trous de tourillons dans une grande face sont percés, une mortaise
dans une grande face est défoncée (ses coins arrondis listés, à reprendre au ciseau), et
un tenon est listé pour la scie sur table ou un gabarit à tenonner. Un trou dans un chant
est listé pour le gabarit de tourillonnage.

## Exemple complet : le côté de la bibliothèque {#example}

La bibliothèque du [générateur de caissons](cabinet.md#example), dans la fenêtre
d’assemblage.

1. Choisissez le côté gauche (« Left side »), puis **Atelier › G-code**. Le panneau
   annonce une étape, environ 8 minutes : le foret à bois de 5 mm pour les 48 trous de
   taquets, celui de 8 mm pour les quatre trous de tourillons, la fraise droite de 6 mm
   pour la rainure du fond et la fraise à compression de 12 mm pour le contour, avec des
   ponts.
2. **Post-processeur** : GRBL, les autres réglages tels quels. **Enregistrer le
   G-code…**, et nommez le fichier `côté gauche.nc`.
3. Le programme commence par son en-tête et le premier changement d’outil, et finit par le
   contour :

```
(woodCAM - programme GRBL)
(Piece : Left side)
(grand cote selon X, son chant arriere vers vous et son bout gauche a)
(Brut : 900.000 x 300.000 x 18.000 mm [X x Y x Z])
(Z de securite 15.000, Z de degagement 3.000)
(T10 5 mm brad-point drill, D5.000 - Shelf pins x48)
G21 G90 G17
G94
G0 Z15.000
(Changement d'outil : monter T10 5 mm brad-point drill, D5.000, puis)
(depart cycle)
M0
M3 S3000
G4 P2.0
(Shelf pins - trou, T10)
G0 X818.000 Y263.000
…
(Back groove - rainure, T2)
…
(Board - contour exterieur, T8)
…
M5
M30
```

Le côté est posé face intérieure en haut, son bout du bas à gauche (les premiers trous de
tourillons sont à X 9) et son chant arrière vers vous, comme le dit la ligne de l’étape :
la rainure du fond court le long de Y 13. L’en-tête liste chaque outil une fois avec ce
qu’il usine, les 48 trous de taquets en `Shelf pins x48`. Le contour découpe le côté à
299 mm de large, comme la fiche de débit le scie : son chant avant, à 1 mm de Y 300,
reçoit la bande. Posez la planche comme le programme l’entend — l’aperçu de la fenêtre
pièce le montre — puis faites-le tourner à vide avant d’usiner du bois.

## Pages liées {#related}

- [Documents d’atelier](shop.md) : fiche de débit, plan de débit, plans et DXF.
- [Usinages](operations.md) : les usinages que les programmes réalisent.
- [Assemblages](joinery.md) : les assemblages dont les programmes percent les trous et
  défoncent les mortaises.
- [Simuler un programme](simulation.md) : les programmes passés sur le brut, avec la
  durée de chaque étape et chaque entaille ou bois laissé, avant d’usiner.
- [Imbrication pour la CN](nesting.md) : les pièces de tout un assemblage imbriquées
  sur des panneaux, un programme par panneau.
- [Usiner les deux faces](two-sided.md) : retourner la planche sur deux goupilles entre
  les étapes.
