---
title: "Gabarits"
weight: 13
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Un gabarit de défonçage ou de perçage fait d’une esquisse, pour une bague de copiage ou une fraise à roulement, et imprimé en vraie grandeur."
source: "docs/user/fr/templates.md"
---
Un gabarit est ce que suit la défonceuse ou le foret : une plaque de MDF avec une
ouverture autour de laquelle roule une bague de copiage, une forme que suit une fraise à
roulement, ou un trou à chaque point à percer. woodCAM en fait un à partir d’une esquisse,
comme une pièce à part, et calcule où doit être son bord pour que la fraise coupe
l’esquisse.

Un gabarit papier est le plus rapide : l’esquisse, ou toute une face avec chacun de ses
trous et rainures, imprimée en vraie grandeur pour la coller sur la pièce et scier, ciseler
ou percer au trait à la main.

## Faire un gabarit d’une esquisse {#make}

1. Dessinez la forme en esquisse — sur la face de la pièce à usiner, pour que le gabarit
   sache où sont ses chants.
2. Sélectionnez l’esquisse dans l’arbre, puis **Usinages › Faire un gabarit** (groupe
   **Défonceuse**), ou faites un clic droit sur l’esquisse et choisissez **Faire un
   gabarit**.
3. Sous **Matière**, gardez **Bois** pour un gabarit à part, ou choisissez **Papier** pour
   une feuille à coller sur cette pièce — voir [Un gabarit papier](#paper) ; le reste du
   formulaire est pour le bois.
4. Choisissez à quoi sert le gabarit :
   - **Défoncer l’intérieur** — une ouverture, un logement de charnière, une incrustation.
   - **Défoncer l’extérieur** — l’esquisse est la forme finie, copiée sur une ébauche
     débitée grossièrement.
   - **Percer à chaque point et cercle** — un gabarit de perçage, un trou du diamètre du
     foret à chaque point de l’esquisse et au centre de chaque cercle.
5. Pour défoncer, choisissez ce qui guide la défonceuse : une des **bagues de copiage** de
   la bibliothèque d’outils, ou une **Fraise à roulement**. Donnez le **Diamètre de la fraise**. Une fraise qui ne passe pas dans l’alésage de la bague est refusée.
6. Réglez l’**Épaisseur de la plaque** et la **Marge autour de la forme** — assez pour
   que la semelle de la défonceuse porte à plat tout autour.
7. Cochez un guide sur l’un des quatre chants de la pièce (**Guide sur le chant gauche** et ainsi de suite) pour avoir sous le gabarit
   une baguette qui vient en butée contre ce chant, et poser le gabarit toujours au même
   endroit.
8. Donnez-lui une **Inscription sur le gabarit** — ce à quoi il sert — et cochez **Graver l’inscription**
   pour que la machine la grave à la fraise en V dans la marge de la plaque, en capitales simples : le gabarit au mur dit ce qu’il est. La gravure est
   dessinée et usinée, pas modélisée : la plaque mesure la même chose dans les deux cas.
9. Cochez **En symétrie** pour l’autre main : une porte gauche et une droite d’un seul
   dessin.
10. Cliquez sur **Enregistrer…** et choisissez où enregistrer le gabarit.

La pièce à l’écran reste ouverte. woodCAM dit où le gabarit a été enregistré et propose
de l’ouvrir ; c’est une pièce ordinaire, son plan, sa fiche de débit et son DXF se font
comme pour toute autre.

## Un gabarit papier {#paper}

Un gabarit papier n’est pas une pièce à part : il appartient à la pièce sur laquelle il se
colle, et c’est une ligne de son arbre de fonctions, si bien qu’il suit la pièce quand une
cote change.

1. Sélectionnez une esquisse sur la face où va le papier — ou choisissez une face plane
   dans la vue pour imprimer toute la face, avec chaque trou, rainure et coupe.
2. **Usinages › Faire un gabarit**, ou faites un clic droit sur l’esquisse ou la face et
   choisissez **Faire un gabarit**.
3. Choisissez **Papier** sous **Matière** (une face ne peut être qu’en papier), donnez-lui
   si vous voulez une **Inscription sur le gabarit**, et cliquez sur **Ajouter et imprimer**.
4. woodCAM l’ajoute à l’arbre et propose de l’imprimer tout de suite avec **Gabarit 1:1**.

Sur la feuille, en vraie grandeur et vue du côté où le papier se colle :

- le contour de la pièce, et chaque ligne de l’esquisse ou arête de la face, en traits de
  coupe — sciez ou ciselez au trait, sans trait de scie dessiné à côté ;
- chaque trou en croix et cercle, avec son diamètre et sa profondeur : *Ø5 mm × 12 mm de
  profondeur* ;
- chaque rainure, rainure transversale ou feuillure en bande hachurée, avec sa largeur et
  sa profondeur ;
- le coin ▲ et les deux bords de référence épais : posez-les sur le coin et les chants de
  la pièce, et la feuille est là où le modèle le dit ;
- des repères tous les 50 mm le long des bords, pour vérifier l’échelle à la règle.

Une esquisse sans rien d’imprimable — que des lignes de construction — est marquée en
échec dans l’arbre avec la raison, et le reste de la pièce se construit comme avant.

## Où passe le bord du gabarit {#routing}

La bague de copiage suit le gabarit et la fraise tourne dedans : la coupe est en retrait
du bord du gabarit de la moitié de l’écart entre la bague et la fraise. Une bague de
30 mm sur une fraise de 12 mm met le bord à 9 mm de la coupe. Les angles prennent le rayon
de la bague, pas ces 9 mm — la bague roule autour — et les angles de la coupe celui de la
fraise. woodCAM le calcule exactement, comme se déplace la défonceuse ; une fraise à
roulement fait de même avec un roulement de sa propre taille, et son gabarit est la coupe
elle-même.

Une défonceuse ne fait pas tout ce qu’une esquisse dessine. Quand le gabarit est fait,
woodCAM dit ce qu’elle ne coupera pas comme dessiné, et la fiche de débit le redit :

- *un angle qui reste arrondi* au rayon de la fraise, là où l’esquisse a un angle
  rentrant vif — à équarrir au ciseau ;
- *un étranglement plus étroit que la fraise*, qui reste non usiné ;
- *du bois coupé au-delà de l’esquisse*, là où la bague est trop grosse pour suivre une
  partie étroite du bord — un gabarit extérieur arrondit toujours les angles de la pièce
  de la bague moins la fraise.

Certains gabarits ne peuvent pas se faire, et sont refusés avec la raison : un îlot dans
une ouverture (rien ne le tiendrait), une forme plus petite que la fraise, une bague pas
plus grande que la fraise, ou un gabarit extérieur avec un guide — ce gabarit est la forme
elle-même, il se visse ou se colle sur l’ébauche.

## L’imprimer en vraie grandeur {#print}

Un gabarit ouvert, ou une pièce avec un gabarit papier, **Usinages › Gabarit 1:1** demande
sur quel papier, puis l’enregistre en PDF, en vraie grandeur, à coller sur le bois et
découper à la main. Il imprime le gabarit papier sélectionné dans l’arbre, ou sinon le
dernier de la pièce ; un clic droit sur un gabarit papier dans l’arbre imprime celui-là. Le papier choisi la
dernière fois est proposé d’abord ; la première fois, c’est l’A4, ou le Letter pour une
pièce en pouces.

- Papier de bureau : A4, A3, Letter, Legal, Tabloïd.
- Feuilles de traceur : A2, A1, A0, ANSI C, D et E. Un gabarit de 1000 × 700 mm
  tient sur une feuille A0 au lieu d’une douzaine d’A4.
- Rouleaux de traceur de 24, 36 et 42 po de large : chaque page a la largeur du
  rouleau et juste la longueur qu’il faut au gabarit, si bien qu’un long côté sort en une
  seule bande. Une page ne dépasse jamais 5080 mm, le maximum d’une page PDF ; un
  gabarit plus long est coupé en bandes qui se recouvrent comme des feuilles.

Chaque feuille est mise en portrait ou en paysage, selon ce qui en demande le moins ; le
dessin, lui, n’est jamais tourné. La marge est de 10 mm sur le papier de bureau et de
15 mm sur le papier de traceur.

- Chaque feuille porte son repère — A1 en haut à gauche, une lettre par colonne et un
  chiffre par rangée — et les feuilles se recouvrent de 10 mm.
- Posez les feuilles voisines de façon que leurs **croix de repérage** se superposent,
  puis scotchez-les.
- Mesurez la barre de 100 mm d’une feuille avant de couper quoi que ce soit.
  Imprimez à 100 %, jamais avec « ajuster à la page ».

## Sur la fiche de débit et dans le DXF {#shop}

La fiche de débit du gabarit commence par ce à quoi il sert — *Gabarit de défonçage —
bague de copiage de 30 mm, fraise de 12 mm, défoncer l’intérieur* — d’où il a été fait,
son guide, et les angles que la défonceuse laissera arrondis. Son DXF est dessiné dans les
coordonnées du gabarit : la plaque sur `OUTLINE`, le bord que suit la bague sur
`TEMPLATE`, ses arcs gardés en arcs, les trous sur `DRILL_…`, le guide sur `FENCE` et ce
qu’il est sur `LABELS`. Un laser ou une CNC découpe `OUTLINE` et `TEMPLATE`.
Une ellipse ou une spline de l’esquisse arrive dans le DXF et le G-code en arcs raccordés
sans cassure, aucun à plus de 0,01 mm de la courbe.

Son G-code se planifie sur la plaque seule, dessus en haut, origine au coin avant gauche de
la plaque : les trous percés, l’ouverture détourée en tenant compte du rayon de la fraise,
puis la plaque découpée dans le panneau avec des ponts. Les baguettes de guide se débitent
à part et se collent ; un gabarit extérieur n’a pas de ponts — vissez le panneau hors de
la forme.

## Les bagues de copiage dans la bibliothèque d’outils {#rings}

**Liste d’outils › Bagues de copiage** liste les bagues que vous avez, chacune par son
diamètre extérieur et son alésage. Une nouvelle bibliothèque commence avec les bagues
courantes de 17, 24, 27 et 30 mm — vérifiez leurs alésages sur les vôtres. Ajoutez les
vôtres avec **Ajouter une bague de copiage**.
