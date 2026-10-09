---
title: "Assemblages"
weight: 12
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Tourillons, tenon et mortaise, vis en poche, lamelles, Dominos, queues d’aronde, et quincaillerie de caisson."
source: "docs/user/fr/joinery.md"
---
Un assemblage se fait entre deux pièces, donc là où se trouvent les deux : dans un
assemblage (le document). Chaque assemblage usine les deux pièces — des trous de
tourillons dans chacune, un tenon sur l’une et sa mortaise dans l’autre — et la fiche de
débit, le plan et le G-code de chaque pièce portent ce travail. Cette page présente les
six assemblages et la quincaillerie de caisson.

## Avant un assemblage : un document d’assemblage {#assembly}

- Depuis une pièce, **Montage › Vers assemblage** commence un assemblage où la pièce est
  placée. **Fichier › Nouvel assemblage** en commence un vide ; **Ajouter pièce…** place un
  fichier `.wcam`, **Pièce ouverte** une copie de la pièce en cours de dessin.
- **Fichier › Nouveau caisson…** construit tout un caisson bas d’après ses dimensions —
  côtés, dessous, dessus, tablettes et panneau de fond, assemblés par tourillons (ou par
  Dominos ou lamelles), rainurés pour le fond, percés en ligne et plaqués — prêt pour
  l’atelier.
- Le **Caisson d’exemple** de l’écran d’accueil, ce sont deux côtés et une tablette, déjà
  placés.

Un assemblage tient une **contrainte de coïncidence** : deux faces en contact, comme le
bout d’une tablette contre un côté. Vous pouvez faire la contrainte d’abord avec
**Contraintes**, ou choisir les deux faces dans le formulaire de l’assemblage : la
contrainte est faite avec lui, en une seule étape.

## Ajouter un assemblage {#add}

1. Dans la fenêtre d’assemblage, dans **Montage › Assembler**, cliquez l’assemblage :
   **Tourillons**, **Tenon-mortaise**, **Vis en poche**, **Lamelles**, **Dominos** ou
   **Queues d’aronde**.
2. **Tient** : choisissez une contrainte dans la liste, ou laissez **Deux faces choisies
   dans la vue** et cliquez la première face, puis la face qu’elle touche.
3. Réglez ses valeurs (ci-dessous), et si vous voulez un **Nom** et le **Collage au
   montage**.
4. Le formulaire dit ce qu’il donnera — « Donnera 3 tourillons Ø8×30 mm » — ou pourquoi il
   ne sera pas usiné. Cliquez sur **Ajouter l’assemblage**.

![Le formulaire Tourillons à côté du caisson d’exemple](docs/img/fr/joinery-dowel-form.png)

L’assemblage apparaît dans la liste **Assemblages**. Cliquez-le pour le modifier ; son ✕
le supprime au second clic. Un assemblage que les pièces ne peuvent pas recevoir est gardé
et marqué « non usiné », avec la raison, et les pièces sont dessinées sans lui jusqu’à ce
que vous le répariez. **Suspendu** garde un assemblage sans l’usiner.

## Les assemblages {#kinds}

### Tourillons {#dowels}

L’assemblage courant du caisson : une tablette, un dessous ou un dessus sur un côté. Une
rangée de tourillons dans le sens long du contact, ceux des extrémités **Depuis les
bouts**. **Diamètre** (8 mm au départ), **Longueur du tourillon** (30), **Profondeur dans
la première pièce** (12 ; la seconde est percée du reste), et **Répartition** : **Ce
nombre** de tourillons, ou **Cet entraxe**.

La fiche de débit liste chaque trou depuis les repères, au nom de l’assemblage :

![Le côté gauche du caisson : ses trous de tourillons listés depuis le bout et le chant marqués](docs/img/fr/joinery-dowels-cut-sheet.svg)

### Tenon et mortaise {#mortise-tenon}

Pour les cadres, les pieds et les traverses. Dessinez la traverse à sa longueur visible,
d’épaulement à épaulement, et posez la contrainte de son bout contre le pied :
l’assemblage ajoute le tenon à ce bout et creuse la mortaise dans le pied. **Épaisseur du
tenon** (10), **Largeur du tenon** (40), **Longueur du tenon** (25), **Jeu de la mortaise**
(2 mm plus profonde que le tenon, pour la colle), et **Tenon sur** — la pièce de la
contrainte qui le porte. La fiche de débit dimensionne le brut de la traverse avec ses
tenons et dit où vont les épaulements.

