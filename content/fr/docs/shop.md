---
title: "Documents d’atelier"
weight: 18
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Fiches de débit, plan de débit, plans, DXF et nomenclature."
source: "docs/user/fr/shop.md"
---
L’onglet **Atelier** transforme le modèle en papiers et en fichiers pour l’atelier : une
fiche de débit par pièce, les pièces calepinées sur vos panneaux, des plans cotés, du DXF
pour d’autres machines, et le plan d’ensemble avec sa nomenclature. Les programmes CNC ont
leur propre page : [CNC : outils et G-code](cnc.md).

## Fenêtre pièce ou fenêtre d’assemblage {#which-part}

- Dans la *fenêtre pièce*, l’onglet Atelier travaille sur la pièce telle qu’elle est
  dessinée.
- Dans la *fenêtre d’assemblage*, **Fiche de débit**, **Plan**, **G-code** et **Liste
  d’outils** travaillent sur la pièce de l’occurrence choisie, *avec le travail que lui
  font ses assemblages et sa quincaillerie* : trous de tourillons, mortaises, tenons,
  cuvettes de charnières. Le titre du panneau dit « pièce choisie, avec ses
  assemblages ». Choisissez un côté, et la fiche a ses trous de tourillons ; choisissez la
  tablette, et les siens.
- **Plan de débit**, **Plan d’ensemble** et **Notice de montage**, dans la fenêtre
  d’assemblage, lisent tout l’assemblage et n’ont besoin d’aucun choix.

Le travail d’un assemblage n’arrive que dans les documents de la fenêtre d’assemblage : la
fenêtre pièce montre la pièce seule, car la pièce que vous modifiez n’est peut-être plus
celle dans laquelle l’assemblage a été usiné.

Chaque panneau s’ouvre à côté de la vue ; **Agrandir** lui donne presque toute la fenêtre,
et la molette, `+`, `−` et `0` zooment le dessin.

## Fiche de débit {#cut-sheet}

La fiche qui part à la scie, à la plaqueuse, à la perceuse et à la défonceuse, dans
l’ordre du travail :

1. *Débiter le brut* : la cote de débit, le sens du fil, le matériau et le nombre.
2. *Plaquer les chants* (quand la pièce est plaquée) : quels chants, et combien de
   rouleau.
3. *Marquer* un bout, un chant long et une face. Toutes les positions qui suivent se
   mesurent depuis ces repères, comme on trace à l’équerre et au mètre.
4. *Percer*, *Perçage en ligne*, *Défoncer* : chaque trou et chaque usinage depuis
   les repères, avec l’outil, la profondeur et le réglage du guide — « défonceuse, fraise
   droite de 6 mm, 10 mm de profondeur, guide à 10 mm de la fraise ».
   La ligne d’un trou taraudé finit par *puis tarauder M6×1 sur 12 mm* ; un tourillon
   fileté a sa propre ligne, à fileter à la filière ou à la boîte à fileter.

Le panneau la dessine ; **Enregistrer en .svg**, **Enregistrer en PDF** (une page A4) et
**Enregistrer en .txt** l’enregistrent. Une fonction en échec, ou que la fiche ne sait pas
décrire, est nommée en rouge en tête au lieu d’être omise.

## Plan de débit {#stock-layout}

**Plan de débit** calepine les pièces sur les panneaux et les planches dont vous disposez,
comme les coupe une scie à panneaux : chaque coupe traverse toute la pièce où elle est
faite (un calepinage « guillotine »), si bien qu’on peut le suivre à la scie à panneaux,
à la scie plongeante ou à la scie sur table.

- Le tableau du haut, c’est votre stock : **Ajouter un panneau** (2440 × 1220,
  2500 × 1250, 3050 × 1525 ou votre format) ou **Ajouter une planche**, chacun avec son
  matériau, son épaisseur, son format, son **Nombre** (vide pour autant qu’il en faut) et
  son **Fil** dans la longueur. Quand le matériau et l’épaisseur d’une pièce n’ont pas de
  stock, un bouton propose d’en ajouter un panneau.
- **Trait de scie** (3,2 mm au départ) est ce que la lame enlève ; **Délignage** (10 mm)
  est recoupé d’abord sur chaque chant d’un panneau, car les chants d’usine sont rarement
  nets.
- Les pièces gardent leur fil dans le fil du brut. Une pièce qui ne tient nulle part est
  listée sous **Non placé**, avec la raison.
- Les pièces plaquées sont calepinées à la cote de débit, avant placage.

Le stock est gardé pour la séance suivante ; il appartient à l’atelier, pas à un dessin.
**Enregistrer en .svg**, **Enregistrer en PDF** et **Enregistrer en DXF** enregistrent le
calepinage ; dans le DXF chaque panneau est sur le calque `SHEET`, les pièces sur `PARTS`
et leurs noms sur `LABELS`. **Ordre de coupe** montre le même plan coupe par coupe, avec
les réglages du guide : voir [Ordre de coupe](saw-sequence.md).

