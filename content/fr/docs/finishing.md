---
title: "Plannings de finition"
weight: 37
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Ce qui va sur chaque pièce, dehors et dedans, d’après ses faces mesurées ; litres à acheter, temps à l’établi et de séchage, avant ou après le montage."
source: "docs/user/fr/finishing.md"
---
Un meuble n’est pas fini quand il est collé. Ses panneaux sont poncés et reçoivent trois
couches de vernis, chacune séchée avant la suivante ; son cadre de façade est affleuré,
poncé et huilé une fois posé ; et il faut acheter le vernis. **Atelier › Finition** calcule
tout cela d’après le modèle : ce qui va sur chaque pièce, combien acheter de chaque produit,
le temps à l’établi et les jours sur le séchoir, et quelles pièces sont finies avant le
montage et lesquelles après.

## Ouvrir le planning {#open}

Cliquez **Finition** dans l’onglet **Atelier**, à côté de **Coût**, ou trouvez-le avec
`Ctrl K`. Il s’ouvre dans la fenêtre de pièce et dans celle d’assemblage. La première ligne
donne la surface finie, le temps à l’établi et la durée calendaire ; puis chaque pièce, le
planning et, repliée, la bibliothèque de finitions de l’atelier. **Enregistrer en PDF**
imprime le planning pour l’établi.

## Des surfaces mesurées, pas des boîtes {#areas}

Chaque surface est mesurée sur la pièce telle qu’elle est modélisée, face par face, ses
assemblages usinés :

- *Toutes les faces comptent* : les deux faces et les quatre chants d’un panneau, les
  parois d’une mortaise, la vraie surface d’un pied tourné.
- *Pas les parois des trous* : personne ne finit l’intérieur d’un trou de tourillon ou de
  taquet.
- *Les faces qu’une autre pièce couvre sont masquées* : là où le bout d’une tablette
  touche un côté, où la joue d’un tenon est dans sa mortaise, où un fond est dans sa
  rainure, cette surface est retirée — collée ou non, aucune finition n’y va. Une pièce
  finie avant le montage y est *masquée*, car la colle ne tient pas sur une finition ; le
  planning dit combien de mètres carrés protéger.

Dans un assemblage, chaque face restante est *extérieure* ou *intérieure*. Une face qui
regarde une autre pièce — la face intérieure d’un côté de caisson, une tablette, le dos
d’une porte — ou qui est entourée d’autres pièces, comme l’avant du fond d’un caisson, est
intérieure. Le reste est extérieur.

## Ce qui va sur chaque pièce {#choices}

Chaque pièce a un **Extérieur** et, dans un assemblage, un **Intérieur** :

- **Selon le matériau** — la finition par défaut de l’atelier (ci-dessous) ;
- **Non fini** — une face cachée, ou une pièce achetée finie ;
- ou toute finition de la bibliothèque.

**Intérieur** peut aussi être **Comme l’extérieur**. Un changement est une étape que
`Ctrl Z` annule, enregistrée avec la pièce. Une pièce qui est un fichier à part s’ouvre
pour être changée.

Les finitions par défaut : une pièce peinte (sa **Finition** réglée sur une couleur) est
peinte ; chêne, frêne, hêtre, bouleau, merisier, érable, noyer, teck et peuplier reçoivent
une huile-cire dure ; pin, épicéa, douglas et cèdre, ainsi que le contreplaqué et l’OSB, un
vernis polyuréthane à l’eau ; MDF, HDF et aggloméré sont peints ; le mélaminé et le stratifié
compact restent tels qu’achetés.

Un fond mince en panneau — 9 mm ou moins — a sa face côté mur laissée brute sauf choix
contraire : le modèle n’a pas de mur, c’est donc la seule face cachée que woodCAM devine.

## Avant ou après le montage {#when}

**Quand** vaut **Auto**, **Avant le montage** ou **Après le montage**. Auto finit avant le
montage toute pièce en panneau et tout panneau massif plat (30 mm d’épaisseur ou moins,
100 mm de large ou plus) : plateaux, tablettes, portes et panneaux flottants des portes à
cadre, qui doivent être finis avant d’entrer dans leur rainure sous peine de laisser voir un
chant brut quand ils se rétractent. Il finit après le montage les pièces de bâti massives —
pieds, traverses, montants, ceintures, cadre de façade — dont les assemblages sont affleurés
au ponçage une fois collés, ce qui traverserait une finition posée avant.

## Le planning {#schedule}

Pour chaque lot — avant le montage, après — et chaque finition, le planning donne les
pièces, la surface et les étapes avec leur temps à l’établi et l’attente qui suit :

- *poncer au grain* avant la première couche (120, 150, 180 pour la plupart) ;
- chaque *couche*, égrenée au grain fin avant chaque couche sauf la première, puis séchée ;
- *laisser durcir* après la dernière.

La *durée calendaire* d’une finition est le séchage de chaque couche puis le durcissement :
trois couches de vernis à l’eau de 2 heures et 72 heures de durcissement font 78 heures. Les
finitions de pièces différentes sèchent côte à côte. Les pièces finies avant le montage sont
montées une fois sèches ; le travail est terminé quand la dernière finition d’après montage a
durci, ou quand le durcissement d’avant montage est écoulé, le plus tard des deux.

**À acheter** donne les litres de chaque produit (en quarts dans un document impérial) : la
surface × les couches ÷ le rendement, plus la perte. Les mêmes litres figurent dans la liste
d’achat du [plan de débit](shop.md#stock-layout) et son CSV, en lignes de type
*finition, litres*.

## Coût et devis {#cost}

Le [panneau Coût](costing.md) et le devis chiffrent chaque produit dans une section
**Finition**, ses litres à son prix au litre, et prennent le temps à l’établi du planning
comme estimation de la main-d’œuvre de finition, sauf si vous saisissez les heures.

## La notice et l’atelier {#guide}

La [notice de montage](assembly-guide.md) commence par *Avant le montage : poncer et
finir …* en nommant les pièces à finir d’abord, et sa dernière étape dit ce qui se finit une
fois monté. Sur [l’atelier sur téléphone](shop-floor.md), une pièce sans finition n’a pas de
case *Poncé / fini*, et une pièce finie après le montage la coche après *Monté*.

## La bibliothèque de finitions {#library}

**Bibliothèque de finitions** liste les finitions de l’atelier : huile, huile-cire dure,
vernis polyuréthane à l’eau, vernis glycéro, gomme-laque, laque nitro, peinture (sous-couche
et deux couches) et teinte sous vernis à l’eau. Pour chaque produit vous pouvez changer les
couches, le rendement par couche en m² par litre, les heures de séchage avant la couche
suivante, les heures de durcissement après la dernière, et le prix au litre ; et la perte,
15 % au départ. **Enregistrer** les garde pour tous les travaux, dans `finishes.json` dans
le dossier de réglages de woodCAM.
