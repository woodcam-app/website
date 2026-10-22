---
title: "Le générateur de caissons"
weight: 19
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Tout un caisson d’après ses dimensions, avec une bibliothèque menée de bout en bout."
source: "docs/user/fr/cabinet.md"
---
**Fichier › Nouveau caisson…** construit tout un caisson à partir de quelques
dimensions : deux côtés, un fond et un dessus, un panneau de fond, des tablettes, les
assemblages entre eux et le placage sur les chants avant. Le résultat est un assemblage
ordinaire de pièces ordinaires — chaque rainure est une **Rainure**, chaque rangée de
taquets un **Perçage en ligne** — si bien que fiches de débit, plans et G-code sortent
comme pour les pièces que vous dessinez vous-même. **Fichier › Nouvelle bibliothèque…**
ouvre la même boîte sur une bibliothèque ([Bibliothèques](#bookcase)).

## La boîte Nouveau caisson {#dialog}

![Nouveau caisson par-dessus la fenêtre d’assemblage : les dimensions à droite, la liste de débit en dessous](docs/img/fr/cabinet-dialog.png)

| Champ | Ce qu’il règle | Au départ |
|---|---|---|
| **Meuble** | **Bas**, **Haut**, **Colonne** ou **Bibliothèque** : en choisir un charge ses dimensions dans tous les champs ([Meubles hauts et colonnes](#kinds), [Bibliothèques](#bookcase)) | Bas |
| **Nom** | le nom de l’assemblage | Base cabinet |
| **Largeur**, **Hauteur**, **Profondeur** | les dimensions hors tout | 600, 720, 560 mm |
| **Épaisseur**, **Matériau** | côtés, dessous, dessus et tablettes | contreplaqué bouleau 18 mm |
| **Épaisseur du fond**, **Matériau du fond** | le panneau de fond | contreplaqué bouleau 6 mm |
| **Fond dans une** | **Rainure** (cachée) ou **Feuillure** (affleurant aux chants arrière) | Rainure |
| **Sa profondeur**, **Retrait du fond** | la profondeur de la rainure ou de la feuillure et, pour une rainure, sa distance au chant arrière (**Retrait du fond** est masqué pour une feuillure) | 10 mm, 10 mm |
| **Tablettes fixes** | des tablettes logées dans des rainures transversales des deux côtés | 0 |
| **Mobiles** | des tablettes sur taquets, dans des rangées percées en ligne | 1 |
| **Prof. des rainures transv.** | la profondeur des rainures des tablettes fixes (affiché quand il y en a) | 6 mm |
| **Assemblage** | **Tourillons**, **Dominos** ou **Lamelles** aux quatre angles | Tourillons |
| **Chants avant plaqués** | une bande de 1 mm sur chaque chant avant | coché |
| **Socle en retrait** | le dessous relevé au-dessus du sol, sur une plinthe en retrait entre les côtés (pas sur un meuble haut) | non coché |
| **Hauteur du socle**, **Retrait du socle** | la hauteur du socle, de 50 à 200 mm, et le recul de sa plinthe derrière les chants avant, de 0 (une plinthe affleurante) à 100 mm (affichés avec un socle) | 75 mm, 50 mm |
| **Fixation murale** | une équerre anti-basculement à chaque bout du chant arrière du dessus, à visser au mur (pas sur un meuble haut) | non coché |
| **Longueur des panneaux** | les panneaux d’une colonne : un côté d’une pièce mesure au plus cette longueur moins 40 mm d’équerrage | 2440 mm |
| **Deux caissons superposés** | une colonne construite en deux caissons posés l’un sur l’autre | non coché |
| **Tiroirs** | le nombre de tiroirs qui remplissent le caisson à la place des tablettes ; 0 pour aucun ([Tiroirs](#drawers)) | 0 |
| **Portes** | le nombre de portes sur la face, 0, 1 ou 2 ([Portes](#doors)) | 0 |
| **Porte**, **Recouvrement**, **Charnières à** | comment les portes sont faites, comment elles se posent sur la face, et le côté d’une porte seule (affichés quand il y a des portes) | Pleine, Total, Gauche |
| **Panneau** | le panneau d’une porte cadre et panneau, plat ou à plate-bande (affiché pour une porte cadre et panneau) | Plat, contreplaqué 6 mm |
| **Marque des charnières** | la marque et la série des charnières, prises dans le [catalogue de quincaillerie](joinery.md#hardware-catalogue), chaque porte prenant la version de son recouvrement (affiché quand il y a des portes) | Générique |
| **Façades**, **Coulisses**, **Angles** | comment les façades se partagent la hauteur, sur quoi roulent les tiroirs, comment leurs caissons sont assemblés (affichés quand il y a des tiroirs) | Égales, Latérales, Feuillure |
| **Marque des coulisses** | la marque et la série des coulisses, prises dans le [catalogue de quincaillerie](joinery.md#hardware-catalogue), chaque caisson prenant la coulisse de sa longueur ; elle doit convenir au montage choisi (affiché quand il y a des tiroirs) | Générique |
| **Cadre de façade** | un cadre de montants et traverses massifs sur la face, les portes et tiroirs taillés d’après ses ouvertures ([Cadres de façade](#face-frames)) | non coché |
| **Assemblage du cadre**, **Bois du cadre**, **Épaisseur du cadre** | comment ses traverses sont assemblées, son bois et son épaisseur (affichés avec un cadre) | Vis en poche, pin, 19 mm |
| **Traverse haute**, **Traverse basse**, **Traverses entre tiroirs**, **Montant central** | la largeur des pièces du cadre (une traverse entre tiroirs affichée à partir de deux tiroirs, le montant central avec une paire de portes) | 38, 32, 38, 50 mm |
| **Débord intérieur sur les côtés**, **Montant de rattrapage** | de combien les montants dépassent la face intérieure des côtés — un montant a la largeur du côté plus ce débord, affleurant le côté à l’extérieur — et quel montant est plus large de 12 mm pour se rattraper sur un mur | 3 mm, Aucun |

Les longueurs se tapent dans les unités de l’assemblage, comme dans tout champ de
longueur : `800`, `800 mm`, `31 1/2"`. Chaque champ est vérifié pendant la frappe ; un
champ hors limites est marqué en rouge avec la raison, et **Créer** attend que tout soit
juste. La **Liste de débit** sous les champs donne la dimension finie de chaque panneau,
et la vue derrière la boîte montre le caisson dès que vous arrêtez de taper.

**Créer** ouvre le caisson comme un nouvel assemblage, non enregistré. Si l’assemblage à
l’écran a des modifications non enregistrées, la question vous est posée d’abord.

## Ce qu’il construit {#builds}

- *Deux côtés*, sur toute la hauteur et la profondeur, comme une pièce gauche et une
  pièce droite : symétriques, puisque chaque usinage est sur la face intérieure. La liste
  de débit les donne comme une paire.
- *Un dessous et un dessus* entre les côtés, sur toute la profondeur, tenus par
  l’assemblage à chaque bout.
- *Le panneau de fond* dans une rainure (ou une feuillure) usinée dans les côtés, le
  dessous et le dessus.
- *Des tablettes fixes* dans des rainures transversales, espacées pour que les
  intervalles soient égaux. *Des tablettes mobiles* sur taquets : des rangées de trous de
  5 mm au pas de 32 mm, à 37 mm du chant avant et du chant arrière (système 32), dans chaque
  compartiment, aux mêmes hauteurs des deux côtés. Une tablette sur taquets est plus courte
  de 1 mm à chaque bout.
- *Contraintes et assemblages* : le côté gauche est fixe et le caisson lui est contraint ;
  les assemblages reposent sur les contraintes. Les tablettes sur taquets sont fixes là où
  elles sont, puisque c’est la pesanteur qui les tient et qu’aucune contrainte ne le dit.
  L’assemblage est entièrement contraint et **Interférences** ne trouve rien.
- *Le placage* sur le chant avant de chaque pièce sauf le panneau de fond, si bien que la fiche de
  débit de chaque pièce la fait débiter 1 mm plus étroite (voir
  [Placage de chant](edge-banding.md)).

## Meubles hauts et colonnes {#kinds}

**Meuble**, en haut de la boîte, dit à quoi sert le caisson. La construction est la même
pour les trois ; c’est le point de départ qui change :

| | Bas | Haut | Colonne |
|---|---|---|---|
| Largeur × hauteur × profondeur | 600 × 720 × 560 | 600 × 720 × 320 | 600 × 2100 × 580 |
| Fond | 6 mm, à 10 mm | 8 mm, à 20 mm | 6 mm, à 10 mm |
| Tablettes | 1 mobile | 1 mobile | 1 fixe à mi-hauteur, 4 mobiles |

*Un meuble haut* s’accroche à un rail acier vissé au mur. Son fond est placé à 20 mm
des chants arrière, et le rail passe dans cet espace. Une *suspente murale* invisible et
réglable est posée dans l’angle arrière haut de chaque côté, vissée dans la bande de côté
derrière le fond, son crochet sur le rail. La nomenclature commande les deux suspentes.
Coupez le rail sur place à la longueur de l’alignement. Un meuble haut dont le fond est à
moins de 16 mm, ou en feuillure, n’a pas de place pour le rail et est refusé.

*Une colonne* a une tablette fixe à mi-hauteur qui garde droits ses côtés de deux
mètres, et ses côtés sont d’une pièce. Un côté d’une pièce sort d’un panneau moins 40 mm
d’équerrage : 2400 mm d’un panneau de 2440, 2760 d’un panneau de 2800. Au-delà, la boîte
le dit. Réglez alors **Longueur des panneaux** sur les panneaux plus longs que vous
achetez, ou cochez **Deux caissons superposés**. La colonne est alors construite en deux
caissons, chacun de la moitié de la hauteur. Celui du haut se pose sur celui du bas, et
quatre vis montent à travers le dessus du bas dans le dessous du haut, vissées depuis
l’intérieur du caisson du bas. Les deux panneaux du milieu remplacent la tablette fixe.
Chaque pièce porte *(lower)* ou *(upper)* dans la liste de débit.

## Bibliothèques {#bookcase}

**Fichier › Nouvelle bibliothèque…**, ou **Bibliothèque** dans le champ **Meuble**, part
d’une bibliothèque : le même caisson, construit et vérifié de la même façon, avec les
choix qu’il faut à une bibliothèque.

| | Bibliothèque |
|---|---|
| Largeur × hauteur × profondeur | 800 × 1800 × 300 |
| Fond | 6 mm, dans une feuillure de 10 mm |
| Tablettes | 1 fixe, 4 mobiles sur taquets de 5 mm, au pas de 32 mm |
| Socle en retrait | 75 mm de haut, 50 mm de retrait |
| Fixation murale | cochée |

Tout se change ; deux réglages suivent la hauteur tant que vous n’y touchez pas :

- *Une tablette fixe* est mise dès que la bibliothèque dépasse 1200 mm de haut, logée
  dans des rainures à mi-hauteur de ce qui reste au-dessus du socle. Elle tient les longs
  côtés droits et le caisson d’équerre. Réglez **Tablettes fixes** vous-même et la
  hauteur ne la change plus.
- *La fixation murale* est cochée dès que la bibliothèque dépasse 900 mm. Un grand
  meuble plein de livres bascule en avant quand un enfant y grimpe ; une équerre à
  chaque bout du dessus, vissée dedans à 10 mm de son chant arrière et dans le mur,
  l’en empêche. La nomenclature commande la paire « avec chevilles et vis » :
  choisissez les chevilles selon votre mur. Décochez **Fixation murale** pour s’en
  passer.

*Le socle en retrait* relève le dessous au-dessus du sol : la tablette du bas est
plus facile à atteindre et l’aspirateur passe dessous. Les côtés restent posés au sol,
pleine hauteur ; une plinthe du même panneau, aussi longue que l’intérieur et aussi
haute que le socle, se place sous le dessous entre les côtés, en retrait pour laisser
passer les pieds, et chevillée à chaque côté. Avec un retrait de 0, c’est une plinthe
affleurante. Avec un cadre de façade, le cadre pose sur le socle : sa traverse basse
couvre le chant avant du dessous relevé. Les portes et les façades de tiroirs se posent
au-dessus du socle, une façade en applique totale couvrant le chant du dessous relevé.
Les caissons bas et les colonnes proposent aussi le socle et la fixation
murale ; un meuble haut s’accroche à son rail et ne prend ni l’un ni l’autre.

**Contrôles**, dans l’onglet **Montage**, vérifie la flèche de chaque tablette d’une
bibliothèque sous des livres ([Contrôles de menuiserie](checks.md#run)) : la tablette fixe, les mobiles, et le
dessous relevé sur le socle. Les tablettes de 762 mm en contreplaqué bouleau 18 mm du
modèle passent ; bien plus larges, celles sur taquets sont signalées avec ce qui les
ferait passer.

## Tiroirs {#drawers}

Mettez **Tiroirs** à un nombre et le caisson devient un bloc à tiroirs. Les champs des
tablettes disparaissent, puisqu’un caisson à tiroirs n’en a pas.

- *Les façades* couvrent la face du caisson en recouvrement total, à 1,5 mm de ses
  chants et à 3 mm l’une de l’autre. **Égales** les fait toutes de la même hauteur.
  **Progressives** fait chacune un quart plus haute que celle du dessus, le tiroir le
  plus profond en bas.
- *Chaque caisson de tiroir* glisse dans l’espace derrière sa façade. Sa hauteur est la
  plus grande des hauteurs de côtés du commerce (86, 118, 150 … mm, tous les 32) qui
  laisse 25 mm au-dessus pour le poser sur ses coulisses. Sa profondeur est la plus
  longue coulisse du commerce qui tient (250 à 550 mm, tous les 50). Côtés, devant et
  arrière sont en contreplaqué bouleau de 15 mm, et le fond de 6 mm court dans une
  rainure tout autour.
- **Coulisses** : les coulisses à billes **Latérales** prennent 12,7 mm de chaque côté,
  si bien que le caisson fait l’ouverture moins 25,4. Les coulisses **Sous tiroir** (type
  Blum Tandem) prennent 5 mm de chaque côté. Elles roulent sous le caisson, dont le fond
  est donc remonté de 13 mm, et chacune s’accroche dans un trou de 6 mm de son arrière.
  Chaque coulisse est percée dans le côté du caisson et dans le tiroir, et la
  nomenclature les commande par paires.
- **Angles** : en **Feuillure**, le devant et l’arrière se logent dans des feuillures
  au bout des côtés. En **Tourillons**, ils viennent en about entre les côtés, deux
  tourillons par angle. En **Queues d’aronde semi-cachées** (taillées à la CN), les côtés
  sont assemblés à queues d’aronde dans le devant, qui ne montre pas de bois de bout, et
  à queues traversantes dans l’arrière.
- *La façade rapportée* est une pièce à part, plaquée sur ses quatre chants quand les
  façades le sont, et vissée depuis l’intérieur du tiroir.

Une façade qui laisse trop peu de place pour le plus petit tiroir est refusée, avec le
numéro du tiroir. Par exemple, quatre tiroirs progressifs dans un caisson de 720 mm
laissent le plus haut trop bas.

## Portes {#doors}

Mettez **Portes** à 1 ou 2. Un caisson sans cadre n’a pas de montant entre deux portes
où en pendre une troisième. Une porte seule pend du côté que dit **Charnières à** ; une
paire pend à gauche et à droite.

- **Recouvrement** : les portes en recouvrement **Total** couvrent la face, à 1,5 mm de
  ses chants et à 3 mm l’une de l’autre, les mêmes jeux qu’un bloc à tiroirs. En **Demi**
  recouvrement, elles couvrent la moitié des côtés moins 1,5 mm, si bien que deux caissons
  qui partagent un côté laissent 3 mm entre leurs portes. Les portes en mode
  **Encastrée** logent dans le caisson, affleurant sa face, à 2 mm de l’ouverture et l’une de l’autre.
  Les tablettes mobiles reculent alors derrière elles. Une tablette fixe ne peut pas
  reculer dans sa rainure, donc des portes encastrées n’en prennent pas.
- **Porte** : une porte **Pleine** est un panneau, plaqué sur ses quatre chants quand
  les façades le sont. Une porte **Cadre et panneau** a des montants et traverses de
  60 mm, en chêne massif de 20 mm, rainurés 6 × 10 mm le long de leurs chants intérieurs.
  Son panneau de contreplaqué de 6 mm flotte à 3 mm du fond des rainures. Les traverses
  sont débitées avec leurs tenons courts, qui remplissent les rainures des montants.
  *Contre-profil* et *tenon court* diffèrent par la façon dont l’atelier taille
  l’assemblage (un jeu de fers de toupie, ou la scie sur table) ; la liste de débit
  est la même.
- **Panneau** : **Plat, contreplaqué 6 mm** est le panneau ci-dessus.
  **À plate-bande, bois massif 15 mm** est un panneau du chêne du cadre, de même taille,
  dont la face avant est levée sur tout le tour : une languette de 6 mm, qui entre
  dans la rainure, court à plat sur 10 mm depuis le chant, puis un biseau droit d’environ
  13° monte jusqu’au champ plat, à 48 mm du chant. L’arbre du panneau porte une fonction
  *Panel raise*, et sa fiche de débit règle une fraise à plate-bande verticale à la table
  de défonceuse, le panneau sur chant, le dos contre un haut guide, les bouts en premier.
  Le dos reste plat, donc le champ dépasse le cadre de 2 mm. Un panneau massif travaille
  avec les saisons : il flotte à 3 mm du fond de chaque rainure, et **Contrôles**
  prévient quand un panneau large a besoin de plus de jeu
  ([Mouvement du bois](checks.md#wood-movement)).
- *Charnières* : des charnières invisibles à boîtier de 35 mm, 2 sur une porte jusqu’à
  900 mm de haut, 3 jusqu’à 1600, 4 jusqu’à 2000, 5 au-delà. Les deux extrêmes sont à
  100 mm des bouts de la porte, les autres réparties entre elles. Une charnière dont
  l’embase tomberait sur la rainure d’une tablette fixe se décale juste à côté. Chaque
  boîtier est percé à 4 mm du chant de la porte, dans le montant côté charnières d’une
  porte cadre et panneau, et chaque embase est vissée au côté du caisson.

Un caisson a des portes ou des tiroirs, pas les deux.

## Cadres de façade {#face-frames}

Cochez **Cadre de façade** et le caisson reçoit un cadre en bois massif sur sa face,
comme le construit un atelier de meubles à cadre. Le cadre cache les chants des
panneaux, raidit le caisson, et c’est d’après lui que se taillent les portes et les
façades de tiroirs.

- *Les montants*, toute hauteur, 19 mm d’épaisseur, affleurant l’extérieur du côté.
  Chacun dépasse de 3 mm la face intérieure du côté (**Débord intérieur sur les
  côtés**), si bien qu’un tiroir ou le chant d’une porte passe le montant, pas le côté.
  Un montant a donc la largeur de l’épaisseur du côté plus ce débord — 21 mm sur des
  côtés de 18 mm — et n’a pas de largeur à saisir : le cadre est exactement aussi large
  que le caisson, si bien que les caissons se posent côte à côte et qu’un côté fini ne
  montre pas de ressaut. **Montant de rattrapage** élargit de 12 mm le montant gauche ou
  droit, au-delà du côté : le bois que l’on rabote pour suivre un mur qui n’est pas
  droit.
- *Une traverse haute* de 38 mm, affleurant le dessus du caisson, et *une traverse basse*
  de 32 mm, affleurant son pied, toutes deux entre les montants.
- *Une traverse entre deux tiroirs*, 38 mm, et *un montant central* de 50 mm entre une
  paire de portes : une ouverture par porte ou par tiroir. Les ouvertures des tiroirs se
  partagent la hauteur entre les traverses, égales ou progressives.
- **Assemblage du cadre** : chaque bout de traverse, et chaque bout du montant central,
  tient par deux **Vis en poche** de 32 mm percées depuis le dos du cadre, où elles ne
  se voient pas — ou par deux **Tourillons**, ou un **Tenon et mortaise** (un tenon au
  bout de la traverse, de 20 mm ou aussi long que le montant laisse 4 mm de bois derrière
  sa mortaise — 15 mm dans un montant de 21 mm —, si bien que la liste de débit donne la
  traverse plus longue de ses deux tenons qu’elle n’apparaît). Ce sont de vrais assemblages : les fiches de débit
  marquent les trous de poche, le guide de perçage et la nomenclature les listent, et le
  devis chiffre les vis.
- *Sur le caisson*, les montants sont collés et alignés par des lamelles n° 10 dans les
  chants avant des côtés. Les chants que le cadre couvre ne sont pas plaqués.

Les portes et les façades de tiroirs recouvrent le cadre autour de leur ouverture :

- Le recouvrement **Total** couvre le cadre à 1,5 mm de ses bords extérieurs, et la
  moitié d’un montant central ou d’une traverse entre tiroirs moins 1,5 mm, si bien
  qu’une paire de portes ou deux façades sont à 3 mm l’une de l’autre.
- Le recouvrement **Demi** couvre la moitié de chaque montant et traverse moins 1,5 mm :
  le cadre se voit autour de la porte.
- Les portes en mode **Encastrée** logent dans l’ouverture, à 2 mm de chaque bord, leur
  face affleurant celle du cadre.

Les façades de tiroirs sont en recouvrement total. Chaque tiroir roule dans son
ouverture, à 5 mm de la traverse du dessous et avec sa garde de levée sous la traverse
du dessus, et avance à travers le cadre pour que sa façade se ferme sur la face du
cadre. Ses coulisses restent sur les côtés du caisson, l’élément tiroir reculé sur le
tiroir de l’épaisseur du cadre.

Le cadre est en pin au départ. Choisissez son bois dans **Bois du cadre**, et ajoutez au
catalogue de stock les planches que vous achetez — 19 mm d’épaisseur, assez larges pour
chaque pièce — pour que le devis les chiffre ([Stock](stock.md)).

## Exemple complet : une bibliothèque {#example}

Une bibliothèque de 800 mm de large, 900 mm de haut et 300 mm de profondeur, avec deux
tablettes mobiles.

1. **Fichier › Nouveau caisson…**.
2. **Nom** `Bibliothèque`, **Largeur** `800`, **Hauteur** `900`, **Profondeur** `300`,
   **Mobiles** `2`. Laissez le reste tel quel.
3. La liste de débit donne : 2 côtés 900 × 300, un dessous et un dessus 764 × 300, un
   panneau de fond 884 × 784 × 6, deux tablettes 762 × 284, tout en 18 mm sauf le fond.
   Cliquez sur **Créer**.
4. **Fichier › Enregistrer l’assemblage**.

**Atelier › Plan d’ensemble**, **Éclaté**, la dessine avec sa nomenclature — une lettre
par pièce, les huit tourillons et le placage à avoir sur le rouleau (les noms des pièces
restent en anglais) :

![La bibliothèque éclatée, ses pièces repérées de A à F, avec la nomenclature](docs/img/fr/cabinet-assembly-drawing.svg)

[Documents d’atelier](shop.md#example) imprime ses fiches de débit et la calepine sur
des panneaux, [CNC : outils et G-code](cnc.md#example) usine son côté gauche, et
[La notice de montage](assembly-guide.md#example) la monte.

## Changer les dimensions {#change}

Le générateur pilote les dimensions hors tout : pour élargir la bibliothèque, faites un
nouveau caisson à la nouvelle largeur, et chaque rainure, perçage, assemblage et
contrainte est recalculé pour elle. Une fois créé, le caisson se modifie comme tout
assemblage — ajouter une pièce, un assemblage, une charnière — mais ces changements
appartiennent à cet assemblage, et un nouveau caisson repart de la boîte de dialogue.

## Pas encore générés {#not-yet}

Le générateur fait le caisson, bas, haut, colonne ou bibliothèque, avec ses tiroirs ou
ses portes, son cadre de façade, un socle en retrait et des fixations murales ; toute
une cuisine de caissons est l’affaire de [la cuisine](kitchen.md). Posez d’autres ferrures avec
**Quincaillerie** ([Assemblages](joinery.md#hardware)).

## Pages liées {#related}

- [Assembler les pièces](assemblies.md) : contraintes, déplacements, vue éclatée,
  interférences.
- [Assemblages](joinery.md) : les assemblages qu’utilise le générateur, et les autres.
- [Exemples](examples.md#cabinet) : le caisson par défaut dont sont tirées les images du
  guide.
