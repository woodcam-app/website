---
title: "Ordre de coupe"
weight: 30
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Le plan de débit coupe par coupe — scie sur rail, puis scie sur table, refentes avant tronçonnages — avec les réglages du guide."
source: "docs/user/fr/saw-sequence.md"
---
**Atelier › Ordre de coupe** transforme le plan de débit en l’ordre dans lequel vous le
coupez : chaque coupe de chaque panneau numérotée, la scie qui la fait, refente ou
tronçonnage, où régler le guide, et les pièces qu’elle libère. C’est le plan de débit vu
depuis la scie ; il correspond donc toujours au plan dessiné à côté.

## L’ouvrir {#open}

Cliquez sur **Ordre de coupe** dans l’onglet **Atelier**, à côté de **Plan de débit**, ou
trouvez-le avec `Ctrl K`. Il ouvre le panneau du plan de débit sur la vue de la scie ; le
bouton **Ordre de coupe** dans l’en-tête du panneau passe de l’une à l’autre, et s’appelle
**Plan de débit** tant que la vue de la scie est affichée. Tout ce que vous réglez dans le
panneau — le brut, le **Trait de scie** — vaut pour les deux, comme le délignage des
Préférences.

À côté du trait de scie, **Lame** liste les lames de scie de votre
[bibliothèque d’outils](cnc.md#tool-library) : choisissez la lame qui fait les coupes et
le trait de scie devient le sien. **Trait saisi** garde la valeur que vous avez tapée.

## L’ordre {#order}

![Les panneaux de la bibliothèque avec leurs coupes numérotées, et les réglages du guide](docs/img/fr/saw-sequence.svg)

Les coupes suivent la façon dont un petit atelier débite les panneaux :

- *D’abord la scie sur rail.* Une pièce dont les deux côtés dépassent 600 mm est trop
  grande pour la scie sur table ; elle se coupe au sol, à la scie plongeante sur rail. Dès
  qu’un de ses côtés fait 600 mm ou moins, elle passe à la scie sur table : les refentes
  contre le guide parallèle, les tronçonnages sur le traîneau contre sa butée. Toutes les
  coupes à la scie sur rail viennent avant celles de la scie sur table.
- *Les refentes d’abord, la plus large en premier, puis les tronçonnages.* Une refente
  suit la longueur du panneau, dans le sens du fil ; un tronçonnage le traverse. Parmi les
  coupes possibles, les refentes passent avant les tronçonnages, et le réglage le plus large
  avant un plus étroit.
- *Un réglage du guide, tous les panneaux.* Une fois le guide réglé, toutes les coupes à
  ce réglage sont faites — sur chaque panneau, et sur ce que chacune laisse — avant de le
  déplacer.
- *Le délignage se coupe comme le reste.* Les premières coupes d’un panneau ôtent le
  délignage de ses chants ; sur le dessin, elles sont en tirets.

Chaque coupe traverse de part en part la pièce dans laquelle elle est faite. Un plan qui ne
se coupe pas ainsi n’a pas d’ordre de coupe : le panneau dit lequel, plutôt que de donner
un ordre qui l’abîmerait.

## Le réglage du guide {#fence}

Le plan mesure depuis un coin du panneau, et le chant de ce côté — le chant d’usine, tant
que le délignage ne l’a pas ôté — est celui qui court contre le guide, ou depuis lequel on
mesure le rail. Le réglage est la distance du guide à la face *proche* de la lame, soit la
largeur de la pièce entre les deux : c’est la pièce que vous gardez, et le trait de scie
tombe dans le reste. Vérifiez le réglage au réglet contre une dent de la lame, pas contre
son centre.

## Lire le panneau {#reading}

Sur chaque panneau, les coupes sont des traits en travers de la pièce où elles sont faites,
avec leur numéro dans un disque au milieu : en bleu pour la scie sur rail, en rouge pour la
scie sur table, en tirets pour un délignage. Les pièces sont dessinées en clair avec leur
nom, pour retrouver ce qu’un numéro libère.

Les *réglages du guide*, sous les panneaux, ont une ligne pour chaque réglage du guide, dans
l’ordre : la scie, refente ou tronçonnage, le réglage, les panneaux, les numéros des coupes
et les pièces qu’elles libèrent. Descendez la liste ; une ligne finie, chaque pièce qu’elle
nomme est libre.

**Enregistrer en PDF** dans le panneau imprime les pages du plan de débit, la liste d’achat,
puis l’ordre de coupe : chaque panneau sur sa page A4 à l’échelle du plan, puis les réglages
du guide.

## Pages liées {#related}

- [Documents d’atelier](shop.md#stock-layout) : le plan de débit d’où vient l’ordre de coupe.
- [Étiquettes de pièces](labels.md) : une étiquette pour chaque pièce à la sortie de la scie.
- [CNC : outils et G-code](cnc.md#tool-library) : la bibliothèque d’outils et ses lames de scie.
