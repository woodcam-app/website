---
title: "Fonctions"
weight: 4
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Extrusion, enlèvement, révolution, congé et chanfrein, et que faire quand une étape échoue."
source: "docs/user/fr/features.md"
---
Une fonction est une étape de l’historique de la pièce : une esquisse poussée en planche,
un enlèvement, une arête arrondie. La liste **Fonctions**, à gauche, les tient dans l’ordre,
et woodCAM construit la pièce en les exécutant depuis le haut. Cette page présente les
fonctions de forme de l’onglet **Forme** ; les usinages de menuiserie nommés sont dans
[Usinages](operations.md).

## Extrusion : faire une planche {#extrude}

1. Sélectionnez une esquisse dans l’arbre (il lui faut un contour fermé).
2. **Forme › Extrusion** (`E`).
3. Réglez la **Profondeur** — l’épaisseur de la planche — et cochez **Inverser le sens**
   pour la faire pousser de l’autre côté du plan de l’esquisse. L’aperçu montre le
   résultat pendant la saisie.
4. Cliquez sur **Extrusion**.

## Enlèvement : retirer de la matière {#cut}

**Enlèvement** (`X`) pousse dans la pièce une esquisse tracée sur une face, en enlevant du
bois. **Traversant** est coché au départ, pour un contour découpé de part en part ;
décochez-le et réglez la **Profondeur** pour un creux.

Un enlèvement n’a pas de nom de menuiserie, donc la fiche de débit ne peut pas dire quel
outil le fait : elle le liste comme un travail à faire d’après le modèle. Quand c’est en
fait une rainure, une feuillure, une rainure transversale, une poche ou un trou, utilisez
cette commande-là (voir [Usinages](operations.md)) : la sortie atelier nommera la machine
et son réglage.

## Révolution : tourner un profil {#revolve}

**Révolution** (`V`) fait tourner une esquisse autour d’un axe, comme au tour : un bouton,
un pied, un pommeau. Tracez la moitié du profil contre une ligne, puis choisissez l’**Axe**
— une ligne de l’esquisse (un axe de construction est proposé en premier) ou un des axes
de la pièce situé dans le plan de l’esquisse. **Angle** vaut 360 pour un tour complet.

Les pièces tournées ne figurent pas encore sur la fiche de débit : elles y sont listées
comme travail à faire d’après le modèle.

## Congé et chanfrein : arrondir ou abattre une arête {#edges}

1. Choisissez l’arête dans la vue.
2. **Forme › Congé** (`F`) l’arrondit à un **Rayon**, comme une fraise à arrondir.
   **Forme › Chanfrein** (`C`) l’abat à plat, en retrait d’une **Distance** sur chaque face ;
   cochez **Deux distances** pour un chanfrein inégal, la seconde mesurée **Sur la seconde
   face**.
3. Tant que le formulaire est ouvert, cliquez d’autres arêtes dans la vue pour les arrondir
   ou les abattre aussi ; elles s’éclairent en bleu, et **Arêtes** les compte. Cliquez de
   nouveau une arête pour l’écarter.
4. Cliquez sur **Congé** ou **Chanfrein**.

Pour changer les arêtes plus tard, sélectionnez le congé ou le chanfrein dans l’arbre :
cliquez une arête pour l’ajouter, ou un de ses arrondis (ou pans) pour enlever cette arête,
puis **Appliquer**. **Rétablir** remet les arêtes comme elles étaient. La dernière arête ne
peut pas être enlevée.

Chaque arête est tenue par les deux faces entre lesquelles elle se trouve : elle reste la
même arête quand une étape antérieure change la taille de la planche. Une arête qui longe
une face créée par le congé lui-même, ou par une étape qui le suit, ne peut pas être
ajoutée : elle n’existe pas encore là où le congé est fait.

![Une tablette au chant avant arrondi de 6 mm et au chant arrière chanfreiné de 3 mm](docs/img/fr/features-edges.svg)

Un congé ou un chanfrein peut échouer sur une planche tout à fait valable : le rayon peut
être plus large qu’une face voisine de l’arête — un arrondi de 30 mm sur une planche de
18 mm — et le noyau géométrique ne sait pas le faire. C’est un résultat prévu, traité
comme ci-dessous.

## Modifier une fonction {#edit}

Cliquez une fonction dans l’arbre : ses valeurs remplissent le panneau de droite, et ses
faces s’allument dans la vue. Changez-les et cliquez sur **Appliquer** ; **Rétablir** remet
ce qu’elle avait. Appliquer reconstruit cette fonction et tout ce qui suit, rien de ce qui
précède.

- **Suspendre**, sur une ligne, saute cette fonction à la reconstruction sans la supprimer ;
  **Rétablir** la remet.
