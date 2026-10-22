---
title: "Documents d’atelier"
weight: 24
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
- **Trait de scie** (3,2 mm au départ) est ce que la lame enlève. Le délignage est
  recoupé d’abord sur chaque chant d’un panneau, car les chants d’usine sont rarement
  nets : il est celui de l’atelier, réglé une fois dans **Fichier › Préférences › Plan de
  débit** › **Délignage des chants** (10 mm au départ) pour le panneau comme pour le
  [devis](costing.md), et le panneau dit ce qu’il vaut. Mettez-le à 0 si vos panneaux
  arrivent aux chants nets : une pièce de toute la largeur du panneau — un plateau de
  6 × 4 pi, 1828,8 × 1219,2 mm, sur un panneau de 4 × 8 pi — y tient alors et est
  chiffrée ; avec le moindre délignage, elle ne tient pas.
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

### Chutes, et marquer un travail comme débité {#offcuts}

Un atelier garde les grands restes d’un panneau : un morceau de contreplaqué bouleau de
900 × 400 mm sera demain un fond de tiroir. woodCAM les garde aussi en stock.

Une fois les pièces du travail débitées, **Marquer débité** (onglet Atelier, ou le bouton
**Marquer comme débité…** en haut du plan de débit) demande le nom du travail — celui de
la pièce ou de l’assemblage pour commencer — et liste ce qui va changer avant que rien ne
change :

- **Sortis du stock** : les panneaux et planches du calepinage. Une ligne du stock qui
  tient un **Nombre** les perd ; une ligne sans nombre reste autant qu’il en faut.
- **Chutes utilisées** : les chutes où le calepinage place des pièces. Elles sortent
  du stock.
- **Remis en stock comme chutes** : chaque rectangle restant sur un panneau ou une
  planche d’au moins la plus petite taille gardée — 300 × 100 mm pour commencer, son grand
  côté face aux 300 — chacun avec le nom du travail et le jour. Le reste est perdu.

**Marquer comme débité** l’applique. Un travail n’est marqué qu’une fois : marquer à
nouveau le même travail est refusé et la fenêtre dit quand il l’a été, car ses chutes
remises deux fois seraient un stock que l’atelier n’a pas. Débiter à nouveau le même
modèle pour un autre client est un autre travail : donnez-lui un autre nom.
**Annuler**, sur la ligne que montre le plan de débit après le marquage, remet tout en
place tant que rien de ce que le travail a remis n’a servi depuis.

Sous le plan, **Chutes en stock** les liste, les plus récentes d’abord, avec leur taille,
leur bois, leur travail et leur jour, la taille dans les unités de la pièce ou de
l’assemblage — au seizième de pouce en impérial. **Retirer** en sort une qui a servi
ailleurs ou fini au poêle. Le calepinage et l’ordre de coupe dessinent sur sa feuille
chaque reste qui sera remis en stock, en tirets verts, marqué *Chute — à garder* avec sa
taille, pour qu’il soit mis de côté à la scie plutôt que jeté.

Le calepinage utilise d’abord les chutes. Une pièce va sur la plus petite chute de son
bois et de son épaisseur qui la prend, avant qu’un panneau soit entamé pour elle ou
qu’elle en rejoigne un déjà entamé ; rien n’est délardé d’une chute, dont les bords
sont des traits de scie. Une pièce faite dans un 2x4 peut être refendue dans une chute
de 2x6 du même bois. Les chutes ne sont pas sur la liste d’achat ; quand elles prennent
toutes les pièces, elle dit *Rien à acheter*. Le devis facture une chute à sa surface au
prix au mètre carré de son brut — une chute de 600 × 400 mm n’est pas le prix d’un
panneau — ou, pour du bois massif, à sa part de la planche.

La plus petite taille gardée se règle dans Fichier › Préférences › **Chutes**.

### Bois brut {#rough-lumber}

Un atelier d’ébénisterie achète du bois brut — du merisier en 27, scié autour de son
épaisseur, vendu au m³ en largeurs et longueurs quelconques — et corroie chaque pièce
dedans. Cochez **Bois brut** sous le trait de scie et le plan de débit le prévoit :

