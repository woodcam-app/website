---
title: "Le générateur de tables"
weight: 20
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Un plateau sur quatre pieds et une ceinture d’après ses dimensions, des pieds carrés, fuselés ou tournés, et des taquets qui laissent travailler le plateau."
source: "docs/user/fr/table.md"
---
**Fichier › Nouvelle table…** construit toute une table d’après ses dimensions : un
plateau, quatre pieds, la ceinture entre eux et des entretoises plus bas si vous en voulez,
avec les assemblages qui les tiennent et les taquets qui tiennent le plateau. Le résultat
est un assemblage ordinaire de pièces ordinaires — un pied fuselé porte un **Fuselage**, un
pied tourné un **Tournage**, la rainure de la ceinture est une **Rainure** — si bien que les
fiches de débit disent « gabarit à fuseler » et « tour à bois » comme l’atelier.

## La boîte Nouvelle table {#dialog}

| Champ | Ce qu’il règle | Au départ |
|---|---|---|
| **Nom** | le nom de l’assemblage | Table |
| **Longueur**, **Largeur**, **Hauteur** | la longueur et la largeur du plateau, et la hauteur du sol au-dessus du plateau | 1400, 800, 750 mm |
| **Épaisseur du plateau**, **Débord du plateau** | l’épaisseur du plateau, et de combien il dépasse les pieds de chaque côté | 25 mm, 40 mm |
| **Plateau**, **Pieds et ceinture** | les essences | chêne, chêne |
| **Pied** | la section carrée du pied en haut | 45 mm |
| **Pieds** | **Carrés**, **Fuselés, deux faces intérieures**, **Fuselés, quatre faces** ou **Tournés** ([Pieds](#legs)) | Carrés |
| **Bout du pied** | la section d’un pied fuselé au sol, ou le diamètre d’un pied tourné (affiché pour un pied façonné) | 28 mm |
| **Hauteur de ceinture**, **Épaisseur de ceinture**, **Retrait de la ceinture** | la taille des traverses de ceinture, et de combien leur face extérieure est en retrait de celle des pieds | 100, 22, 6 mm |
| **Assemblage de la ceinture** | **Tenon et mortaise à renfort**, **Tourillons** ou **Vis en poche** ([Assemblages](#joints)) | Tenon et mortaise à renfort |
| **Entretoises** | une seconde ceinture basse entre des pieds carrés | non cochée |
| **Entretoises au-dessus du sol**, **Hauteur des entretoises**, **Épaisseur des entretoises** | leur place et leur taille (affichés avec des entretoises) | 150, 50, 22 mm |

Chaque champ est vérifié pendant la saisie : un champ hors limites est marqué en rouge
avec la raison — une ceinture trop épaisse pour que le pied prenne sa mortaise, un bout de
pied pas plus petit que le pied, trop peu de place sous la ceinture — et **Créer** attend
que tout soit juste. La **Liste de débit** sous les champs donne la taille de chaque pièce,
tenons compris, et les taquets ; la vue derrière la boîte montre la table dès que vous
arrêtez de taper. **Créer** l’ouvre comme un nouvel assemblage non enregistré, en demandant
d’abord si l’assemblage à l’écran a du travail non enregistré.

## Ce qu’il construit {#builds}

- *Le plateau*, une seule pièce, fil dans la longueur, posé sur les pieds et la ceinture.
- *Quatre pieds*, une pièce faite quatre fois : chaque pied est tourné de sorte que ses deux
  faces intérieures soient les mêmes faces de la pièce, et l’atelier fait quatre pieds
  identiques.
- *Les traverses de ceinture*, deux longues et deux courtes, dessinées à la longueur
  visible entre les pieds ; l’assemblage ajoute le tenon à chaque bout. Leur face
  extérieure est en retrait de celle des pieds du **Retrait de la ceinture** et leur chant
  du haut affleure le haut des pieds.
- *Les entretoises*, si la case est cochée : une seconde ceinture, centrée sur l’épaisseur
  des pieds.
- *Les taquets* qui tiennent le plateau ([Le plateau travaille](#buttons)).

Chaque pièce est fixée là où elle est placée. Les contacts qui portent quelque chose sont
contraints : les bouts de chaque traverse contre ses pieds, qui portent l’assemblage, le
plateau sur la ceinture, et chaque taquet sous le plateau.

## Pieds {#legs}

- **Carrés** : droits du sol au plateau.
- **Fuselés, deux faces intérieures** : les faces extérieures restent d’aplomb et les
  faces intérieures rentrent jusqu’au **Bout du pied** — le pied paraît droit de dehors et
  léger de dedans.
- **Fuselés, quatre faces** : chaque face rentre, le pied centré sous le plateau.
- **Tournés** : ronds sous une partie carrée, un long galbe depuis le pied, une gorge et un
  anneau à l’épaulement de la partie carrée.

Un fuselage ou un tournage commence 25 mm sous la ceinture, pour que l’épaulement de chaque
traverse porte sur une face plane et que sa mortaise soit dans le plein bois. La fiche de
débit fait mortaiser les pieds d’abord, tant qu’ils sont carrés, puis les fuseler à la scie
sur table au gabarit à fuseler (« gabarit à fuseler, 2 faces, 17 mm sur 600 mm depuis le
pied ») ou les tourner (« tour à bois, tourné sur 600 mm depuis le pied »). Un pied fuselé
ou tourné ne prend pas d’entretoise : il n’a pas de face plane et d’équerre à sa hauteur.

## Assemblages {#joints}

- **Tenon et mortaise à renfort** : un tenon du tiers de l’épaisseur de la traverse,
  centré, dans une mortaise du pied, et un renfort — un court bout de tenon dans
  l’épaulement du haut, dans une rainure peu profonde ouverte en haut du pied, cachée par
  le plateau — qui empêche la traverse de vriller. Le tenon est aussi long que l’angle du
  pied le permet avant la mortaise de l’autre traverse, et pas plus large que le bois ne
  peut travailler avec la traverse.
- **Tourillons** : deux par bout, aussi profonds dans le pied que l’angle le permet.
- **Vis en poche** : deux par bout, percées dans la face intérieure de la traverse.

Les entretoises prennent le même assemblage, sans renfort.

## Le plateau travaille {#buttons}

Un plateau massif gonfle et se rétracte en travers du fil avec les saisons — un plateau de
chêne de 800 mm d’environ 17 mm — et pas la ceinture : le plateau n’y est donc jamais collé
ni vissé. Chaque traverse a une rainure sur sa face intérieure, arrêtée avant ses bouts, et
des *taquets* tiennent le plateau : de petits blocs dont deux feuillures laissent une
languette, vissés dans le plateau, la languette dans la rainure avec 4 mm de jeu au bout et
à l’épaulement. Ils sont espacés de 300 mm au plus. **Contrôler** ne trouve alors aucun
mouvement du bois à signaler ([Contrôles de menuiserie](checks.md)) ; collez le plateau et il
le signalerait.

## À l’atelier {#shop}

Les fiches de débit nomment chaque usinage : les mortaises et les rainures de renfort dans
les pieds, les tenons et les renforts sciés aux bouts des traverses, la rainure des taquets
défoncée entre butées, les deux feuillures de chaque taquet, puis le gabarit à fuseler ou le
tour. La notice de montage colle d’abord les cadres de bout, les réunit par les ceintures
longues, puis pose le plateau à l’envers avec tous ses taquets en une étape ([Une table
générée](assembly-guide.md#table)). Le devis compte le gabarit à fuseler par
face et le tour par pièce tournée, d’après **Gabarit à fuseler par face (min)** et **Tour à
bois par pièce tournée (min)** dans Fichier › Préférences ([Chiffrage](costing.md)).

## Pages liées {#related}

- [Le générateur de caissons](cabinet.md) : la même boîte pour les caissons.
- [Assemblages](joinery.md) : tenons et mortaises, tourillons et trous en poche seuls.
- [Contrôles de menuiserie](checks.md) : le mouvement du bois.
