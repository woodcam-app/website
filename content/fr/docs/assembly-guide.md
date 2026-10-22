---
title: "La notice de montage"
weight: 39
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Les étapes illustrées pour l’établi, et le livret à imprimer."
source: "docs/user/fr/assembly-guide.md"
---
**Atelier › Notice de montage**, dans la fenêtre d’assemblage, fait de l’assemblage la
notice qui accompagne un meuble en kit : le contenu du carton, puis une image par étape,
la nouvelle pièce en trait fort avec une flèche, la colle et les fixations montrées là où
elles vont. Elle est écrite d’après les contraintes et les assemblages, jamais tapée, et
suit donc chaque changement du meuble.

## Ouvrir la notice {#open}

Cliquez sur **Notice de montage** dans l’onglet **Atelier**. Un grand assemblage prend un
moment à dessiner ; vous pouvez fermer le panneau et revenir. Les pages sont :

1. l’**Inventaire**, sur une feuille A4 ou plus ;
2. une page par étape, dans l’ordre de la liste **Étapes de montage**.

**‹ Précédente** et **Suivante ›**, ou `←` et `→`, tournent les pages ; la liste des pages
saute à l’une d’elles. Glissez pour déplacer la page, molette ou `+` et `−` pour zoomer,
`0` pour l’ajuster, et cliquez sur un détail rond pour l’agrandir.

## L’inventaire {#inventory}

Chaque pièce avec sa lettre — A, B, C, comme dans la nomenclature — avec une image, le
nombre et sa dimension finie, dans les unités où la pièce est enregistrée ; chaque quincaillerie dessinée en grandeur réelle avec son
nombre ; et les outils que demandent les étapes, colle et serre-joints compris. Vérifiez
que tout est là avant l’étape 1.

## Les étapes {#steps}

Chaque étape dit quoi ajouter et comment c’est tenu : « Étape 2 : Assembler Top à Left
side par des tourillons (2 tourillons Ø8×30 mm « Left side to top ») ». Sous la phrase :

- comment poser l’ouvrage, et **À deux pour cette étape.** quand ce qui s’ajoute pèse
  25 kg ou plus ou mesure 1,8 m ou plus ;
- où coller et combien de temps serrer, ou « sans colle » — et, une fois par sorte
  d’assemblage, quelles faces encoller : les parois de la mortaise et les joues du tenon,
  pas son bois de bout ni le renfort ; les parois de chaque trou et chaque tourillon ;
  chaque rainure de lamelle et chaque lamelle ; puis essuyer le surplus de colle avant
  qu’il fasse peau ;
- combien de serre-joints, dans quel sens ils tirent et à quelle ouverture — l’ouvrage
  plus une cale sous chaque mâchoire — et des cales pour répartir la pression et protéger
  le bois ;
- les problèmes : un assemblage en échec est nommé à son étape, et le reste de la notice
  sort quand même.

Une notice qui colle quoi que ce soit commence par un *montage à blanc* : assembler sans
colle tout ce qu’une étape suivante colle ; vérifier que chaque assemblage ferme et que
l’ouvrage est d’équerre et à plat ; marquer les pièces d’un triangle tracé à cheval sur les
assemblages, pour que chacune retrouve sa place ; préparer serre-joints et cales ; puis
tout démonter. Une notice sans colle n’en a pas.

Une étape qui contrôle au lieu d’ajouter — « Vérifier l’équerrage : mesurer les deux
diagonales » — vient une fois un collage fermé, pendant que la colle permet encore de
rectifier, et donne la longueur que doivent mesurer les deux diagonales : sur la face d’un
ouvrage plat (un cadre, une porte), ou sur le dessus et la face avant d’un volume (un
caisson, un piètement de table), en vérifiant qu’il ne bascule pas sur une surface plane.
L’illustration trace les diagonales sur cette face.

Une pièce qu’aucune contrainte ne tient mais qui est fixée là où elle repose — une
tablette sur ses taquets — se pose à la dernière étape, une fois debout ce qui la porte.

Ce qui pend sur des charnières ou des coulisses — une porte, un tiroir — se pose une fois
le caisson monté et son fond en place, pour ne jamais masquer un panneau encore à poser.
Un caisson de tiroir est monté à part d’abord, puis glissé en place, et sa façade vissée
juste après.

**Montrer l’étape en** : **Illustration**, l’étape dessinée comme dans une notice
imprimée, ou **3D**, l’assemblage dans la vue tel qu’il est après l’étape, la nouvelle
pièce choisie, à tourner et zoomer à la souris (`3`).

Quand la nouvelle pièce est petite à côté de ce qui la reçoit — un boulon dans un
plateau, un tasseau sur une longue traverse — l’illustration garde le meuble entier à
gauche, avec un cercle là où va la pièce, et dessine à droite un détail rond, agrandi, de
la pièce et de son assemblage. Le détail montre toujours la pièce entière, sortie de son
trou avec une flèche, même quand rien n’y est contraint : son sens d’entrée se lit à sa
forme et au côté par lequel elle sort librement. Une vis posée par-dessous est vue de
dessous.

## Changer l’ordre, fusionner des étapes {#order}

Les étapes viennent dans l’ordre que woodCAM prévoit, mais cet ordre est à vous. Ce que
vous changez est enregistré avec l’assemblage, et le plan, la notice et son livret le
suivent.

- Pour déplacer une étape, faites-la glisser à sa nouvelle place dans la liste des étapes
  à côté de la vue, ou dans la liste des pages de la notice. **Monter** et **Descendre**
  sont aussi dans son menu du clic droit.
