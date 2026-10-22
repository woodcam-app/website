---
title: "Étiquettes de pièces"
weight: 31
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Une étiquette pour chaque pièce, avec ses dimensions, ses chants, son panneau et un QR code, sur rouleau thermique ou planches Avery."
source: "docs/user/fr/labels.md"
---
**Atelier › Étiquettes** imprime une étiquette pour chaque pièce débitée : ce qu’elle est,
ses dimensions et son matériau, le sens de son fil, ses chants plaqués, le panneau dont
elle sort et où elle va ensuite, avec un QR code qui renvoie à la pièce. Collées sur chaque
pièce à la sortie de la scie ou de la défonceuse, les étiquettes gardent triée une pile de
rectangles qui se ressemblent tous, jusqu’au montage.

## Imprimer les étiquettes {#print}

Cliquez sur **Étiquettes** dans l’onglet **Atelier**, à côté de **Plan de débit**, ou
trouvez-la avec `Ctrl K`. Dans la fenêtre de la pièce, elle imprime l’étiquette de la
pièce ; dans l’assemblage, une étiquette pour *chaque pièce* qu’il place — deux côtés qui
sont une même pièce font deux étiquettes, « 1 sur 2 » et « 2 sur 2 » — sans rien choisir.

woodCAM demande quelles étiquettes sont dans l’imprimante, puis où enregistrer le PDF :

- **Rouleau thermique, 100 × 50 mm** : une étiquette par page, chaque page exactement à la
  taille de l’étiquette, pour une imprimante d’étiquettes.
- **Avery L7160, A4 (21 par planche)** : étiquettes de 63,5 × 38,1 mm, trois en largeur et
  sept en hauteur, placées sur les prédécoupes Avery. La dernière planche reste en partie
  vierge, prête à repasser dans le bac.

Imprimez le PDF à *100 %* (taille réelle), jamais *ajusté à la page* : une imprimante qui
réduit la planche décale chaque étiquette hors de sa prédécoupe. Le support choisi est
proposé en premier la fois suivante.

## Ce que dit une étiquette {#label}

![Une étiquette sur le rouleau thermique : le côté gauche de la bibliothèque](docs/img/fr/labels-roll.svg)

À gauche, du plus grand au plus petit :

- la *lettre* de la pièce et son nom — la lettre que lui donnent la
  [notice de montage](assembly-guide.md) et la nomenclature ;
- ses *cotes finies*, longueur × largeur × épaisseur, telles que les donne la liste de
  débit : ses dimensions une fois les chants plaqués ;
- son *matériau* ;
- le *panneau* sur lequel elle est imbriquée, *Panneau 2/3*, et quelle pièce sur combien ;
- *D’abord* : le poste où elle va une fois débitée — la *plaqueuse de chants* pour une
  pièce plaquée, puisque ses trous se mesurent depuis les chants plaqués ; sinon le premier
  de la scie sur table, de la défonceuse, des queues d’aronde, du perçage, des lamelles ou
  du Domino et du gabarit de vissage oblique que demande son usinage ; le *montage* quand il
  ne reste rien à faire. Une pièce imbriquée pour la CN a eu ses trous et rainures usinés
  par la défonceuse, seuls ses chants l’envoient ailleurs ;
- le travail : le nom de l’assemblage ou de la pièce.

À droite, le *QR code*, et dessous la pièce dessinée en petit, sa longueur en travers et son
chant avant en bas comme la [fiche de débit](shop.md#cut-sheet) le repère : les chants
plaqués sont tracés épais, avec le matériau et l’épaisseur du chant dessous
(*ABS 1 mm*), et la flèche du fil la traverse.

## Numéros de panneau et imbrication {#sheet}

Dans l’assemblage, chaque pièce débitée dans un panneau indique lequel : les étiquettes
imbriquent le travail exactement comme [Imbrication CN](nesting.md) l’imbrique, avec la
taille de panneau de ce volet et la machine du volet G-code, si bien que *Panneau 2/3* est
le deuxième panneau que dessine le volet et le deuxième programme qu’il enregistre. Une
pièce en bois massif, qui ne s’imbrique pas, n’a pas de panneau sur son étiquette.

Collez les étiquettes *avant* de découper le panneau : dans le volet **Imbrication CN**,
chaque pièce porte un cadre bleu de la taille de son étiquette, à l’intérieur de la pièce
et à l’écart de chaque trou, rainure et poche que la défonceuse y usine. Collée là,
l’étiquette sort de la machine sur la bonne pièce et n’est jamais percée. Une pièce plus
petite que son étiquette a un cadre en pointillés : étiquetez-la une fois libérée. Les
cadres sont dessinés pour le support imprimé en dernier.

## Le QR code {#qr}

Le code se lit comme un lien, `woodcam://` puis le nom du fichier et la pièce :
`woodcam://Bookcase.wcasm#3`. Un téléphone montre de quel travail et de quelle pièce il
s’agit ; le nombre après `#` est celui de la pièce elle-même, le même quel que soit le nom
que lui donne l’assemblage. Une pièce imprimée depuis sa propre fenêtre renvoie à son seul
fichier.

Imprimé pendant que le travail est [partagé sur le réseau de l’atelier](shop-floor.md#labels),
le code est plutôt le lien vers la page de l’exemplaire, que tout téléphone du réseau de
l’atelier ouvre.

## Pages liées {#related}

- [Imbrication pour la CN](nesting.md) : les panneaux auxquels renvoient les numéros.
- [Documents d’atelier](shop.md) : les fiches de débit et la nomenclature d’où viennent les
  dimensions.
- [Placage de chant](edge-banding.md) : les chants que dessine une étiquette.