- Faites glisser une ligne vers le haut ou le bas pour changer l’ordre, ou sélectionnez-la
  et appuyez sur `Alt ↑` / `Alt ↓`. Une fonction placée au-dessus d’une autre dont elle a
  besoin est marquée en échec, avec la raison ; la redescendre répare.
- `Ctrl Z` annule chacune de ces actions.

## Quand une fonction échoue {#failed}

Une fonction qui ne peut pas être construite ne casse pas la pièce. Elle est gardée,
marquée en échec, et tout le reste est construit sans elle :

- sa ligne dans l’arbre porte ⚠ et la raison, par exemple « OpenCascade n’a pas pu
  arrondir cette arête avec un rayon de 30 mm ; il est sans doute plus large qu’une face
  voisine de l’arête, essayez un rayon plus petit » ;
- la barre d’état dit combien de fonctions ont échoué, et lesquelles ;
- la fiche de débit et le plan s’ouvrent sur un avertissement qui la nomme, pour que
  personne ne débite une planche à laquelle il manque une étape.

![Une fiche de débit qui s’ouvre sur un avertissement : le congé n’a pas pu être construit](docs/img/fr/features-failed-cut-sheet.svg)

Pour réparer, sélectionnez la fonction en échec et changez ce que la raison désigne — ici,
un rayon plus petit — puis **Appliquer**. Si une étape dont elle dépend a échoué,
réparez d’abord celle-là. Une fonction que vous ne pouvez pas encore réparer peut être
suspendue pendant que vous travaillez sur le reste.

## Exemple : arrondir le chant avant d’une tablette {#example}

1. Tracez un rectangle de 400 × 250 sur le plan de dessus et extrudez-le de `18` (comme
   dans [Votre première pièce](first-part.md)).
2. Choisissez la longue arête du dessus, à l’avant. **Congé**, **Rayon** `6`, **Congé**.
3. Choisissez la longue arête du dessus, à l’arrière. **Chanfrein**, **Distance** `3`,
   **Chanfrein**.
4. Essayez un **Rayon** de `30` sur l’arête avant : le congé échoue, la tablette reste, et
   la fiche de débit avertit. Remettez `6` et **Appliquer**.

## Dépannage {#troubleshooting}

### Un congé ou un chanfrein échoue {#fillet-failed}

Le noyau géométrique ne sait pas toujours arrondir ou abattre une arête, même sur une
planche saine. La raison, sur la ligne, dit de quel cas il s’agit :

- *il est sans doute plus large qu’une face voisine de l’arête* : le rayon ou la distance
  ne tient pas sur la planche. Un arrondi de 30 mm sur une planche de 18 mm est impossible ;
  essayez un **Rayon** plus petit.
- *les deux faces ne se rejoignent plus en une arête* : une modification antérieure a
  déplacé les faces entre lesquelles l’arête a été choisie. Choisissez de nouveau l’arête,
  faites un nouveau congé, puis supprimez l’ancien.
- *aucune arête* : le congé vient d’un fichier plus ancien ou a perdu son arête ;
  choisissez-en une.

Deux congés qui se rejoignent à un coin peuvent échouer ensemble là où chacun seul se
construirait : faites d’abord le plus grand, ou faites-les un peu plus petits.

### Une extrusion ou un enlèvement échoue {#extrude-failed}

- *le profil est ouvert*, *se croise* ou *n’enferme aucune surface* : c’est l’esquisse qui
  pose problème, pas l’extrusion. Voir [Un profil qui n’est pas fermé](sketching.md#profile-open).
- *cet enlèvement n’atteint pas la pièce* : l’esquisse de l’enlèvement est hors de la
  planche, ou il part du mauvais côté. Cochez ou décochez **Inverser le sens**, ou
  déplacez l’esquisse.
- *cet enlèvement retire toute la pièce* : le contour couvre la planche et la profondeur
  la traverse. Vérifiez l’esquisse et la **Profondeur**.

### Une fonction a perdu ce à quoi elle se réfère {#reference-lost}

Une fonction tient aux faces et aux fonctions dont elle est faite. Quand une modification
antérieure en supprime une, la place plus bas, coupe une face en deux ou l’enlève, la
raison le dit :

- *utilise une fonction qui n’existe plus* ou *qui vient après elle dans l’arbre* : remettez
  ce qui a été supprimé (`Ctrl Z`), ou faites glisser la fonction sous celle qu’elle utilise.
- *utilise une fonction dont la construction a échoué* : réparez d’abord celle-là ;
  celle-ci suit.
- *une fonction suivante a enlevé cette face* ou *a coupé cette face* : modifiez la
  fonction et choisissez de nouveau sa face.

## Pages liées {#related}

- [Esquisser](sketching.md) : les contours dont sont faites les fonctions.
- [Usinages](operations.md) : rainures, feuillures, rainures transversales, poches et
  trous.
- [Répétitions et symétrie](patterns.md) : répéter un trou ou un usinage.