- Chaque pièce en bois massif dont l’essence a du brut dans le stock est placée en
  *ébauche* : plus longue de la **Surlongueur par bout, rebond** (25 mm pour commencer,
  recoupée après le rabotage), plus large de **Largeur : dresser les chants** (3,2 mm), et
  dans le brut le plus mince de son essence qui se rabote encore à sa cote — épaisseur
  brute au moins celle de la pièce plus **Épaisseur : dégauchir et raboter** (4,8 mm). Une
  pièce d’un bois sans brut (un fond en contreplaqué) reste sur son panneau comme avant.
  Une pièce plus épaisse que tout le brut de son essence est signalée dans la liste de
  corroyage ; woodCAM ne refend pas sur la tranche et ne contrecolle pas à votre place.
- Chaque planche brute perd d’abord son **Éboutage de la planche** aux deux bouts
  (25 mm, pour les gerces de bout) et son **Délignage de la planche** sur les deux chants
  (6 mm, le trait de délignage). Le **Trait de refente** et le **Trait de tronçonnage**
  élargissent une ébauche quand ils sont plus larges que le trait de scie ci-dessus.
- **Planches brutes en stock**, sous les chutes, ce sont les planches de l’atelier :
  **Ajouter une planche brute…** demande l’essence, l’épaisseur brute (4/4, 5/4, 8/4 et
  les 27, 34, 41, 54 mm des scieries sont proposés), la largeur utile la plus étroite, la
  longueur et une note, et ses **Défauts** — nœud, gerce, fente, flache ou autre — chacun
  là où il commence depuis le bout de la planche et depuis un chant, avec sa longueur et sa
  largeur. Le plan utilise d’abord ces planches, les plus petites d’abord, et ne place
  jamais une pièce sur un défaut : le défaut est purgé d’un tronçonnage de part et
  d’autre, et les bandes à côté sont refendues et utilisées. Le dessin hachure chaque
  défaut en rouge.
