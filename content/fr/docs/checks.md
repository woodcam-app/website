---
title: "Contrôles de menuiserie"
weight: 16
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
livres, une porte qui s’ouvre dans le meuble d’angle, une traverse de chaise au tenon trop
court pour qu’on s’y asseye.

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

## Portes et tiroirs {#swing}

Une cuisine peut s’assembler parfaitement fermée et avoir pourtant une porte qui s’ouvre
dans la poignée du tiroir d’angle, ou un tiroir qui ne peut pas sortir devant la porte du
four. Contrôles ouvre chaque porte et tire chaque tiroir, un à la fois, tout le reste
fermé — comme vous le feriez — et signale tout ce qu’il traverse en nommant les deux
pièces : *Door 1 (return base 3) heurte Door 1 (blind corner) quand la porte s’ouvre à
110°.* Cliquez sur l’avertissement pour voir où elles se rencontrent.

- *Une porte* s’ouvre autant que ses charnières : 110° pour la charnière invisible
  courante, le plus petit angle de ses charnières s’ils diffèrent. Elle tourne autour de
  son coin avant du côté des charnières, et reste donc ouverte devant le côté de son
  propre meuble, comme une porte en applique sur charnière invisible. Au-delà de 90°,
  elle revient vers le mur ou le meuble voisin de son chant de charnière : dans un angle,
  c’est ce qu’elle heurte.
- *Un tiroir* sort de toute la longueur de ses coulisses : 450 mm pour une coulisse de
  450 mm.
- Ce qui bouge avec lui est tout ce qui y est tenu : le caisson d’un tiroir et sa façade,
  les montants, traverses et panneau d’une porte à cadre, une poignée que vous avez
  dessinée et contrainte dessus.

Ce qu’il heurte est tout ce qui reste en place dans l’assemblage : un autre meuble, une
fileuse, un plan de travail, un mur dessiné comme une pièce, une porte ou un tiroir
fermé, et leurs poignées. Un seul avertissement par chose heurtée — un meuble une fois,
par la pièce où la porte entre le plus, et non une fois pour son dessus, son fond et
chaque tablette.

## Poignées {#handles}

Les poignées sont ce qui heurte en premier, et on les dessine rarement : Contrôles en
prévoit donc une sur chaque porte et chaque tiroir, saillante de 35 mm, la saillie d’une
poignée barre courante. Sur une porte, on la suppose entre 25 et 65 mm du chant opposé
aux charnières, sur toute sa hauteur, là où se pose une poignée ; sur un tiroir, sur
200 mm au milieu de sa façade. L’avertissement dit quand c’est la poignée qui heurte, ou
qui est heurtée.

Changez la saillie sous **Fichier › Préférences…**, dans la section **Portes et
tiroirs**, avec **Saillie des poignées (mm)** : plus pour une longue poignée, moins pour
un bouton, 0 pour ne pas compter les poignées. Une poignée dessinée comme une pièce est
contrôlée comme la pièce qu’elle est.

## Que faire quand une porte ou un tiroir heurte {#swing-fixes}

- Ferrez la porte de l’autre côté, pour qu’elle s’ouvre à l’opposé de ce qu’elle heurte.
- Ajoutez une fileuse entre les deux : dans un angle, au moins la saillie de la poignée
  et un peu plus de chaque côté.
- Montez une charnière qui s’ouvre moins : une 95°, ou un limiteur d’ouverture sur la
  110°.
- Pour un tiroir : déplacez ce qui est devant, ou montez une coulisse plus courte.
- Quand une poignée heurte : une poignée moins saillante, ou un bouton placé plus loin du
  bord.

## Solidité des assemblages {#joint-strength}

On pousse une chaise vers l’arrière par son assise des milliers de fois ; on pousse une
table sur le sol en s’appuyant dessus. Ce qui cède d’abord, c’est un assemblage entre une
traverse et un pied, tordu dans son propre plan jusqu’à ce que la colle lâche. Contrôles
calcule ce que chacun de ces assemblages doit reprendre et ce que tient un assemblage de
cette taille et de ce bois, et signale celui qui n’y suffit pas : *L’assemblage à tenon et
mortaise entre Left side rail et Left rear leg doit reprendre 130 N·m — 3 × les 43 N·m de
la chaise poussée vers l’arrière par son assise — et en tient environ 102 N·m : une marge
de 0,78.*