### Brut du catalogue, et quoi acheter {#buying-list}

Le stock peut contenir du brut de votre [catalogue de brut](stock.md) : pour chaque pièce
faite d’une entrée, et chaque pièce dont une entrée a le matériau et l’épaisseur, un
bouton propose cette entrée au format qui prend la plus longue pièce — « Ajouter 2x4 ×
8 ft ». Sa ligne garde la section de l’entrée, et son **Format** choisit une autre
longueur ou un autre format de panneau vendu. Une pièce faite d’un 2x4 n’est calepinée
que sur des 2x4 quand le stock en a, et le bois de section n’est recoupé qu’à ses bouts,
ses chants étant déjà finis.

Sous le résumé, la **Liste d’achat** dit combien acheter de chaque brut — « 4 × 2x4 ×
8 ft — 6 pièces, chute 12.3 % » — avec les pièces débitées dans chacun, et le total. Une
pièce dessinée à ses propres cotes et appariée à un brut du catalogue par son matériau et
son épaisseur est marquée *appariée* : vérifiez que c’est le bon brut. Les pièces qui
n’entrent dans aucun brut sont listées avec la raison et ne sont pas comptées. La liste
est aussi sur la dernière page du PDF et sous les panneaux dans le .svg ; **Enregistrer
la liste d’achat (CSV)** l’écrit pour un tableur, cotes en millimètres.

## Plans {#drawing}

**Plan** dessine la pièce en trois vues cotées, avec un cartouche : le matériau, l’échelle
et la projection. **Européenne** met la vue de dessus sous la vue de face (ISO, Europe),
**Américaine** au-dessus (Amérique du Nord) ; votre choix est retenu. Le dessin est coté
dans les unités où la pièce est enregistrée : en millimètres pour une pièce métrique, en
pouces et fractions pour une pièce impériale, en pieds et pouces à partir de deux pieds
(`8' 0"`, `2' 3 1/2"`). Choisie dans un assemblage, une pièce est toujours dessinée dans
ses propres unités, quelles que soient celles de l’assemblage. **mm** et **in** montrent
le dessin de cette pièce dans l’autre système sans changer ses unités, pour envoyer une
pièce métrique à un atelier impérial ; ce choix n’est pas retenu, et la pièce suivante
s’ouvre de nouveau dans ses propres unités. Les trous sont cotés
et repérés ; ce que le plan ne cote pas est nommé en rouge sous les vues, et la fiche de
débit le place. **Enregistrer en .svg** et **Enregistrer en PDF** (imprimé à l’échelle
indiquée) l’enregistrent.

Une pièce percée ou usinée a plus d’une feuille : après les vues vient un plan d’usinage
par face percée ou usinée — dessus, dessous, un chant ou un bout. Chacun montre cette face
seule, vue du côté où entre l’outil, à la plus grande échelle qui tient, si bien qu’un bout
de l’épaisseur d’une planche est dessiné assez grand pour se lire. Le centre de chaque trou,
et le coin le plus proche ou le centre de chaque usinage, est coté depuis le coin repéré ▲,
le coin d’où cotent aussi les vues et la fiche de débit. À côté de la vue, chaque trou et
chaque usinage est repéré avec ce qu’il est, sa taille et sa profondeur : le diamètre d’un
trou, la largeur et la longueur d’une rainure, d’une feuillure ou d’une rainure
transversale, la taille ou le diamètre d’une poche ou d’une découpe, le rayon et la largeur
d’une rainure circulaire. Une découpe d’une autre forme est placée par le rectangle qui
l’entoure et notée « forme selon le modèle ». Choisissez la feuille dans la liste
**Feuille**, à côté des unités ; elle n’apparaît pas pour une pièce ni percée ni usinée.
**Enregistrer en .svg** enregistre la feuille affichée ; **Enregistrer en PDF** imprime
toutes les feuilles, une par page.

Un trou taraudé est repéré avec son filetage et son avant-trou — *M6×1 sur 12 mm,
avant-trou ⌀ 5 mm, 15 mm de profondeur* — et dessiné comme d’usage : de fins traits
interrompus à la taille du filetage là où une vue le voit de côté, trois quarts d’un cercle
fin là où une vue le regarde dans l’axe. Le filetage d’un tourillon fileté est dessiné de
même et nommé sous les vues, *filière*.

### Vues en coupe {#sections}