- Le brut à acheter vient du groupe **Bois brut** du catalogue : chêne, hêtre, frêne et
  noyer en 27, 34 et 54 mm, prévus sur une planche de 150 mm en 2 à 3 m, et en pouces le
  chêne, l’érable, le merisier, le noyer et le peuplier en 4/4, 5/4 et 8/4. Bois brut
  coché, le panneau propose le plus mince qui corroie chaque pièce — « Ajouter merisier
  brut 27 mm × 2 m ». Donnez-lui un prix au m³ ou au pied-planche dans le
  [catalogue](stock.md#catalog).

La **Liste d’achat** donne alors le volume de chaque ligne de brut — en m³ en
millimètres, en pieds-planche (pmp) en pouces — et une ligne de fin : ce que le plan
utilise, et ce qu’il faut acheter avec la **Majoration pour défauts** en plus (20 % pour
commencer, car les planches pas encore vues ont des défauts qu’on ne peut pas marquer).
Les planches en stock n’y sont jamais. Le CSV porte les lignes de brut et les m³ et pmp à
acheter.

La **Liste de corroyage** vient dessous : pour chaque pièce, sa cote finie, son épaisseur
brute et son ébauche, et les planches d’où elle sort ; puis chaque planche brute
utilisée, en stock ou à acheter, avec son volume et les pièces qu’on y débite. Elle est
aussi imprimée après la liste d’achat dans le PDF. **Marquer comme débité** sort du stock
les planches utilisées et y remet leurs restes comme chutes à l’épaisseur brute, que le
plan brut suivant utilise ; **Annuler** remet les planches.

Les surcotes sont gardées avec le stock pour la session suivante.


Pour choisir où chaque pièce sort d’une planche en stock — son veinage, pas seulement son
bois sain — photographiez la planche et placez les pièces sur la photo : voir [Photos de planches](board-photos.md).

## Modifications depuis la livraison {#revisions}

Une fois le débit commencé, une modification du projet n’est plus gratuite : une
tablette allongée de 100 mm est une planche neuve, un trou déplacé de 32 mm est une pièce
percée au mauvais endroit. **Modifications** (onglet Atelier) dit à l’atelier, pièce par
pièce, ce que coûte une modification.

*Livrer d’abord.* Quand le travail part à l’atelier, ouvrez **Modifications**, donnez un
nom à la version — *Rév. A*, le numéro du travail — et cliquez **Marquer livré**. La pièce
ou l’assemblage est enregistré, et le projet tel qu’il est est gardé figé dans son fichier,
avec le nom et l’heure. La version livrée d’un assemblage garde chaque pièce qu’il place,
celles de ses sous-assemblages et de ses fichiers de pièce comprises, telles qu’elles sont :
une modification ultérieure de `side.wcam` ne change pas ce qui a été livré. Enregistrer à
nouveau, ou sous un autre nom, garde la livraison ; **Livrer à nouveau** la remplace ;
**Retirer la livraison** la supprime sans rien enregistrer d’autre. Le document doit avoir
été enregistré une fois avant d’être livré.

*Puis comparer.* **Comparer à la version livrée** liste chaque pièce modifiée depuis, la
plus coûteuse d’abord ; **Comparer à un fichier…** compare plutôt à n’importe quel autre
fichier de pièce ou d’assemblage — une copie plus ancienne, la version d’un collègue. Les
pièces sont reconnues par ce qu’elles sont dans le document, pas par leur nom : une
tablette renommée reste la même tablette. Chaque pièce tombe dans une classe :

- **Redébit** (rouge) : le brut livré ne peut pas devenir la nouvelle pièce — autre
  matériau, autre épaisseur, fil dans l’autre sens, ou brut plus assez long ou large.
- **Rebut et redébit** (violet) : le brut est assez grand, mais la nouvelle pièce demande
  du bois là où la pièce livrée est déjà usinée — un trou déplacé, une rainure moins
  profonde, une découpe plus petite. Le bois enlevé ne se remet pas.
- **Reprise** (orange) : la pièce livrée a tout le bois dont la nouvelle a besoin, et
  plus — percer le nouveau trou, approfondir la rainure, recouper le bout. Changer la
  matière d’un chant ou tarauder un trou déjà percé est aussi une reprise.
- **Sans effet en atelier** (vert) : un renommage, des fonctions réordonnées pour le
  même résultat.

Les pièces nouvelles sont à débiter ; les pièces supprimées sont mises de côté. Chaque ligne
dit pourquoi la pièce est dans sa classe, et chaque modification ancien → nouveau dans les
mots de la fiche de débit — *Hole1 : à 100 mm du bout marqué → à 132 mm du bout marqué* —
pour retrouver facilement la ligne qu’elle remplace sur la fiche livrée.

La classe se lit dans le bois lui-même, pas dans la liste des modifications : la pièce
livrée et la nouvelle sont superposées et le bois que l’une a et pas l’autre est mesuré.
Une modification que la fiche de débit ne nomme pas — un enlèvement extrudé — apparaît
quand même, comme *Forme modifiée*.

**Voir en 3D** dessine la comparaison sur le modèle : le bois à enlever en rouge, le bois
qui manquerait là où la pièce est déjà usinée en bleu ; dans un assemblage, chaque pièce
modifiée entourée de la couleur de sa classe et les pièces livrées modifiées en fantôme gris
à leur ancienne place. **Fiche (PDF)** imprime la liste pour l’atelier, la plus coûteuse
d’abord, et finit par la *liste de redébit* : seulement les pièces à débiter à nouveau,
les pièces identiques comptées ensemble. **Liste de redébit (CSV)** enregistre cette liste
seule, prête pour le plan de débit ou un tableur.

La comparaison porte sur le projet au moment où vous l’avez demandée. Modifiez-le, et la
liste demande de comparer à nouveau.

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
- [Collages](glue-up.md) : un plateau collé en lattes, placé en lattes sur le plan de
  débit.
- [Plannings de finition](finishing.md) : les finitions à acheter, dans la liste d’achat,
  et la finition dans le coût.
