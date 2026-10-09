---
title: "La notice de montage"
weight: 28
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
- où coller et combien de temps serrer, ou « sans colle » ;
- les problèmes : un assemblage en échec est nommé à son étape, et le reste de la notice
  sort quand même.

Une étape qui contrôle au lieu d’ajouter — « Vérifier l’équerrage : mesurer les deux
diagonales » — vient une fois le caisson fermé, pendant que la colle permet encore de
rectifier.

Une pièce qu’aucune contrainte ne tient mais qui est fixée là où elle repose — une
tablette sur ses taquets — se pose à la dernière étape, une fois debout ce qui la porte.

**Montrer l’étape en** : **Illustration**, l’étape dessinée comme dans une notice
imprimée, ou **3D**, l’assemblage dans la vue tel qu’il est après l’étape, la nouvelle
pièce choisie, à tourner et zoomer à la souris (`3`).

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

L’étape 1 pose le côté gauche. Puis le dessus et le dessous y sont collés et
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
