---
title: "Le générateur de chaises"
weight: 23
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Une chaise à assise en trapèze, ses traverses de côté tenonnées à leur angle, des pieds arrière cintrés, une assise massive ou amovible, un dossier à traverses ou à barreaux."
source: "docs/user/fr/chair.md"
---
**Fichier › Nouvelle chaise…** construit une chaise d’après un seul formulaire : quatre
pieds, les traverses d’assise, une assise, et un dossier entre les pieds arrière, avec les
tenons et mortaises qui les tiennent. L’assise est plus large devant que derrière, comme
celle d’une chaise, si bien que les traverses de côté rencontrent les pieds en biais et sont
tenonnées à cet angle. Le résultat est un assemblage ordinaire de pièces ordinaires, ouvert
non enregistré.

## La boîte Nouvelle chaise {#dialog}

| Champ | Ce qu’il règle | Au départ |
|---|---|---|
| **Nom** | le nom de l’assemblage | Chair |
| **Hauteur d’assise** | du sol au dessus de l’assise | 450 mm |
| **Largeur aux pieds avant**, **Largeur aux pieds arrière** | hors tout des pieds avant, et des pieds arrière : le trapèze de l’assise | 460, 380 mm |
| **Profondeur d’assise** | de la face avant des pieds avant à la face arrière des pieds arrière | 430 mm |
| **Hauteur totale** | du sol au haut des pieds arrière | 860 mm |
| **Inclinaison du dossier (degrés)** | de combien les pieds arrière penchent vers l’arrière au-dessus de l’assise, depuis l’aplomb (3° à 20°) | 10 |
| **Bois** | l’essence de toutes les pièces sauf une assise amovible | chêne |
| **Pied** | la section carrée des pieds | 45 mm |
| **Hauteur des traverses d’assise**, **Épaisseur des traverses d’assise**, **Retrait des traverses d’assise** | la taille des quatre traverses d’assise, et de combien leur face extérieure est en retrait de celle des pieds | 85, 22, 3 mm |
| **Assise** | **Massive, sur taquets** ou **Assise amovible, à garnir** | Massive |
| **Épaisseur de l’assise**, **Débord de l’assise** | l’épaisseur d’une assise massive, et de combien elle dépasse des traverses avant et de côté (affichés avec une assise massive) | 25, 15 mm |
| **Dossier** | **Barreaux entre une traverse haute et une traverse basse**, ou **Traverses** | Barreaux |
| **Traverses ou barreaux du dossier** | combien de barreaux (1 à 9), ou de traverses (1 à 5) | 3 |
| **Hauteur des traverses de dossier**, **Épaisseur des traverses de dossier** | les traverses du dossier | 60, 20 mm |
| **Largeur des barreaux**, **Épaisseur des barreaux** | les barreaux (affichés avec des barreaux) | 40, 12 mm |

Chaque champ est vérifié pendant la saisie : un champ hors limites est marqué en rouge
avec la raison — un arrière plus large que l’avant, un trapèze si marqué que les traverses
de côté quitteraient les pieds à plus de 20° de l’équerre, des traverses trop épaisses ou
trop en retrait pour laisser au pied la place de deux mortaises, une chaise trop basse pour
les traverses de son dossier, plus de barreaux qu’il n’en tient entre les pieds arrière,
des traverses d’assise trop étroites pour porter une assise amovible sur son tasseau — et
**Créer** attend que tout soit juste. La **Liste de débit** sous les champs donne la taille
de chaque pièce, tenons compris ; la vue derrière la boîte montre la chaise dès que vous
arrêtez de taper.

## Ce qu’il construit {#builds}

- *Une assise en trapèze.* Les pieds avant sont à **Largeur aux pieds avant** hors tout et
  les pieds arrière à **Largeur aux pieds arrière**, tous d’équerre avec l’avant. La
  *traverse avant* va entre les pieds avant et la *traverse arrière d’assise* entre les
  pieds arrière, d’équerre avec eux ; les *traverses de côté* vont de la face arrière des
  pieds avant à la face avant des pieds arrière, et les rencontrent donc à l’angle que fait
  le trapèze : atan(40 / 340), 6,7°, au départ.
- *Quatre pieds*, chacun une pièce à part, gauche et droit, avant et arrière, comme un
  chaisier les marque : chacun est mortaisé sur deux faces, l’intérieure pour la traverse
  avant ou arrière, l’arrière ou l’avant pour la traverse de côté.
- *Les pieds arrière sont cintrés* : d’aplomb du sol au dessus de l’assise, puis penchés
  de **Inclinaison du dossier** jusqu’en haut, à la section du pied tout du long. Chacun est
  scié dans un brut assez large pour la courbe — 118 mm pour le pied de 45 mm du départ.
