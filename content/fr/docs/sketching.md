---
title: "Esquisser"
weight: 3
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Les outils de tracé, le magnétisme, les cotes et les modifications."
source: "docs/user/fr/sketching.md"
---
Chaque planche commence par une esquisse : un contour plat, tracé sur un plan ou sur une
face de la pièce, qu’une fonction transforme ensuite en bois. Cette page présente le
démarrage d’une esquisse, chaque outil de tracé, le magnétisme, les cotes et les outils
qui modifient ce que vous avez tracé.

## Commencer ou rouvrir une esquisse {#start}

- **Nouvelle esquisse** (`S`, dans les onglets **Esquisse** et **Forme**) demande où
  tracer : sur le plan **Dessus (XY)**, **Face (XZ)** ou **Côté (YZ)**, ou sur la face plane
  choisie dans la vue. Le dessus, c’est une planche posée à plat. Une esquisse sur une face
  suit cette face quand les étapes d’avant changent.
- **Éditer l’esquisse** rouvre une esquisse déjà tracée : celle qui est sélectionnée dans
  l’arbre, ou celle qui a fait une face choisie — un clic droit sur la face d’une planche,
  puis **Éditer l’esquisse**, retrouve l’esquisse dont elle vient. Un double-clic sur une
  esquisse dans l’arbre fait de même.
- **Terminer** (épinglé à droite) la ferme et ramène à l’onglet d’où vous veniez.
  `Échap` aussi, une fois qu’aucun outil n’est choisi.

Tant qu’une esquisse est ouverte, seuls ses outils fonctionnent ; les autres disent
« Terminez d’abord l’esquisse ».

La vue s’ouvre en face du plan de l’esquisse. Le bouton gauche est aux outils, alors
faites glisser avec le bouton du milieu pour tourner la vue et regarder autour de la
pièce, et avec le bouton droit, ou `Maj` et le bouton du milieu, pour la déplacer. Les
boutons de vue en bas à gauche, ou `0` à `6`, la tournent vers une vue standard, et `Z`
la remet en face du plan et la cadre.

![Une esquisse ouverte : les outils de tracé dans l’onglet Esquisse, Cote choisie](docs/img/fr/sketching-open.png)

## Outils de tracé {#draw}

Choisissez un outil, puis cliquez sur le plan d’esquisse. Un outil reste choisi après avoir
tracé, car on trace souvent plusieurs fois la même forme ; `Échap` le repose. Les clics
tombent sur des millimètres ronds (ou sur des seizièmes de pouce dans une pièce affichée
en pouces) : une forme tracée à l’œil a quand même des dimensions qu’on peut débiter.

