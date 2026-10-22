---
title: "Raccorder le fil"
weight: 32
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Une rangée de tiroirs ou une paire de portes débitée côte à côte dans un même panneau ou une même planche, dans l’ordre, encadrée et numérotée 1/n sur le plan et les étiquettes."
source: "docs/user/fr/grain-matching.md"
---
Une rangée de façades de tiroirs débitées l’une au-dessus de l’autre dans un même panneau
se lit, une fois posée, comme un seul panneau coupé de joints : le dessin du placage court
du tiroir du haut à celui du bas. Débitées là où le plan trouvait de la place, les mêmes
façades ont l’air de trois planches sans rapport. **Atelier › Raccord de fil** garde une
suite de pièces ensemble : débitées côte à côte dans un même panneau ou une même planche,
dans l’ordre, le fil dans le même sens, et numérotées pour reprendre leur place dans
l’ordre où elles sont sorties.

## Créer un groupe {#make}

Ouvrez un assemblage, choisissez une des pièces dans la vue ou la liste, et cliquez sur
**Raccord de fil** dans l’onglet **Atelier**, à côté de **Étiquettes**, ou trouvez-le avec
`Ctrl K`. La fenêtre liste les groupes que l’assemblage a déjà, puis les pièces que vous
pouvez cocher ; la pièce choisie est déjà cochée.

- **Groupe** dit quelle sorte de suite c’est, ce qui fixe l’ordre de débit :
  - **Rangée de tiroirs** : de haut en bas, d’après la place des façades dans
    l’assemblage.
  - **Paire de portes** : de gauche à droite.
  - **Libre** : dans l’ordre où vous cochez les pièces.
- **Nom** est le nom que le plan de débit et les étiquettes donnent au groupe. Il reprend
  d’abord la sorte de groupe ; changez-le quand un assemblage en a deux de la même sorte
  (« Rangée gauche », « Rangée droite »).

Cochez au moins deux pièces et cliquez sur **Raccorder le fil**. Un groupe créé sous un nom
déjà pris remplace ce groupe, et une pièce déjà dans un autre groupe passe dans le nouveau.
**Retirer** à côté d’un groupe le supprime ; ses pièces se placent de nouveau comme les
autres. Chaque changement est une étape que `Ctrl Z` annule. Les groupes s’enregistrent
avec l’assemblage.

Supprimer une pièce la retire de son groupe ; un groupe réduit à une seule pièce disparaît
aussi.

## Sur le plan de débit {#layout}

![Les deux tablettes de la bibliothèque raccordées : côte à côte sur un panneau, encadrées et numérotées](docs/img/fr/grain-matching.svg)

Le **Plan de débit** place un groupe comme un seul bloc : ses pièces côte à côte, à un
trait de scie l’une de l’autre, dans l’ordre du groupe, le fil dans le sens de celui du
brut. Sur un panneau, elles s’empilent en travers — les façades l’une au-dessus de l’autre,
comme elles sont posées — et sur une planche, trop étroite pour les empiler, elles se
suivent bout à bout dans la même planche. Le bloc est encadré d’un tireté bleu, et chaque
pièce dit sa place dans la suite : « Rangée de tiroirs 2/3 ».

L’**Ordre de coupe** coupe le bloc comme toute autre pièce : d’abord les coupes qui le
détachent du panneau, puis les traits de scie entre ses pièces. Le cadre et les numéros
figurent aussi sur la feuille de la scie, pour marquer les pièces à mesure qu’elles
sortent.

Un groupe dont les pièces, côte à côte, ne tiennent dans aucun brut de votre liste n’est
*pas scindé* pour les faire tenir : ses pièces sont listées en haut du plan avec la
raison, et rien n’en est placé. Réduisez le groupe, ou ajoutez un panneau plus grand. Un
groupe dont les pièces ne sont pas toutes du même matériau et de la même épaisseur ne
peut partager un panneau, et le plan le dit de la même façon.

L’**Imbrication CN** garde un groupe ensemble sur un panneau de la même façon, ses pièces
à l’écart d’une fraise plutôt que d’un trait de scie.

## Sur les étiquettes {#labels}

**Étiquettes** ajoute à l’étiquette de chaque pièce d’un groupe sa place, avant le nom du
travail : « Rangée de tiroirs 2/3 ». Collez les étiquettes à mesure que les pièces sortent
de la scie, et la rangée se monte dans l’ordre où son fil a été débité.

L’appairage en livre — ouvrir les deux feuillets d’une planche refendue comme un livre —
n’est pas fait par le plan ; repérez ces feuillets à la main.

## Pages liées {#related}

- [Documents d’atelier](shop.md#stock-layout) : le plan de débit où les groupes sont placés.
- [Ordre de coupe](saw-sequence.md) : le plan coupe par coupe, avec les réglages du guide.
- [Étiquettes de pièces](labels.md) : une étiquette pour chaque pièce à sa sortie de la scie.
- [Imbrication pour la CN](nesting.md) : les pièces en panneau d’un assemblage imbriquées
  pour la défonceuse.
- [Photos de planches](board-photos.md) : un groupe posé bout à bout sur la photo d’une
  vraie planche, là où vous choisissez le veinage qu’il traverse.
