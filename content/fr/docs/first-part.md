---
title: "Votre première pièce"
weight: 2
group: "Pour commencer"
group_anchor: "start"
group_weight: 1
description: "Un côté de caisson, de l’esquisse à la rainure du fond."
source: "docs/user/fr/first-part.md"
---
Un côté de caisson est la pièce utile la plus simple : un panneau de 18 mm avec, près
du chant arrière, une rainure où glisse le panneau de fond. Le construire montre toute
la manière de faire de woodCAM : une esquisse, un volume, puis un usinage nommé.

## Commencer une nouvelle pièce {#new-part}

1. Choisissez **Fichier › Nouvelle pièce** (ou **Nouvelle pièce** sur l’écran d’accueil).
   La pièce s’ouvre dans les unités et le bois réglés dans **Fichier › Préférences…**.
2. Dans l’onglet **Esquisse**, cliquez sur **Nouvelle esquisse** et choisissez le plan
   **Dessus (XY)**.

## Dessiner le panneau {#sketch}

1. Cliquez sur **Rectangle** (`R`), cliquez un coin sur l’origine, puis le coin opposé,
   à peu près 600 plus loin et 300 plus haut. Les clics tombent sur des millimètres ronds.
2. Cliquez sur **Cote** (`D`), cliquez la ligne du bas, tapez `600` et appuyez sur
   `Entrée`. Cliquez la ligne de droite, tapez `300`, `Entrée`. Une cote peut aussi être
   une expression comme `2*300` ou le nom d’un [paramètre](parameters.md).
3. Cliquez sur **Terminer**, ou appuyez sur `Échap` jusqu’à ce que l’esquisse se ferme.

L’esquisse apparaît dans l’arbre, à gauche. [Esquisser](sketching.md) présente tous les
outils.

## En faire un panneau {#extrude}

1. Sélectionnez l’esquisse dans l’arbre.
2. Dans l’onglet **Forme**, cliquez sur **Extrusion**, réglez **Profondeur** à `18` et
   cliquez sur **Extrusion** au pied du formulaire.

Vous avez maintenant un panneau de 600 × 300 × 18 mm, dans le bois des Préférences.

## Rainurer pour le fond {#groove}

Une rainure se fait à la défonceuse contre un guide : woodCAM la demande de la même
façon.

1. Choisissez dans la vue la face intérieure du panneau.
2. Dans l’onglet **Usinages**, cliquez sur **Rainure**. Son formulaire s’ouvre à droite.
3. Choisissez sous **Guide contre** le chant de départ : le chant arrière, la face
   indiquée « facing +Y ».
4. Réglez **Depuis le guide** à `12`, **Largeur** à `6` (l’épaisseur du fond) et
   **Profondeur** à `8`, puis cliquez sur **Rainure** au pied du formulaire.

![Le formulaire Rainure à droite, la face choisie nommée en tête](docs/img/fr/first-part-groove.png)

La rainure est une **Rainure** dans l’arbre, pas un enlèvement quelconque : la liste de
débit, les plans et le G-code disent tous « défonceuse, guide à 12 mm, fraise de 6 mm,
8 mm de profondeur ».

| Réglage | Valeur | À la machine |
|---|---|---|
| Depuis le guide | 12 mm | la distance du guide à la fraise |
| Largeur | 6 mm | le diamètre de la fraise |
| Profondeur | 8 mm | la plongée |

## Ce que reçoit l’atelier {#shop}

Dans l’onglet **Atelier**, **Plan** dessine le panneau en trois vues cotées, la rainure
en traits cachés là où elle sort de la vue :

![Le plan du côté : trois vues, les cotes d’encombrement et le cartouche](docs/img/fr/first-part-drawing.svg)

et **Fiche de débit** donne la fiche qui part avec lui à la scie et à la défonceuse :

![La fiche de débit du côté](docs/img/fr/first-part-cut-sheet.svg)

[Documents d’atelier](shop.md) présente le reste de l’onglet — plan de débit, DXF,
nomenclature — et [CNC : outils et G-code](cnc.md) les programmes pour une défonceuse CNC.

## En cas de problème {#problems}

Si une rainure ne tient pas sur la face (trop large, ou tracée au-delà du chant opposé),
elle est marquée en échec dans l’arbre, avec la raison. Le reste de la pièce est
conservé : sélectionnez la rainure, changez ses réglages et appliquez de nouveau.
[Fonctions](features.md#failed) en dit plus sur les étapes en échec, et
[Usinages](operations.md) présente les cousins de la rainure : la feuillure, la rainure
transversale, la poche et les perçages.