| Outil | Touche | Comment tracer |
|---|---|---|
| **Ligne** | `L` | cliquez les deux bouts, ou appuyez sur l’un et faites glisser jusqu’à l’autre |
| **Polyligne** | | cliquez point après point ; recliquez le premier point pour fermer le contour, ou `Entrée`/`Échap` pour le laisser ouvert |
| **Rectangle** | `R` | cliquez deux coins opposés, ou faites glisser de l’un à l’autre |
| **Cercle** | `C` | cliquez le centre, puis un point du cercle, ou faites glisser |
| **Arc** | `A` | cliquez le centre, puis le début (qui fixe le rayon), puis la fin ; il tourne dans le sens où vous bougez |
| **Ellipse** | | cliquez le centre, puis l’extrémité du grand axe (qui fixe sa longueur et son orientation), puis sa largeur — voir [Ellipses et splines](#curves) |
| **Spline** | | cliquez les points par lesquels passe la courbe ; recliquez le premier point pour la fermer en boucle lisse, ou `Entrée`/`Échap` pour la laisser ouverte — voir [Ellipses et splines](#curves) |
| **Polygone** | | cliquez le centre, puis un sommet ; choisissez la forme par la flèche du bouton (du triangle au dodécagone) ou tapez `3` à `9` pour le nombre de côtés (six au départ). Il reste régulier : tiré par un sommet, il grandit et tourne ; cotez un côté et tous suivent |
| **Point** | `P` | un clic par point : les points marquent où seront percés les trous et ne font jamais partie du contour |
| **Texte** | | cliquez là où la ligne de base doit se trouver, et tapez les mots — voir [Texte](#text) |

Un contour fermé — un rectangle, un cercle, une polyligne fermée — est ce qu’il faut à
l’extrusion et aux enlèvements. Les cercles à l’intérieur d’un contour deviennent des trous
à travers la planche.

## Ellipses et splines {#curves}

Une **Ellipse**, c’est un plateau de table ovale ou le cadre d’un miroir. Sa taille, ce
sont ses deux rayons — la moitié de son grand axe et celle du petit — et son orientation, en
degrés depuis le `x` de l’esquisse. Choisissez-la avec **Sélection** : le panneau de droite
les montre tous, à taper exactement ; tirez son centre pour la déplacer. Pour un arc
d’ellipse — le bout en demi-ovale d’un dessus de banc — tracez l’ellipse entière et
**Ajuster** la partie en trop contre une ligne qui la traverse.

Une **Spline** est une courbe lisse par les points que vous cliquez : le bas cintré d’une
ceinture, un pied cambré, une tête de lit. Ce sont les points que l’esquisse garde. Tirez
l’un d’eux et la courbe est refaite par lui ; choisissez la spline et le panneau liste
chaque point, à taper exactement. Une spline commencée ou finie au bout d’une ligne ferme
le contour à cet endroit comme n’importe quel coin.

Pour que la courbe quitte une traverse droite ou un arc sans cassure, choisissez la spline
et la ligne (ou l’arc) qu’elle prolonge avec **Sélection** (`Ctrl`+clic sur la seconde), puis
**Tangente** dans le groupe **Contraindre**. La spline quitte alors toujours ce bout dans
le prolongement de la ligne, où que vous tiriez l’une ou l’autre.

Ce que font les autres outils des courbes :

- **Ajuster** coupe une ellipse en arc d’ellipse, et coupe une ligne ou un arc exactement
  là où il croise une ellipse ou une spline. Une spline elle-même ne s’ajuste ni ne se
  prolonge : modelez-la par ses points.
- **Décaler** et **Congé** ne travaillent que sur les lignes, les arcs et les cercles, et
  le disent quand on leur donne une courbe.
- **Cote** ignore les ellipses et les splines : une ellipse se règle et se place par son
  centre, ses rayons et son orientation, tapés dans le panneau, et une spline par ses points.
- L’extrusion, les enlèvements et la révolution construisent la vraie courbe. Pour la
  défonceuse, le G-code et les sorties de gabarit la suivent par des arcs qui ne s’en
  écartent jamais de plus de 0,01 mm.

## Texte {#text}

Des mots à sculpter ou à découper : un nom sur une boîte, une enseigne, une date sous un
tiroir.

1. Dans une esquisse sur la face, choisissez **Texte** et cliquez là où la ligne doit se
   trouver.
2. Tapez le **Texte**, choisissez une **Police** — toute police TrueType ou OpenType installée
   sur cet ordinateur — en **Gras** ou en **Italique** si vous le voulez, et la **Hauteur
   d’une capitale** : des lettres de 25 mm sont des capitales de 25 mm de haut.
3. **Position** dit quel point de la ligne est sur le clic : son bout gauche, son milieu ou
   son bout droit. **Angle (degrés)** la tourne autour de ce point.

Chaque lettre est une forme fermée de l’esquisse, ses trous compris — un O est un contour et
un trou, un B un contour et deux — donc la **Sculpture en V** les taille, et une poche ou une
extrusion les prend comme toute autre forme.

Cliquez sur des lettres avec **Texte** toujours choisi pour les modifier ; **Supprimer ce
texte** les enlève. Le fichier garde la forme des lettres, pas seulement le nom de la police :
la pièce s’ouvre et s’usine pareil sur un ordinateur sans la police. Là, le texte se déplace,
tourne, change de taille et de position ; d’autres mots ou une autre police demandent une
police installée.

## Magnétisme et alignements {#snap}

En bougeant, le curseur s’accroche à ce qui est déjà là, et la barre d’état le nomme :

- **Origine** : l’origine de la pièce, dans toute esquisse. Voir [L’origine](#origin).
- **Coin**, **Milieu** et **Centre** de ce que contient l’esquisse et de la face où elle est
  tracée, signalés par un anneau.
- **Sur la ligne**, **Sur le cercle**, **Sur l’arête** : un point d’une ligne ou d’un cercle
  de l’esquisse, ou d’une arête de la pièce, quand aucun coin n’est proche.
- *Alignements* : touchez un coin ou un centre, puis éloignez-vous d’équerre aux axes de
  l’esquisse. Un trait pointillé montre que vous êtes « aligné » avec lui : un trou tombe
  en face d’un coin sans taper de nombre. Deux alignements se croisent là où vous voulez
  le point.
- *Angles* : en traçant une **Ligne** ou le segment suivant d’une **Polyligne**, la
  ligne s’accroche à chaque 15° — 0°, 15°, 30°, 45°, 60°, 75°, 90° et ainsi de suite — et
  l’angle est écrit à côté du curseur. Sur une polyligne, elle s’accroche aussi à chaque
  tour de 15° par rapport au segment d’avant, donné comme l’angle que les deux font au
  coin : *90° au coin* pour un coin d’équerre. La longueur le long de la ligne
  tombe toujours sur des millimètres entiers. Écartez-vous de la ligne, ou maintenez
  `Alt`, pour tout autre angle ; un coin ou un centre proche du curseur l’emporte sur un
  angle.

Maintenez `Alt` pour tracer librement le temps d’un mouvement. La distance d’accroche est
le **Rayon d’accroche** de **Fichier › Préférences…**, où le magnétisme peut aussi être
désactivé.

## Cotes {#dimension}

Une dimension tracée est approximative ; une cote la rend exacte et la garde.

1. Choisissez **Cote** (`D`).
2. Cliquez une ligne pour fixer sa longueur, ou un cercle pour fixer son diamètre. Un petit
   champ s’ouvre sous le pointeur avec sa taille actuelle.
3. Tapez la cote et appuyez sur `Entrée`. `Échap` laisse tout comme avant.

La cote peut être tapée dans l’une ou l’autre unité, en fraction, ou comme une expression
des [paramètres](parameters.md) de la pièce : `epaisseur * 2`. Ce qui est coté est écrit à
côté tant que l’esquisse est ouverte. Recliquer une ligne cotée change sa cote.

Quand une forme reçoit une nouvelle cote, elle grandit autour de son milieu, et tout ce
qui y est joint suit. Une cote que le reste de l’esquisse ne peut pas accepter — un dessus
de 500 sur un bas tenu à 600 — est refusée avec la raison, qui nomme les cotes en cause,
et le champ reste ouvert pour retaper.

### Entre deux éléments {#dimension-pair}

Avec **Cote** choisie, cliquez un élément, puis un second : woodCAM fixe la distance entre
les deux.

- Deux lignes parallèles : leur *écartement*. Deux lignes qui se rencontrent : l’*angle*
  entre elles.
- Un point et une ligne : la distance à la ligne. Deux points, ou un point et un cercle : la
  distance entre eux.
- Entre deux points, ou un point et un cercle, il y a trois distances : après le second
  clic, la cote suit le pointeur avant que vous la placiez. Au-dessus ou au-dessous des
  deux, c’est la distance horizontale, à côté, la verticale, ailleurs, la distance en
  droite ligne. Cliquez pour la placer et tapez sa valeur — comme un trou placé à 37 mm
  d’un chant. Maintenez `H` ou `V` pour la garder horizontale ou verticale où que soit le
  pointeur.
- Un cercle est mesuré depuis son centre. Maintenez `Ctrl` au second clic pour mesurer
  depuis son bord. Deux cercles, c’est l’inverse : de bord à bord, l’écart entre eux, sauf
  si `Ctrl` est maintenu pour mesurer de centre à centre.
- `Maj`+clic choisit un élément sans ouvrir d’abord son propre champ de cote. Un point n’a
  pas de taille : un clic sur un point le choisit toujours, simplement.

Un écartement entre deux lignes les tient parallèles ensuite, pour qu’il reste un
écartement.

### Depuis une esquisse au-dessus {#dimension-reference}

Tant que **Cote** est choisie, les esquisses placées au-dessus de celle-ci dans l’arbre
sont tracées en gris sur son plan. Leurs lignes, leurs points et leurs cercles peuvent être
l’un ou l’autre élément d’une cote entre deux : choisissez le chant avant de l’esquisse du
panneau, puis votre point, et tapez 37 pour placer le point à 37 mm de ce chant.

woodCAM ajoute le chant à votre esquisse comme *référence*, tracée en tirets comme la
géométrie de construction, et la garde là où l’autre esquisse la place. Rétrécissez le
panneau : le chant bouge, et votre point avec lui. Une référence ne se cote pas, ne se
déplace pas et ne se coupe pas ici, car elle appartient à sa propre esquisse : modifiez-la
là-bas. Une cote qui la contredit est refusée.

Une ligne d’une esquisse sur un plan perpendiculaire à celui-ci arrive comme une ligne,
partout où elle a une longueur sur ce plan. Un cercle ne se reprend que d’un plan
parallèle. Si l’entité reprise est supprimée, ou si son esquisse passe sous celle-ci,
cette esquisse échoue et dit pourquoi. Supprimez la référence pour la réparer.

### L’origine {#origin}

Toute esquisse ouverte montre l’origine de la pièce : un petit repère là où est son 0, 0,
traversé par les deux axes de la pièce qui y passent, de leurs couleurs habituelles :
X en rouge, Y en vert, Z en bleu. C’est le même
point dans toutes les esquisses de la pièce, sur un plan de base comme sur une face :
c’est donc la référence que deux esquisses peuvent partager sans que l’une nomme l’autre.
Placez les trous d’une esquisse et le contour d’une autre depuis l’origine, et ils
tombent en face.

- En traçant, le curseur s’y accroche sous le nom **Origine**.
- Avec **Cote**, l’origine et chacun des axes peuvent être l’un des deux éléments d’une
  cote : cliquez l’origine, puis votre point, et tapez la distance ; ou cliquez l’axe Y
  et une ligne pour fixer à quelle distance la ligne s’en tient.
- Avec **Sélection**, l’origine peut être le premier ou le second point d’un
  [alignement](#align) : un centre de trou de niveau avec l’origine, par exemple.

La première fois qu’une cote ou un alignement s’en sert, woodCAM l’ajoute à l’esquisse
comme une référence, comme pour l’arête d’une esquisse au-dessus : elle ne bouge jamais,
ne se cote ni ne se déplace, et une cote qui la voudrait ailleurs est refusée. Annuler
la retire avec la cote.

Ce que vous tracez sur l’origine y reste : un point, un bout de ligne, le centre d’un
cercle ou le coin d’un rectangle posé dessus ne peut pas en être tiré, pas plus qu’une
ligne entière dont un bout y est, et un glissement ailleurs qui l’en écarterait s’arrête.
Au survol, la barre d’état dit *Fixé sur l’origine*. Pour le déplacer malgré tout,
tapez ses coordonnées dans le panneau.

## Ce qui tient une esquisse {#constraints}

Une esquisse garde la forme tracée. Quand vous ajoutez une cote, les bouts qui se
touchent restent joints et les lignes tracées selon un axe le restent : un rectangle qui
reçoit une nouvelle largeur reste un rectangle. Les entités copiées par symétrie restent
symétriques de leurs originaux, et deux lignes qui ont un écartement restent parallèles.

Si une modification plus tard met les cotes en désaccord, l’esquisse garde sa dernière
forme valable et dit quelles cotes se contredisent. Changez ou supprimez l’une d’elles
pour régler le conflit.

### Aligner deux points {#align}

Deux points peuvent être tenus de niveau, ou l’un au-dessus de l’autre, sans cote entre
eux : deux centres de trous sur une même ligne, un taquet de niveau avec le bout d’une
traverse.

1. Avec **Sélection**, cliquez le premier point : l’extrémité d’une ligne (là où deux
   lignes se rejoignent), le centre d’un cercle, un point d’esquisse ou
   l’[origine](#origin). Tout près de lui,
   c’est le point qui est choisi plutôt que la ligne ou le cercle.
2. `Ctrl`+clic sur le second.
3. Une petite barre apparaît à côté : **Aligner de niveau** les met à la même hauteur,
   **Aligner d’aplomb** l’un au-dessus de l’autre. Les mêmes commandes sont dans le groupe
   **Contraindre** et dans `Ctrl K`.

Le second point vient sur le premier, avec ce qui lui est joint, et ils restent alignés
au fil des modifications. Là où deux lignes ne font que se croiser, loin de leurs
extrémités, il n’y a pas de point à choisir : ajoutez-y un point, ou faites-y finir les
lignes.

## Choisir, déplacer, supprimer {#select}

Sans outil choisi, le pointeur sélectionne (**Sélection**, dans le groupe **Modifier**) :

- Cliquez une ligne, un cercle, un point ou une cote pour le choisir ; `Ctrl`+clic (ou
  `Maj`+clic) ajoute ou retire, un simple clic recommence le choix. Tirez un cadre pour choisir tout ce qui est entièrement dedans.
- Double-cliquez une cote pour changer sa valeur : le champ s’ouvre dessus, comme avec
  l’outil **Cote**. `Entrée` la fixe, `Échap` la laisse telle quelle.
- Faites glisser la valeur d’une cote pour l’écarter de ce qu’elle cache : une distance
  glisse d’équerre à ce qu’elle mesure, avec ses lignes d’attache, l’arc d’un angle
  grandit ou rétrécit, et la longueur d’une ligne, une fois sortie de la ligne, se dessine
  en cote à côté. Elle reste où vous l’avez mise quand l’esquisse change, et s’enregistre
  avec la pièce. Reposez-la sur sa place d’origine pour l’y remettre ; `Échap` la laisse
  où elle était.
- `Suppr` (ou **Supprimer** dans le ruban) retire ce qui est choisi, avec les cotes et les
  relations qui le concernent.
- Faites glisser ce qui est tracé pour le déplacer : un coin, un bout de ligne ou un centre
  suit le curseur, une ligne tenue loin de ses bouts se déplace entière, le bord d’un
  cercle fixe son rayon. Les cotes tiennent pendant le glissement, qui s’arrête là où l’une
  casserait. `Échap` remet en place. Ce qui est sur l’[origine](#origin) y reste.
- Avec une seule ligne, un point ou un cercle choisi, le panneau de droite montre où il
  est — les bouts d’une ligne, les `x` et `y` d’un point, le centre et le diamètre d’un
  cercle. Tapez des valeurs exactes (ou des expressions) et appliquez : le reste suit.

Une ellipse se tire par son centre et une spline par n’importe lequel de ses points. Les arcs —
de cercle ou d’ellipse — ne peuvent pas encore être déplacés ni placés par saisie.

## Outils de modification {#modify}

| Outil | Touche | Ce qu’il fait |
|---|---|---|
| **Ajuster** | `T` | cliquez le tronçon d’une ligne, d’un arc ou d’un cercle à couper entre les entités qui le croisent — ou tout entier si rien ne le croise ; cliquez un point pour le supprimer |
| **Prolonger** | `E` | cliquez près du bout d’une ligne ou d’un arc pour l’allonger jusqu’à l’entité suivante |
| **Décaler** | `O` | cliquez une ligne, un arc ou un cercle, puis le côté, tapez la distance et `Entrée` : toute la chaîne dont il fait partie est copiée — un cadre dans un panneau, l’intérieur d’une boîte. Les ellipses et les splines ne se décalent pas |
| **Congé** | `F` | cliquez près d’un coin où deux lignes se rencontrent, tapez le rayon et `Entrée` : le coin est arrondi par un arc tangent |
| **Construction** | | cliquez une entité pour la passer en géométrie de construction — en tirets, hors du contour, toujours là pour l’accroche et les cotes — ou l’inverse |
| **Symétrie** | | cliquez la ligne d’axe (d’habitude un axe de construction), cliquez les entités à copier, puis `Entrée` |

## Exemple : une console d’étagère {#bracket}

1. **Nouvelle esquisse** sur le plan **Face (XZ)**.
2. **Polyligne** : cliquez `0,0`, `40,0`, `40,160`, `200,160`, `200,200`, `0,200`, puis de
   nouveau le premier point pour fermer le contour.
3. **Cote** : cliquez la ligne du haut et tapez `220`. Le contour grandit autour de son
   milieu.
4. **Congé** (groupe **Modifier**) : cliquez près du coin intérieur, tapez `60`, `Entrée`.
5. **Terminer**, sélectionnez l’esquisse dans l’arbre, et faites-en une **Extrusion** de
   `18` (voir [Fonctions](features.md#extrude)).

![Le plan de la console : son contour au coin intérieur arrondi, 220 × 200 × 18 mm](docs/img/fr/sketching-bracket.svg)

## Dépannage {#troubleshooting}

### Un profil qui n’est pas fermé {#profile-open}

Une extrusion, un enlèvement ou une poche demande un contour fermé. Quand elle échoue à
cause de son esquisse, la raison dit où regarder, dans les coordonnées de l’esquisse :

- *le profil est ouvert en* un point : deux extrémités ne s’y rejoignent pas. Ouvrez
  l’esquisse et faites glisser une extrémité sur l’autre jusqu’à ce qu’elle s’accroche,
  ou tracez la ligne qui manque.
- *arêtes se rejoignent en* un point : trois lignes ou plus se rejoignent à un même coin.
  Ajustez celle de trop.
- *le profil se croise*, ou deux contours se croisent : ajustez les lignes qui se croisent
  pour que chaque contour soit une seule boucle.
- *une ligne ou un arc de l’esquisse n’a pas de longueur* : supprimez la minuscule ligne
  laissée par un double clic.

Les lignes de construction ne font pas partie du contour : un contour fermé tracé en
partie en lignes de construction est ouvert.

### Des cotes qui ne peuvent pas toutes tenir {#sketch-conflict}

*Ces cotes ne peuvent pas toutes tenir à la fois* nomme celles qui s’opposent : deux
tailles en désaccord, ou une cote sur ce que les autres fixent déjà. Supprimez ou changez
l’une d’elles. Quand un glissement s’arrête avant, c’est qu’une cote retient ce que vous
faites glisser ; son nom est dans la barre d’état.

## Pages liées {#related}

- [Votre première pièce](first-part.md) : une esquisse devenue un côté de caisson rainuré.
- [Fonctions](features.md) : ce que devient une esquisse.
- [Paramètres](parameters.md) : des cotes qui suivent une valeur nommée.