Une coupe montre ce que l’extérieur cache : le profil d’une rainure transversale, la
profondeur d’une rainure, un fond logé dans sa feuillure. Dans le plan, **Coupes** ouvre un
bandeau sous l’en-tête. Choisissez le plan — **Perpendiculaire à X, vue de droite**,
**Perpendiculaire à Y, vue de face** ou **Perpendiculaire à Z, vue de dessus** —, tapez où
il coupe son axe, depuis l’origine de la pièce et dans ses unités, ou laissez vide pour
couper par le milieu, puis cliquez sur **Ajouter la coupe**. **Regarder de l’autre côté**
garde l’autre côté de la coupe. Chaque coupe est une étape d’annulation et s’enregistre avec
la pièce.

Chaque coupe s’imprime sur sa propre feuille, après les plans d’usinage : *Coupe A–A*
dans la liste **Feuille**, les lettres sautant I et O pour ne pas les lire comme des
chiffres. Les faces coupées sont hachurées selon la matière : le bois massif coupé en bois
de bout en diagonales croisées, coupé dans le fil en traits qui suivent le fil ; le
contreplaqué en traits entre ses plis ; le MDF, le HDF, l’aggloméré et les autres panneaux
en pointillé ; le métal et le plastique en hachures simples à 45°. Derrière la coupe, les
arêtes qu’on verrait sont dessinées ; les arêtes cachées sont omises. La feuille est à
l’échelle des vues quand elle tient sur un A4, et son cartouche donne l’échelle.

Sur les vues, le trait de coupe traverse la vue qui voit le plan par la tranche — la face
pour une coupe perpendiculaire à X ou à Z, le dessus pour une perpendiculaire à Y : un
trait mixte fin, épais à ses bouts, une flèche à chaque bout dans le sens où regarde la
coupe, et sa lettre à côté de chaque flèche. Retirez une coupe avec le × à côté d’elle dans
le bandeau ; les autres gardent leur lettre.

### Le tableau des outils {#tool-table}

