---
title: "Placage de chant"
weight: 11
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Les chants plaqués et la cote de débit."
source: "docs/user/fr/edge-banding.md"
---
Un panneau de contreplaqué ou de MDF est d’ordinaire plaqué sur ses chants visibles. Le
chant ajoute son épaisseur au panneau : il faut donc débiter le panneau plus petit
d’autant pour que la pièce finie tombe à la cote dessinée. woodCAM fait ce calcul pour
vous.

## Plaquer les chants d’un panneau {#band}

1. Si vous voulez, choisissez un chant du panneau dans la vue, pour qu’il parte coché.
2. **Usinages › Chants** (dans le groupe **Panneau**).
3. Cochez les chants à plaquer : **Chant avant**, **Chant arrière**, **Bout gauche**,
   **Bout droit**. Le chant avant est le grand chant que marque la fiche de débit, le bout
   gauche le bout qu’elle marque.
4. Choisissez le **Matériau** — placage chêne, noyer, érable, bouleau ou merisier, PVC
   blanc ou noir, ABS gris — et son **Épaisseur**.
5. Cochez **Largeur du rouleau** et donnez la **Largeur** du chant si vous voulez les
   rouleaux totalisés par largeur.
6. Cliquez sur **Plaquer**.

Dessinez le panneau à sa cote finie, chant compris. Décochez tous les chants et
**Plaquer** de nouveau pour retirer les chants.

## Ce que dit la fiche de débit {#cut-sheet}

Le panneau est imprimé à sa cote de débit — sa cote finie moins chaque chant sur les
côtés qui la traversent — avec la cote finie à côté, puis les chants : quel côté, quoi,
quelle épaisseur, et combien de rouleau il prend, chute de la plaqueuse comprise.

![La fiche de débit d’une tablette : 800 × 300 fini, débitée à 800 × 299 avant son chant avant de 1 mm](docs/img/fr/edge-banding-cut-sheet.svg)

Les positions des trous restent mesurées depuis les repères sur le panneau plaqué, celui
que vous percez : plaquez avant de percer. Sur une défonceuse CNC, c’est l’inverse : le
programme découpe le contour à la cote de débit et situe chaque trou depuis les chants
finis, si bien que le panneau sort de la machine prêt à plaquer (voir
[CNC : outils et G-code](cnc.md#setups)).

## Exemple : une tablette plaquée {#example}

1. Une planche de 800 × 300 × 18 sur le plan de dessus.
2. **Chants** : cochez **Chant avant**, **Matériau** placage chêne, **Épaisseur** `1`,
   **Largeur du rouleau** cochée avec **Largeur** `22`. **Plaquer**.
3. **Atelier › Fiche de débit** : débitez-la à 800 × 299 mm, plaquez l’avant, et elle
   tombe à 800 × 300.

## Pages liées {#related}

- [Usinages](operations.md) : les trous percés après le placage.
- [Le générateur de caissons](cabinet.md) : un caisson dont les pièces arrivent plaquées.
- [Documents d’atelier](shop.md#stock-layout) : les pièces plaquées calepinées à la cote
  de débit.
