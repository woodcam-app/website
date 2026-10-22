---
title: "Le générateur de lits"
weight: 22
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Un lit autour d’un matelas européen ou américain, des longerons sur ferrures ou boulons de lit, des lattes ou un plateau, et une tête de lit."
source: "docs/user/fr/bed.md"
---
**Fichier › Nouveau lit…** construit tout un lit autour d’un matelas : quatre pieds, les
longerons et traverses entre eux, ce sur quoi repose le matelas, et une tête de lit si vous
en voulez une, avec les assemblages et la quincaillerie qui les tiennent. Les longerons se
démontent des pieds, si bien que le lit passe une porte en morceaux. Le résultat est un
assemblage ordinaire de pièces ordinaires, et la quincaillerie est nommée — un **Boulon de
lit** ou une **Ferrure de lit à crochets** — si bien que la nomenclature la commande et que
les fiches de débit percent pour elle.

## La boîte Nouveau lit {#dialog}

| Champ | Ce qu’il règle | Au départ |
|---|---|---|
| **Nom** | le nom de l’assemblage | Bed |
| **Matelas** | une taille européenne (90 × 190 à 200 × 200 cm), américaine (Twin à California King) ou **Taille sur mesure** | Europe 160 × 200 cm, ou Queen en pouces |
| **Largeur du matelas**, **Longueur du matelas** | la taille du matelas (affichées pour une taille sur mesure ; celle d’une taille courante y est recopiée quand vous la choisissez) | 1600, 2000 mm |
| **Jeu autour du matelas** | l’espace laissé tout autour, jusqu’aux pieds | 5 mm |
| **Pieds et longerons** | l’essence des pieds, des longerons et de la tête de lit | chêne |
| **Pied** | la section carrée des pieds | 70 mm |
| **Hauteur des pieds côté pieds**, **Hauteur des pieds côté tête** | du sol au haut de chaque pied | 500, 1000 mm |
| **Dessus des longerons au sol**, **Hauteur des longerons**, **Épaisseur des longerons**, **Retrait des longerons** | où est le chant supérieur des longerons, leur taille, et de combien leur face extérieure est en retrait de celle des pieds | 380, 160, 30, 10 mm |
| **Longerons fixés par** | **Ferrures de lit à crochets** ou **Boulons de lit et écrous cylindriques** ([Les longerons se démontent](#rails)) | Ferrures de lit à crochets |
| **Le matelas repose sur** | **Des lattes sur tasseaux** ou **Un plateau sur tasseaux** | Des lattes sur tasseaux |
| **Tasseaux, lattes et poutre** | l’essence des tasseaux, des lattes, de la poutre centrale et de ses pieds | pin |
| **Matelas encastré sous les longerons** | du dessus des longerons au dessus des lattes (ou du plateau) | 30 mm |
| **Largeur des lattes**, **Épaisseur des lattes**, **Écart maximal entre lattes** | la taille des lattes, et l’écart le plus grand entre deux (affichés avec des lattes) | 70, 20, 60 mm |
| **Épaisseur du plateau**, **Plateau** | l’épaisseur du plateau et son panneau (affichés avec un plateau) | 18 mm, contreplaqué de bouleau |
| **Tête de lit** | une tête de lit entre les pieds côté tête | cochée |
| **Style de tête de lit** | **À lattes** ou **À panneau** (affiché avec une tête de lit) | À lattes |

Chaque champ est vérifié pendant la saisie : un champ hors limites est marqué en rouge
avec la raison — un longeron si en retrait que le pied n’a plus de place pour sa ferrure et
le tenon de la traverse, des pieds plus bas que les longerons, un longeron trop étroit pour
son tasseau, trop peu de place sous les longerons, un pied côté tête trop court pour une
tête de lit — et **Créer** attend que tout soit juste. La **Liste de débit** sous les champs
donne la taille de chaque pièce, tenons compris ; la vue derrière la boîte montre le lit
dès que vous arrêtez de taper. **Créer** l’ouvre comme un nouvel assemblage non enregistré,
en demandant d’abord si l’assemblage à l’écran a du travail non enregistré.

## Ce qu’il construit {#builds}

- *Le cadre est fait autour du matelas* : l’ouverture entre les faces intérieures des pieds
  est le matelas plus le **Jeu autour du matelas** tout autour, si bien qu’un pied ne se
  trouve jamais dans un coin du matelas. Un matelas de 160 × 200 cm avec des pieds de
  70 mm donne un lit de 1750 × 2150 mm.
- *Quatre pieds*, chacun une pièce à part — un droit et un gauche à chaque bout, comme les
  fait l’atelier, puisque le longeron arrive sur une face et la traverse sur la voisine, en
  miroir d’un côté à l’autre.
- *La traverse côté pieds et la traverse côté tête*, en travers entre les pieds, collées à
  tenon et mortaise à chaque bout : chaque bout du lit est d’une pièce. Le tenon s’arrête
  avant la quincaillerie du longeron dans le même pied.
- *Deux longerons*, une pièce faite deux fois, en about contre les pieds et tenus par des
  ferrures ou des boulons de lit.
- *Un tasseau* collé et vissé le long de l’intérieur de chaque longeron, arrêté juste avant
  les pieds.
- *Des lattes* en travers du lit sur les tasseaux, réparties également à un écart d’au plus
  l’**Écart maximal entre lattes**, une vis à chaque bout dans son tasseau ; ou *un plateau*
  posé sur les tasseaux, en deux moitiés qui se rejoignent sur la poutre centrale quand le
  lit est plus large qu’un panneau.
- *Une poutre centrale*, quand l’écart entre les longerons dépasse un mètre, de la
  traverse côté pieds à la traverse côté tête sous le milieu des lattes, accrochée à chacune
  par une ferrure de lit et posée sur deux pieds tourillonnés dessous.
- *Une tête de lit*, si cochée : une traverse entre les pieds côté tête 40 mm sous leur
  haut, assemblée à tenon, et entre elle et la traverse côté tête soit des lattes debout
  tourillonnées aux deux bouts, soit un panneau de contreplaqué de bouleau de 12 mm qui
  flotte dans une rainure le long de chaque traverse.

Chaque pièce est fixée là où elle est placée. Les contacts qui portent quelque chose sont
contraints : les assemblages des traverses, les longerons contre les pieds (jamais collés :
la quincaillerie les tient), et les lattes, le plateau et la poutre posés sur ce qui les
porte, jamais collés.

## Les longerons se démontent {#rails}

- **Ferrures de lit à crochets** : une paire de plaques d’acier de 100 mm à chaque bout de
  chaque longeron, l’une encastrée dans la face du pied avec deux fentes, l’autre dans le
  bout du longeron avec deux crochets qui s’y engagent. Les fiches de débit percent deux
  avant-trous pour chaque plaque et, derrière la plaque du pied, un trou de 12 mm pour
  chaque crochet. Le longeron se soulève sans outil.
- **Boulons de lit et écrous cylindriques** : un boulon de lit M10 à travers chaque pied
  depuis sa face extérieure jusque dans le bout du longeron, sa tête dans un lamage de
  25 mm, serré par un écrou cylindrique dans un perçage de 20 mm depuis la face intérieure
  du longeron, au-dessus du tasseau. Le boulon est le plus court du commerce qui entre de
  80 mm dans le longeron : 150 mm pour un pied de 70 mm. Une clé plate de 17 le démonte.

Les entailles peu profondes des plaques sont laissées à la défonceuse et à un gabarit :
les fiches de débit percent les trous, pas les entailles.

Les deux sont de la quincaillerie que vous pouvez aussi poser à la main avec **Ajouter la
quincaillerie** sur n’importe quel pied et longeron : un **Boulon de lit** demande la face
extérieure du pied, puis le bout du longeron, et perce son écrou cylindrique par-dessous
le longeron ; une **Ferrure de lit à crochets** demande la face du pied contre laquelle
bute le longeron, puis le bout du longeron.

## À l’atelier {#shop}

Les fiches de débit nomment chaque opération : les mortaises dans les pieds, les tenons des
traverses, les trous de tourillons ou les rainures du panneau de la tête de lit, les
avant-trous et les trous des crochets des ferrures, ou le trou lamé du boulon, son trou
dans le bout du longeron et le perçage de l’écrou cylindrique. Le plan de débit place le
cadre sur des planches et le plateau sur des panneaux. La nomenclature commande les
ferrures par paires de plaques ou les boulons de lit avec leurs écrous, et les vis des
tasseaux et des lattes ([Documents d’atelier](shop.md)). La notice de montage colle d’abord
le bout côté pieds et le bout côté tête, puis met les longerons et leurs tasseaux entre
eux, puis la poutre et les lattes ; sa liste d’outils demande une clé plate quand il y a
des boulons de lit. **Contrôles** ne trouve aucune latte ni aucun plateau qui fléchisse
sous la charge de tablette de l’atelier ([Contrôles de menuiserie](checks.md)).

## Pages liées {#related}

- [Le générateur de tables](table.md) : la même boîte pour un plateau sur quatre pieds.
- [Assemblages](joinery.md) : tenons et mortaises, et tourillons, pour eux-mêmes.
- [Assembler les pièces](assemblies.md) : la quincaillerie posée à la main.