Chaque feuille porte, à côté du cartouche, le tableau des outils que demande son travail,
pris dans votre [bibliothèque d’outils](cnc.md#tool-library) telle qu’elle est quand la
feuille est dessinée :

- La feuille des vues donne tous les outils de la pièce : la fraise qui découpe son contour,
  un foret par diamètre de trou, une fraise par rainure, feuillure, rainure transversale et
  poche, et, dessinée depuis la fenêtre d’assemblage, le travail que les assemblages font
  sur la pièce.
- Un plan d’usinage ne donne que les outils de sa face : les forets des trous percés depuis
  elle et les fraises des usinages faits dedans. Une face qui n’a que des trous de 5 mm
  donne le foret de 5 mm, pas celui de 8 mm qu’il faut à une autre face.
- Chaque ligne est un outil, avec son numéro et son nom tels que la bibliothèque les donne,
  son diamètre, et ce qu’il fait sur cette feuille : *2× trou, 10 mm de profondeur*,
  *rainure 12 mm, 6 mm de profondeur*.
- Un outil que la bibliothèque n’a pas est en rouge, *absent de la bibliothèque*, avec la
  taille qui conviendrait. Ajoutez-en un à la bibliothèque et le plan suivant le nomme.
- Le travail qu’aucune machine ne fait est sous *Outillage à main* : le ciseau à bois pour
  les angles vifs d’une poche ou d’une mortaise, la scie d’un tenon, le gabarit de perçage
  en poche, la lamelleuse, le Domino, le taraud d’un trou taraudé, la filière d’un
  tourillon fileté.

Les vues ne passent à l’échelle inférieure que si le tableau, plus haut que le cartouche,
ne leur laisse pas la place ; rien sur la feuille n’est jamais dessiné par-dessus.

## DXF pour d’autres machines {#dxf}

**Enregistrer en DXF** dans le panneau Plan écrit la face que marque la fiche de débit, vue
de face, pour un laser, le logiciel de FAO d’une défonceuse ou l’optimiseur d’une scie à
panneaux. Le fichier est au format AutoCAD R12, en millimètres, et chaque opération est
sur un calque qui nomme l’opération, l’outil et la profondeur — la convention sur
laquelle les logiciels de FAO attribuent leurs parcours :

| Calque | Contient |
|---|---|
| `OUTLINE` | le contour à découper : un panneau plaqué à sa cote de débit, court de l’épaisseur de ses bandes de chant, comme la fiche de débit et le contournage CNC |
| `FINISHED` | le contour fini d’un panneau plaqué, pour repère seulement : ne lui attribuez aucun parcours |
| `DRILL_8` / `DRILL_5_D12` | des trous de 8 mm traversants / de 5 mm, 12 mm de profondeur |
| `GROOVE_6_D10`, `RABBET_10_D9`, `DADO_18_D6` | rainures, feuillures, rainures transversales : largeur, puis profondeur |
| `POCKET_12_D6` / `POCKET_D6` | une poche dont une fraise de 12 mm laisse les coins / à coins vifs |
| `MORTISE_10_D30`, `TENON_10_L28` | la mortaise d’un assemblage (épaisseur, profondeur) et son tenon (épaisseur, longueur) |

Les noms de calques sont les mêmes dans toutes les langues. Ce qu’un DXF d’une seule face
ne peut pas porter — un usinage sur un chant ou sur l’autre face, les joues d’un tenon —
est nommé à l’enregistrement et écrit dans le fichier en commentaire, jamais omis en
silence.

## Plan d’ensemble et nomenclature {#assembly-drawing}

Dans la fenêtre d’assemblage, **Plan d’ensemble** dessine tout le meuble en une vue,
**Monté** ou **Éclaté**, lignes cachées retirées, une bulle lettrée sur chaque pièce, et
en dessous la nomenclature :

- une ligne par pièce, pas par occurrence : deux tablettes tirées d’une même pièce font
  une ligne, *Qté* 2 ; un côté gauche et un côté droit font deux lignes, car
  l’atelier les débite comme deux pièces ;
- les dimensions finies et le matériau, comme sur les fiches de débit, et le placage de
  chaque pièce. Les cotes de chaque pièce sont dans les unités où elle est enregistrée :
  un côté dessiné en pouces est listé en pouces dans une nomenclature métrique. Quand
  toutes les pièces s’accordent, l’unité est dite une fois, dans l’en-tête de colonne ;
  sinon chaque cote dit la sienne et le cartouche indique *Cotes en millimètres et en
  pouces* ;
- la *Quincaillerie* : les tourillons, charnières et vis à acheter ;
- le *Placage de chant* : la longueur de chaque rouleau, chute de la plaqueuse comprise ;
- à côté du cartouche, le [tableau des outils](#tool-table) : les gabarits avec lesquels
  se font les assemblages (gabarit de perçage en poche, lamelleuse, Domino), puis ce qu’il
  faut à l’établi — colle et serre-joints, un maillet, la visseuse des vis et des
  ferrures, un mètre pour vérifier les diagonales.

Les lettres sont celles de la [notice de montage](assembly-guide.md). **Enregistrer en
.svg** et **Enregistrer en PDF** l’enregistrent ; le PDF s’imprime à l’échelle du
cartouche.

**Coupes** ajoute des [vues en coupe](#sections) au plan d’ensemble comme à celui d’une
pièce : le plan coupe chaque pièce là où elle se trouve une fois assemblée, chacune
hachurée selon sa matière, deux voisines hachurées pareil penchant en sens opposés, et le
contour du plan à travers l’assemblage est dessiné sur la vue isométrique avec ses flèches
et ses lettres (pas sur la vue éclatée, dont les pièces ne sont pas là où on les coupe).
Chaque coupe est une feuille après le plan, choisie dans la liste **Feuille** ;
**Enregistrer en .svg** enregistre la feuille affichée et **Enregistrer en PDF** les
imprime toutes. Les coupes s’enregistrent avec l’assemblage.

## Enregistrer l’image {#save-image}

**Fichier › Enregistrer l’image…**, dans l’une ou l’autre fenêtre, enregistre la vue en
PNG : à la taille de la vue ou à un format prédéfini jusqu’à la 4K, sur fond **Blanc** ou
**Transparent**.

## Exemple complet : la bibliothèque {#example}

La bibliothèque du [générateur de caissons](cabinet.md#example), dans la fenêtre
d’assemblage.

1. Choisissez le côté gauche (« Left side ») dans la vue, puis **Atelier › Fiche de
   débit**. Il se débite à 900 × 299, se plaque à l’avant pour faire 300, se perce pour
   quatre tourillons et pour les taquets, et se rainure pour le fond :

![Le côté gauche de la bibliothèque : le brut, les trous de tourillons et la rainure du fond, placés depuis les repères](docs/img/fr/shop-cut-sheet.svg)

2. **Plan** donne ses trois vues :

![Le côté gauche en trois vues, ses trous de tourillons cotés](docs/img/fr/shop-drawing.svg)

3. **Plan de débit**, avec un panneau de contreplaqué bouleau de 18 mm et un de 6 mm dans
   le stock, met le caisson sur un panneau de 2440 × 1220 et le panneau de fond sur un autre :

![La bibliothèque calepinée sur deux panneaux, trait de scie et délignage compris](docs/img/fr/shop-stock-layout.svg)

4. **Plan d’ensemble** donne la nomenclature (voir
   [Le générateur de caissons](cabinet.md#example)).

## Pages liées {#related}

- [CNC : outils et G-code](cnc.md) : les programmes pour une défonceuse CNC.
- [Placage de chant](edge-banding.md) : la cote de débit d’un panneau plaqué.
- [Assemblages](joinery.md) : le travail que les assemblages ajoutent aux documents de
  chaque pièce.
- [La notice de montage](assembly-guide.md) : les instructions pour l’établi.