- *Le dossier* va entre les pieds arrière, penché avec eux, centré dans leur épaisseur :
  les traverses du dossier réparties de 150 mm au-dessus de l’assise à juste sous le haut
  des pieds, ou une traverse haute et une traverse basse avec les barreaux tenonnés entre
  elles. Chaque traverse est tenonnée dans les pieds selon l’inclinaison.
- *Une assise massive* repose sur les quatre traverses et le haut des pieds avant,
  dépasse devant et sur les côtés, entaillée autour des pieds arrière. Son fil va d’un côté
  à l’autre de la chaise, si bien qu’elle travaille d’avant en arrière ; elle est tenue
  comme le plateau d’une table, par des taquets vissés dessous, leur languette dans une
  rainure le long des traverses avant et arrière ([Le générateur de tables](table.md#buttons)),
  et elle repose sur les traverses par des contacts jamais collés.
- *Une assise amovible* est un panneau de contreplaqué de bouleau de 15 mm, à garnir,
  posé entre les traverses sur un tasseau collé et vissé le long des traverses avant et
  arrière, son dessus affleurant celui des traverses, ses coins entaillés autour des pieds
  et 3 mm laissés tout autour pour le tissu. Elle n’est jamais collée : elle se retire pour
  être regarnie.

Il n’y a pas d’entretoises : les tenons et mortaises des traverses d’assise portent la
chaise. C’est pourquoi les traverses font 85 mm de haut : un pied de 45 mm ne laisse place
qu’à des tenons de 23 mm avant que les mortaises des deux traverses ne se rejoignent, si
bien que la résistance de l’assemblage vient de la hauteur de la traverse — un tenon plus
large, et plus d’épaulement à côté. Telle que générée, la chaise passe le contrôle de
résistance des assemblages des **Contrôles** à son coefficient de 3 dans toutes les
essences massives que propose le formulaire ; des traverses moins hautes, ou des pieds
plus fins, peuvent le faire échouer ([Contrôles de menuiserie](checks.md)).

## Tenon et mortaise en biais {#angled}

Les traverses de côté sont dessinées comme on les débite : leurs bouts sciés en biais,
parallèles aux faces des pieds qu’ils rencontrent, si bien que vue de dessus chaque
traverse est un parallélogramme, et la gauche et la droite penchent en sens contraires —
une paire. Chaque tenon sort d’équerre de son épaulement en biais, si bien que *les pieds
sont mortaisés d’équerre*, exactement comme pour la traverse avant, et tout l’angle est
dans la traverse : ses épaulements, et les joues de ses tenons, sont taillés à cet angle.
Le tenon quitte la longueur de la traverse à cet angle ; au-delà de 20° son fil serait trop
court pour tenir, et l’assemblage est refusé avec l’angle trouvé
([Assemblages](joinery.md#mortise-tenon)).

## À l’atelier {#shop}

Les fiches de débit nomment chaque opération, et donnent les angles où régler un gabarit :

- *La fiche d’une traverse de côté* débite le brut à la longueur du parallélogramme, puis
  chaque tenon « en biais de 6,7° » : scier les deux bouts à cet angle dans l’épaisseur de
  la traverse, parallèles entre eux, puis tailler épaulements et joues au gabarit à tenons,
  ou la traverse sur une cale, réglés au même angle. L’angle est celui de la traverse, si
  bien qu’un seul réglage fait tous les épaulements des deux traverses, la paire retournée
  bout pour bout.
- *La fiche d’un pied arrière* débite le brut assez large pour la courbe ; les mortaises
  du dossier sont creusées « penchées de 10° » : le long de la partie cintrée, tracées à la
  fausse équerre.
- Les pieds avant, la traverse avant, la traverse arrière d’assise, les traverses du
  dossier et les barreaux ont des tenons et mortaises ordinaires ; la fiche de l’assise
  perce les avant-trous des taquets, celle des tasseaux les vis.

La notice de montage colle d’abord le *cadre arrière* — pieds arrière, traverse arrière
d’assise et dossier —, puis le *cadre avant*, puis les *traverses de côté* qui les
relient, puis l’assise : retournée sur une assise massive et ses taquets vissés dedans, ou
une assise amovible posée dedans. Sa liste d’outils demande des cales de serrage taillées à l’angle des
traverses de côté, pour que les serre-joints tirent d’équerre à leurs épaulements. **Contrôles** ne trouve aucun défaut de mouvement du bois : l’assise est libre
de travailler, et chaque tenon n’est pas plus large que l’essence ne le permet en travers
du pied ([Contrôles de menuiserie](checks.md)).

## Pages liées {#related}

- [Le générateur de tables](table.md) : la même boîte pour un plateau sur quatre pieds.
- [Assemblages](joinery.md) : les tenons et mortaises seuls.
