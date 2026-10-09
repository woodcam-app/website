---
title: "Contrôles de menuiserie"
weight: 15
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Le bois massif collé ou vissé à contre-fil, un panneau à court de place dans ses rainures, ou une tablette qui fléchira sous sa charge, signalés avant le collage."
source: "docs/user/fr/checks.md"
---
**Contrôles**, dans l’onglet **Montage**, examine l’assemblage comme le ferait un
menuisier expérimenté avant le collage, et signale ce que les saisons et les années lui
feront : un plateau massif collé à contre-fil qui fendra au premier hiver sec, un panneau
massif sans place pour gonfler dans ses rainures, une tablette qui fléchira sous ses
livres.

Un contrôle ne fait que signaler. Rien n’est refusé ni modifié, la pièce est toujours
débitée, dessinée et chiffrée : vous savez peut-être mieux — un plateau qui vit dans une
cave, un assemblage que vous chevillerez plus tard.

## Lancer les contrôles {#run}

Cliquez sur **Contrôles** dans le groupe **Contrôler** de l’onglet **Montage**, ou
trouvez-le avec `Ctrl K`. Le panneau s’ouvre à côté de la liste des occurrences avec une
ligne par avertissement, ou dit qu’il n’y en a aucun et sur quelle plage d’humidité il a
regardé. Sous les avertissements, **Tablettes** liste chaque tablette trouvée, avec sa
flèche et sa charge ([Flèche des tablettes](#shelf-sag)).

Cliquez sur un avertissement pour le voir : sa première pièce est choisie, ses pièces et
l’assemblage sont soulignés, la vue cadre l’assemblage, et la ligne s’ouvre pour dire quoi
faire. Cliquez à nouveau pour le relâcher. Toute modification après un contrôle le rend
périmé : la liste se vide et vous demande de relancer, plutôt que de montrer des pièces
qui ont pu changer.

## Le mouvement du bois {#wood-movement}

Le bois massif gonfle à contre-fil quand l’air est humide et se rétracte quand il est sec.
Dans le sens du fil, il ne bouge presque pas. De combien il bouge : sa largeur × le
coefficient de son essence × l’écart de son humidité :

| Bois, débit sur dosse | En largeur, par 1 % d’humidité | 800 mm de large, de 6 % à 12 % |
|---|---|---|
| Chêne | 0,365 % | 17,5 mm |
| Hêtre | 0,431 % | 20,7 mm |
| Érable | 0,353 % | 16,9 mm |
| Merisier | 0,248 % | 11,9 mm |
| Noyer | 0,274 % | 13,2 mm |
| Pin | 0,212 % | 10,2 mm |

Les coefficients sont ceux du Wood Handbook de l’USDA, pour chacun des bois massifs que
woodCAM connaît. Le contreplaqué, le MDF, l’aggloméré et les autres panneaux ne bougent
pas, ni les plastiques et les métaux : une pièce faite de l’un d’eux ne déclenche jamais
d’avertissement.

Le contrôle avertit là où plus de 1 mm de mouvement n’a nulle part où aller :

- *Collé ou vissé à contre-fil.* Deux pièces collées — ou tenues par des vis en poche,
  des vis à bois, des confirmats ou des excentriques — ne font qu’une là où elles se
  touchent. Là où l’une bouge le long de l’assemblage et l’autre non, l’assemblage doit
  encaisser la différence, sur la longueur qu’il tient. Une emboîture collée le long du
  bout d’un plateau retient toute la largeur du plateau. Un cadre de façade massif collé à
  un caisson en contreplaqué n’est tenu que sur le chant de 18 mm du caisson, qui bouge
  d’une fraction de millimètre, et passe. Un tenon et mortaise est tenu sur son tenon, pas
  sur tout le bout de la traverse. Qu’un assemblage soit collé, c’est ce que dit le
  [guide de montage](assembly-guide.md#glue) : le choix de l’assemblage, ou son genre —
  un panneau dans une rainure flotte, une charnière ne tient jamais. Un montage à blanc
  compte comme collé, puisqu’il le sera.
- *À court de place dans ses rainures.* Un panneau massif qui flotte dans des rainures
  des deux côtés — celui d’une porte à cadre et panneau, un fond massif — demande autant
  de jeu au fond des rainures qu’il bouge. L’avertissement donne les deux chiffres : de
  combien il bouge, et combien de jeu lui laissent les rainures.

## Débit sur dosse et sur quartier {#sawing}

Une planche débitée sur dosse bouge environ deux fois plus en largeur qu’en épaisseur ;
une planche sur quartier, l’inverse, et c’est pourquoi un plateau ou un panneau sur
quartier reste en place. woodCAM prend toute pièce massive comme débitée sur dosse, comme
un marchand de bois la vend sauf demande. Pour une pièce sur quartier, ne choisissez rien
dans la fenêtre de pièce et réglez **Débit** sur **Sur quartier** dans le panneau des
propriétés, sous le fil. C’est une modification comme le fil : une étape d’annulation,
enregistrée avec la pièce.

## La plage d’humidité {#moisture}

Le mouvement se calcule entre le plus sec et le plus humide que devient le bois là où le
meuble vivra : de 6 % à 12 % sauf si vous le changez, d’une maison chauffée en hiver à un
été humide. **Fichier › Préférences…** a une rubrique **Mouvement du bois** avec
**Le plus sec** et **Le plus humide**. Élargissez la plage pour un chalet, une véranda ou
un meuble qui part sous un climat plus humide ; resserrez-la pour une maison tenue à la
même humidité toute l’année.

## Que faire d’un avertissement {#fixes}

Chaque avertissement dit ce qui laisserait le bois bouger :

- Pour une pièce collée à contre-fil : ne collez que le milieu et laissez le reste
  bouger — chevillez une emboîture à travers des trous oblongs — ou tenez un plateau avec
  des taquets ou des attaches en 8 dans des rainures, ou laissez-le flotter dans une
  rainure.
- Pour une pièce vissée à contre-fil : vissez à travers des trous oblongs, ou utilisez
  des taquets ou des attaches en 8, pour qu’elle puisse glisser.
- Pour un panneau collé dans ses rainures : pas de colle, laissez-le flotter.
- Pour un panneau à court de place : laissez-lui son mouvement en tout, la moitié au fond
  de chaque rainure — rétrécissez le panneau ou creusez les rainures — ou prenez un panneau
  sur quartier, ou du contreplaqué.

## Flèche des tablettes {#shelf-sag}

Une tablette plie sous ce qu’elle porte, et continue de plier des années durant à mesure
que le bois flue, jusqu’à ce qu’une rangée de livres y dessine un sourire. Contrôles
calcule la flèche de chaque tablette en son milieu, comme un ingénieur dimensionne une
poutre : `5wL⁴ / 384EI` pour une tablette posée à ses extrémités — sur des taquets, sur
des tasseaux — où `w` est sa charge et son propre poids par millimètre de portée, `L` la
portée, `E` la rigidité de sa matière et `I` sa section. Une tablette encastrée dans des
rainures, ou assemblée aux deux côtés par tourillons, lamelles, Dominos, tenon ou vis, est
tenue à ses extrémités et fléchit moins : `3wL⁴ / 384EI`, à mi-chemin d’une poutre
encastrée, car un côté de caisson cède un peu.

La flèche est ensuite multipliée pour les années sous charge : par 1,5 pour le bois
massif et le contreplaqué, par 2 pour le MDF, l’aggloméré et le panneau mélaminé, dont
les fibres collées fluent davantage.

| Tablette de 18 mm, 300 de profondeur, sur taquets, chargée de livres | Flèche après fluage | Admise (1/360) |
|---|---|---|
| Contreplaqué bouleau, portée 800 mm | 1,8 mm | 2,2 mm |
| Contreplaqué bouleau, portée 1000 mm | 4,4 mm | 2,8 mm |
| MDF, portée 800 mm | 8,1 mm | 2,2 mm |

Il avertit quand une tablette fléchit de plus de 1/360 de sa portée, et marque
l’avertissement en rouge au-delà de 1/200 : là, la flèche se voit dès qu’on regarde le
long de la tablette.

Quelles pièces sont des tablettes ? Une tablette se reconnaît à sa forme et à ce qui la
tient, qu’un générateur de caisson l’ait faite ou que vous l’ayez dessinée : un panneau à
plat de 9 à 60 mm d’épaisseur, avec à chaque bout une pièce dressée à côté — un côté, une
séparation — qui la dépasse au-dessus et au-dessous. Sa portée est la distance libre entre
les faces de ces pièces : dans un caisson généré, la largeur intérieure, que la tablette
soit sur taquets ou dans des rainures. Le dessus et le fond d’un caisson, au ras des bouts
de ses côtés, ne sont pas des tablettes, pas plus qu’un plateau de table sur ses pieds.
Une tablette tenue sur ses quatre chants est contrôlée dans son sens le plus court.

De quoi elle est faite. La rigidité de chaque matière est une valeur courante : celle du
Wood Handbook de l’USDA pour les bois massifs, celle des fabricants pour le contreplaqué
(bouleau, environ 10 000 MPa dans le sens du fil de la face), le MDF (3 000) et
l’aggloméré (2 000). Une tablette dont le fil traverse la portée est bien moins rigide —
en massif, vingt fois moins — vérifiez donc que le fil la suit.

Une alaise massive compte. Une baguette étroite collée le long du chant avant ou arrière
d’une tablette — une alaise de 19 × 38 mm en bois dur sous une tablette en contreplaqué —
en fait une poutre bien plus rigide, et le contrôle la compte avec la tablette quand c’est
une pièce de l’assemblage qui touche le chant de la tablette sur presque toute sa
longueur. Une bande de chant ne compte pas : c’est un placage.

## La charge d’une tablette {#shelf-load}

Une charge est un poids par mètre carré de tablette, si bien qu’un même choix convient à
une tablette étroite comme à une profonde : des livres, environ 100 kg/m², de la
vaisselle 75, du linge plié 40, des objets légers 20, ou une valeur que vous tapez.

Chaque tablette porte la charge de l’atelier sauf si elle a la sienne : des livres, sauf si
vous la changez dans **Fichier › Préférences…**, section **Flèche des tablettes**, avec
**Charge des tablettes** (et une valeur sur mesure dessous). Dans le panneau Contrôles,
chaque tablette sous **Tablettes** a un sélecteur : choisissez une autre charge pour cette
tablette — de la vaisselle pour un caisson haut de cuisine, des objets légers pour la
tablette du haut d’une bibliothèque — et les contrôles se relancent aussitôt. Le choix est
enregistré avec l’assemblage et s’annule d’un seul **Annuler**. Une tablette dans un
sous-assemblage prend sa charge du sous-assemblage : ouvrez-le pour la changer.

## Que faire d’une tablette qui fléchit {#sag-fixes}

Chaque avertissement de tablette propose des remèdes calculés comme la flèche, avec la
flèche que chacun laisserait, dans l’ordre où un menuisier les essaie, et seulement ceux
qui suffisent :

- une alaise de 19 × 38 mm en bois dur collée sur son chant avant, affleurant le dessus ;
- l’épaisseur suivante qui suffit — 19, 22, 25 mm et plus ;
- l’encastrer dans des rainures des côtés au lieu de la poser sur des taquets ;
- un appui sous son milieu, qui divise la portée par deux.

Quand même un appui au milieu la laisse trop fléchir, l’avertissement le dit :
raccourcissez encore la portée, ou chargez-la moins.
