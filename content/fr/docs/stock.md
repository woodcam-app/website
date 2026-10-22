---
title: "Pièces débitées"
weight: 7
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Un 2x4, un tasseau ou un panneau de contreplaqué à sa vraie taille, et le catalogue de débits."
source: "docs/user/fr/stock.md"
---
La plupart des pièces commencent par un achat : un 2x4, un tasseau, un panneau de
contreplaqué. woodCAM garde un catalogue de ces débits, sous le nom sous lequel on les
achète et à leur vraie taille, et en fait une pièce en deux clics. Un 2x4 est modélisé à
ses 38,1 × 88,9 mm réels (1 1/2" × 3 1/2"), pas à deux pouces sur quatre : une rainure
taillée pour lui lui va.

## Une nouvelle pièce débitée {#new-part}

**Fichier › Nouvelle pièce débitée…**, ou **Nouvelle pièce débitée…** sur l’écran
d’accueil, ouvre le sélecteur de débits.

1. Tapez dans la recherche pour réduire la liste : `2x4`, `contreplaqué 18`, `chevron`,
   `épicéa`. Chaque mot doit se trouver dans le nom, la famille, le matériau ou la taille.
   Le bois massif vient d’abord, puis les panneaux ; les débits de votre région (d’après
   les unités des Préférences) passent en premier, ceux de l’autre région ensuite.
2. Cliquez sur un débit. Un bois massif demande une **Longueur**, en proposant celles où
   il est vendu ; un panneau demande une **Largeur** et une **Longueur**. Tapez la
   longueur dont la pièce a besoin, dans les unités des Préférences, ou une expression.
3. **Créer** met la pièce à l’écran à la place de celle qui y est, en demandant d’abord si
   celle-ci a des modifications non enregistrées.

La pièce est une pièce ordinaire : un rectangle sur le plan de dessus, extrudé vers le
haut. Elle porte le nom de son débit (« 2x4 × 1200 mm »), est faite du matériau du débit,
avec le fil dans la longueur. Ses trois dimensions sont des paramètres — `length`, `width`
et `thickness` — si bien que le panneau [Paramètres](parameters.md) allonge la planche
comme toute autre pièce.

## Ajouter un débit à un assemblage {#add}

Dans la fenêtre d’assemblage, **Montage › Pièce débitée…** ouvre le même sélecteur.
**Ajouter** place une pièce coupée dans le débit à côté de ce qui s’y trouve déjà, gardée
dans l’assemblage, comme **Pièce ouverte**. Les dimensions se tapent dans les unités de
l’assemblage.

## Changer le débit d’une pièce {#switch}

Sans rien de sélectionné, le panneau Propriétés d’une pièce débitée montre son
**Débit**. Choisissez-en un autre pour la couper dedans : un 2x4 devient un 2x6 en une
seule étape d’annulation. L’épaisseur et, pour un bois massif, la largeur suivent la
nouvelle section ; la longueur reste. Les perçages, rainures et coupes placés sur ses faces
suivent les faces où ils ont été placés. Une pièce qui porte encore le nom que son débit
lui a donné est renommée avec lui. Un bois massif se change en bois massif, un panneau en
panneau.

## Tenir le catalogue {#catalog}

Le catalogue est livré avec deux régions, toujours disponibles toutes deux :

- Amérique du Nord : planches 1x2 à 1x12 et bois de charpente 2x2 à 2x12 et 4x4 à
  leurs cotes rabotées (la norme américaine des résineux), en longueurs de 8, 10, 12 et
  16 pieds ; contreplaqué de 1/8" à 3/4" à l’épaisseur réellement vendue (3/4" fait
  23/32") en panneaux de 4 × 8 pieds.
- Métrique : tasseaux rabotés, chevrons, bastaings et madriers dans leurs longueurs
  courantes ; contreplaqué, contreplaqué bouleau, MDF, aggloméré, mélaminé et OSB dans
  leurs épaisseurs courantes, en panneaux de 2440 × 1220, 2500 × 1220, 2500 × 1250,
  2800 × 2070 et 3050 × 1525.
- Bois brut, dans son propre groupe : feuillus en 27, 34 et 54 mm et, en pouces, en 4/4,
  5/4 et 8/4. Il se corroie en pièces par le mode [Bois brut](shop.md#rough-lumber) du
  plan de débit, il ne se modélise pas : **Créer** le refuse, et ses épaisseurs ne sont
  pas proposées comme celles d’une pièce.

Il est à vous. Dans le sélecteur, un débit choisi :

- **Masquer** le retire de la liste ; **Afficher les masqués** le montre à nouveau, avec
  **Afficher** pour le remettre.
- **Modifier…** change son nom, son type, sa section ou son matériau. Un débit standard
  modifié est signalé, et **Rétablir** le remet tel que livré.
- **Nouveau débit…** en ajoute un à vous ; **Supprimer** retire un débit que vous avez
  ajouté.
- **Rétablir les standards** remet chaque débit standard tel que livré et affiché. Les
  vôtres restent.

Le catalogue est gardé dans votre dossier de réglages, pas dans un document : il est le
même pour toutes les pièces. Si le fichier est abîmé, woodCAM repart du catalogue
standard, le dit, et garde le fichier abîmé à côté au prochain changement du catalogue.

## Les épaisseurs qu’on achète {#thickness}

Là où l’on tape une épaisseur, les épaisseurs du catalogue sont proposées sous le champ :
la **Profondeur** d’une extrusion, et les épaisseurs du caisson et du fond dans la boîte
de dialogue des caissons, qui proposent celles des panneaux. Prenez-en une, ou tapez
autre chose.