### Vis en poche {#pocket-screws}

Un cadre de façade, une traverse sur un pied, un caisson rapide. Des perçages obliques
dans une seule pièce (**Percé dans**), depuis sa face basse ou haute (**Depuis sa**), avec
l’**Angle du gabarit** (15°), la **Longueur de vis** (32), le **Lamage** (9,5) et
l’**Avant-trou** (3,5). La fiche de débit les implante pour le gabarit et totalise les vis
à prévoir.

### Lamelles {#biscuits}

Pour aligner des panneaux et les assemblages légers de caisson. Des rainures de
lamelleuse correspondantes dans les deux pièces : taille de **Lamelle** n° 0, n° 10 ou
n° 20, **Depuis les bouts**, et combien ou à quel entraxe.

### Dominos {#dominos}

Des tenons rapportés taillés à la fraiseuse Domino : taille de **Domino** de 4×20 à 10×50,
**Depuis les bouts**, la répartition, et **Longueur en plus, seconde pièce** — le réglage
large de la machine, qui laisse les pièces se mettre en ligne.

### Queues d’aronde {#dovetails}

Deux planches en angle, bout contre face : un tiroir, une boîte, le dessus d’un caisson.
La planche dont le bout est abouté reçoit les queues, celle contre laquelle elle bute les
tenons. **Type** : **Traversantes** ou **À recouvrement** (avec le **Recouvrement des
queues**) ; **Répartition** : **Ce nombre** de queues ou **Autant qu’il en tient de cette
largeur** ; **Largeur des tenons, petit bout** et **Pente** (`1:6`, `1:8` ou en degrés). La
fiche de débit donne le trait de base à tracer et la répartition, « queues d’aronde
traversantes, 4 queues 1:6 ».

## Collage {#glue}

**Collage au montage** indique à la notice de montage si cet assemblage est collé : **Selon
le type d’assemblage**, **Coller**, **Montage à blanc, sans colle**, ou **Jamais de colle :
il se démonte** pour un meuble démontable.

## Quincaillerie de caisson {#hardware}

**Montage › Quincaillerie** pose une **Charnière invisible 35 mm**, une **Coulisse de
tiroir**, un **Excentrique**, une **Vis confirmat**, une **Vis à bois** ou un **Taquet**.
Cliquez là où elle va — le dos de la porte près du chant de charnière, l’intérieur du côté
près de l’avant — puis, pour tout sauf un taquet, la face de la seconde pièce : le côté du
caisson où se visse l’embase d’une charnière, le caisson de tiroir que porte une coulisse.
Le formulaire cale la position sur les lignes usuelles (le boîtier d’une charnière à 4 mm
du chant et 100 mm du bout, les taquets sur la ligne du système 32) et laisse les nombres
modifiables. Les trous sont percés dans les deux pièces, et les ferrures listées sous
**Quincaillerie à commander**.

## Dépannage {#troubleshooting}

Un assemblage qui ne peut pas être taillé est gardé, marqué en échec dans la liste des
assemblages avec sa raison, et les pièces sont dessinées sans lui :

- *les faces ne se touchent pas* : l’assemblage demande que les deux pièces soient
  contraintes face contre face. Ajoutez une contrainte de coïncidence et **Résoudre**, puis
  l’assemblage se taille.
- *trop épais* ou *trop long* pour une pièce : le tourillon, le tenon ou le Domino ne
  tient pas dans la planche où il entre. Rendez-le plus petit ou plus court.
- *une face qu’il nomme a disparu* : une modification de l’une des pièces a enlevé la face
  sur laquelle l’assemblage était posé. Supprimez l’assemblage et ajoutez-le de nouveau.

Suspendre un assemblage le garde sans le tailler pendant que vous réparez les pièces.

## Pages liées {#related}

- [Usinages](operations.md) : les usinages d’une pièce seule.
- [Placage de chant](edge-banding.md) : les panneaux plaqués sur la fiche de débit.
- [Exemples](examples.md#cabinet) : le caisson par défaut, éclaté, avec sa nomenclature.
- [Assembler les pièces](assemblies.md#mates) : les contraintes, et vérifier que les
  pièces ne se chevauchent pas.
- [Le générateur de caissons](cabinet.md) : le caisson, assemblages compris, d’après ses
  dimensions.
- [CNC : outils et G-code](cnc.md#joints) : les trous et mortaises des assemblages dans
  les programmes.