La marge est ce que tient l’assemblage divisé par ce qu’il doit reprendre, et en dessous
de 1 il y a avertissement. C’est une marge sur des moyennes publiées, non une promesse :
les vrais assemblages sortent un tiers plus faibles ou plus forts que la moyenne, et c’est
à cela que sert le [coefficient de sécurité](#safety-factor). Un assemblage qui ne
reprendrait même pas sa charge une seule fois, sans coefficient, est marqué grave.

Ce que tient un assemblage vient d’essais publiés sur les assemblages de meubles, mis à
l’échelle de la résistance de son bois dans le fil :

- *Un tenon et mortaise*, collé et sollicité dans le plan de sa largeur (Kasal, Eckelman
  et d’autres, 2015) : sa longueur compte le plus, puis sa largeur, puis l’épaulement
  laissé à côté. Compté avec une colle vinylique.
- *Des tourillons* : la résistance à l’arrachement de chacun, d’après son diamètre et sa
  profondeur, le plus faible de ses deux trous (Eckelman, 1969). La traverse pivote sur
  son chant, si bien que des tourillons écartés sur sa hauteur tiennent plus que des
  tourillons rapprochés.
- *Le tenon d’une tablette* : sa section, cisaillée en travers.

| Bois | Résistance au cisaillement dans le fil |
| --- | --- |
| Érable | 16,1 MPa |
| Hêtre | 13,9 MPa |
| Frêne | 13,2 MPa |
| Chêne | 12,3 MPa |
| Merisier | 11,7 MPa |
| Noyer | 9,4 MPa |
| Peuplier | 8,2 MPa |
| Pin | 6,2 MPa |

Ces valeurs sont celles du Wood Handbook pour du bois sans défaut à 12 % d’humidité.

Certains assemblages ne sont pas contrôlés, faute d’une valeur publiée qui leur
convienne : les vis de poche, les lamelles, les Dominos, les queues d’aronde, les
assemblages à entailles multiples et les ferrures du commerce ; tout assemblage dans du
contreplaqué, du MDF, de l’aggloméré ou un autre panneau ; un tenon posé à plat ; et une
tablette sur tourillons.

## Les charges {#joint-loads}

Contrôles reconnaît un bâti sur pieds : trois pièces ou plus posées sur le sol, chacune au
moins trois fois plus haute que large.

- *Une chaise* — des pieds à moins de 700 mm les uns des autres, une assise entre 350
  et 550 mm du sol — est poussée par son assise, d’avant en arrière et de côté, avec
  1334 N : le niveau d’usage léger (domestique) des essais de chaises de l’American
  Library Association (Eckelman, 1999).
- *Tout autre bâti sur pieds*, une table ou un banc, est poussé de côté par le haut avec
  400 N : la charge horizontale de la norme européenne des tables EN 15372 à son niveau
  le plus léger.
- Les pieds se partagent la poussée, et chacun fait tourner sa part autour de chaque
  assemblage au-dessus de lui : plus un assemblage est haut, plus il reprend. Un
  assemblage au-dessus de la poussée, dans le dossier d’une chaise, n’en reprend rien.
- *Une tablette* tenue par des tenons et mortaises porte sa [charge](#shelf-load) et son
  propre poids, la moitié à chaque bout.

Un meuble en panneaux n’est pas poussé : c’est son fond et ses panneaux qui le gardent
d’équerre, non la flexion de ses assemblages.

## Le coefficient de sécurité {#safety-factor}

Les forces ci-dessus sont ce qu’un meuble doit supporter à l’essai. Contrôles en prend
le tiers comme charge d’usage, et demande à chaque assemblage de reprendre 3 fois cette
charge — la force d’essai elle-même. Changez le coefficient sous **Fichier ›
Préférences…**, dans la section **Solidité des assemblages**, avec **Coefficient de
sécurité**, de 1 à 10 : un coefficient plus fort demande plus à chaque assemblage, et à 1
un assemblage n’a à reprendre que la charge d’usage.

## Que faire d’un assemblage trop faible {#joint-fixes}

- Allongez le tenon : c’est sa longueur qui compte le plus.
- Élargissez-le, ou prenez une traverse plus haute, pour laisser un épaulement plus large.
- Prenez un bois plus résistant : chêne, frêne, hêtre ou érable plutôt que pin ou
  peuplier.
- Prenez des tourillons plus gros ou plus profonds, plus écartés sur la hauteur de la
  traverse, ou passez à un tenon et mortaise.
- Ajoutez une entretoise basse entre les pieds : elle soulage beaucoup les assemblages
  des traverses.