- Pour fusionner des étapes, choisissez-en plusieurs avec `Ctrl`-clic (ou `Maj`-clic
  pour une suite) dans l’une ou l’autre liste, puis clic droit sur l’une d’elles et
  **Fusionner les étapes** (aussi dans la recherche de commandes, `Ctrl K`). L’étape
  fusionnée prend la place de la première, pose toutes ses pièces sur une seule
  illustration avec une seule case à cocher, et nomme chaque pièce — « (×10) » quand
  c’est dix fois la même pièce, comme un fichier importé dix fois.
- **Défusionner**, dans le menu du clic droit d’une étape fusionnée, la sépare de nouveau.
- **Revenir à l’ordre automatique** remet chaque étape là où woodCAM l’avait prévue et
  défait toutes les fusions.

Chaque changement s’annule d’un seul **Annuler**.

Une étape vient toujours après ce à quoi elle se fixe. Pendant le glissé, les places où
elle ne peut pas aller sont grisées, et l’infobulle dit pourquoi : « Il faut d’abord
l’étape 3 : Left side » quand elle viendrait avant la pièce sur laquelle elle se pose,
« L’étape 5 : Shelf en a besoin avant » quand une étape suivante se pose sur elle. Des
étapes qui s’emboîtent l’une dans l’autre ne se fusionnent pas non plus. Les étapes d’un
sous-ensemble — un tiroir monté à part — ne bougent qu’entre elles.

Si vous changez ensuite une contrainte de sorte qu’un ordre enregistré ne tient plus, les
étapes concernées reviennent à l’ordre prévu et une note sous les étapes dit lesquelles
et pourquoi ; le reste de votre ordre est gardé.

## Collage ou montage à blanc {#glue}

Qu’une étape dise de coller dépend, du plus fort au plus faible :

1. d’une ferrure démontable — charnière, coulisse, excentrique, vis confirmat, taquet :
   pas de colle, il faut que ça se démonte ou que ça bouge ;
2. du **Collage au montage** de l’assemblage ([Assemblages](joinery.md#glue)) : **Jamais
   de colle**, puis **Montage à blanc, sans colle**, puis **Coller** ;
3. sinon tout assemblage est collé, sauf un panneau dans une rainure, qui flotte pour
   pouvoir travailler avec les saisons.

Seules les faces en contact sont collées, et l’étape dit combien de temps serrer :
30 minutes dans les serre-joints, 24 heures avant de charger l’assemblage (colle vinylique).

## À l’établi {#bench}

Cochez **Fait** (`Espace`) à la fin de chaque étape ; la notice compte « 3 sur 6
faites ». Les coches sont gardées pour ce fichier d’assemblage : vous pouvez fermer
woodCAM et reprendre demain.

## Une table générée {#table}

Une table du [générateur de tables](table.md) se monte comme un menuisier la monte, parce
que le générateur le dit (ses *étapes de construction*, enregistrées avec l’assemblage) :

1. le montage à blanc de tout le piètement ;
2. chaque cadre de bout — ses deux pieds, la ceinture de bout et la traverse basse de bout —
   collé en une étape, faite ×2, et son équerrage vérifié sur sa face ;
3. les deux cadres réunis par les ceintures et traverses longues, à deux pour les tenir,
   puis l’équerrage du piètement vérifié sur le dessus et la face avant, et qu’il ne
   bascule pas ;
4. le plateau posé face contre une couverture, le piètement posé dessus à l’envers et
   centré d’après son débord, tous les taquets en une étape — sur les ceintures longues
   avec du jeu par rapport à la ceinture et au fond de la rainure, sur les ceintures de
   bout libres de glisser dans la rainure —, un avant-trou percé à travers chaque taquet
   et les vis serrées sans forcer ; puis la table remise sur ses pieds.

## L’imprimer {#booklet}

- **Enregistrer en PDF** écrit le livret : une couverture avec le meuble fini,
  l’inventaire, deux étapes par page A4, chaque page numérotée. Imprimez-le pour l’établi
  ou joignez-le à un kit.
- **Étapes en SVG** écrit un fichier par étape dans un dossier au choix, nommés pour se
  trier dans l’ordre : pour une page web, ou votre propre mise en page.

## Exemple complet : la bibliothèque {#example}

La bibliothèque du [générateur de caissons](cabinet.md#example) : **Atelier › Notice de
montage**. Son inventaire, ce sont les six pièces A à F, les huit tourillons et les outils :

![L’inventaire de la bibliothèque : les pièces A à F et leurs dimensions, huit tourillons, colle, serre-joints, maillet et mètre](docs/img/fr/assembly-guide-inventory.svg)

L’étape 1 est le montage à blanc. L’étape 2 pose le côté gauche. Puis le dessus et le dessous y sont collés et
tourillonnés, le côté droit vient ensuite, l’équerrage est vérifié, et le panneau de fond
glisse dans ses rainures sans colle. Les deux tablettes viennent en dernier : les tablettes sur taquets n’ont pas
de contrainte, seul leur poids les tient, la notice les pose donc sur leurs taquets une
fois les deux côtés debout. Les premières étapes du caisson par défaut sont dessinées
dans [Exemples](examples.md#steps).

## Pages liées {#related}

- [Assembler les pièces](assemblies.md#steps) : les contraintes d’où sont écrites les
  étapes.
- [Assemblages](joinery.md) : assemblages, collage et quincaillerie.
- [Documents d’atelier](shop.md#assembly-drawing) : le plan d’ensemble, avec les mêmes
  lettres.
