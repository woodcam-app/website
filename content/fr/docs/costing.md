---
title: "Chiffrage et devis"
weight: 29
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Le travail chiffré ligne par ligne — débit, chants, quincaillerie, temps CN, main-d’œuvre — avec la marge, la TVA et le total, et un devis en PDF."
source: "docs/user/fr/costing.md"
---
**Atelier › Coût** chiffre ce qui est à l’écran — la pièce, ou tout l’assemblage — ligne
par ligne : les panneaux et planches dans lesquels il est débité, les chants, la
quincaillerie, le temps de la défonceuse CN et le temps à l’établi, puis votre marge, la
TVA et le total dans votre devise. **Enregistrer le devis…** imprime les mêmes chiffres en
un devis pour votre client, en PDF.

Chaque prix est le vôtre : le panneau n’en invente aucun. Une ligne sans prix est marquée
*non chiffré*, laissée hors du total, et porte un champ pour taper son prix : le total
n’est jamais incomplet sans le dire.

## Ouvrir le panneau Coût {#open}

Cliquez sur **Coût** dans l’onglet **Atelier**, groupe **Chiffrage**, ou trouvez-le avec
`Ctrl K`. Dans la fenêtre de pièce, il chiffre la pièce seule ; dans la fenêtre
d’assemblage, chaque pièce que l’assemblage place, un exemplaire par occurrence, avec la
quincaillerie de ses assemblages et ferrures. Rien n’est à choisir. Le panneau suit chaque
modification : changez la largeur du caisson, et les panneaux, les chants et le total
suivent.

## Ce qu’est chaque ligne {#lines}

Les lignes viennent en cinq rubriques, chacune avec son sous-total :

- *Débit* : les pièces sont placées sur les panneaux et planches du catalogue de débit,
  comme le [plan de débit](shop.md#stock-layout) les commencerait — le débit dont la pièce
  est faite, ou celui de sa matière et de son épaisseur, à la plus petite taille où entre
  sa plus longue pièce. Chaque panneau ou planche entamé est acheté : *1 panneau*,
  *3 planches*. Une pièce qu’aucun débit du catalogue ne peut fournir — une pièce dans un
  bois que le catalogue ne vend pas — est non chiffrée ; ajoutez ce débit au
  [catalogue](stock.md#catalog) pour la chiffrer.
  Le calepinage ôte d’abord de chaque chant le délignage de **Fichier › Préférences › Plan
  de débit**, 10 mm au départ : une pièce de toute la largeur d’un panneau n’est chiffrée
  qu’avec un délignage à 0.
- *Placage de chant* : chaque chant plaqué de chaque exemplaire, par matière et
  épaisseur, plus 10 % pour l’affleurage, à son prix au mètre.
- *Quincaillerie* : les tourillons, charnières, coulisses, excentriques et vis de la
  nomenclature, à leur prix unitaire. Les coulisses s’achètent, et se chiffrent, par paire.
- *Usinage CN* : le temps de cycle de chaque pièce sur votre défonceuse, chaque
  exemplaire, au taux CN. Le temps est celui de la [simulation](simulation.md), avec les
  réglages du [panneau G-code](cnc.md#settings) et la machine des Préférences.
- *Main-d’œuvre* : montage et finition, au taux de main-d’œuvre. Tant que vous ne tapez
  pas les heures, elles sont *estimées* : 10 minutes par pièce placée, 5 par charnière,
  coulisse, excentrique ou ferrure de suspension, une demi-minute par tourillon, vis ou
  taquet, et pour la finition 20 minutes par mètre carré de toutes les faces de toutes les
  pièces. Tapez **Montage (h)** ou **Finition (h)** au-dessus des lignes pour facturer vos
  propres heures ; videz le champ pour revenir à l’estimation. Les minutes se règlent aussi
  dans les Préférences.

Sous les lignes : le **Sous-total**, la *Marge* ajoutée dessus, le **Total HT**, la
*TVA*, et le **Total TTC**. Chaque ligne est arrondie au centime et les totaux sont la
somme des lignes : le devis tombe juste sur le papier comme à l’écran.

## Taper un prix {#prices}

Chaque ligne de débit, de chant et de quincaillerie a un champ **Prix**. Tapez le prix et
appuyez sur `Entrée` : la ligne est chiffrée, le total suit, et le prix est gardé pour
tous les travaux suivants.

- Le *débit* se chiffre sur son entrée du catalogue, dans l’unité où vous l’achetez : un
  panneau **le panneau** ou **le m²**, le bois **le pied-planche**, **le m³** ou
  **le mètre**. Un panneau chiffré au panneau a ce prix dans sa première taille ; une autre
  taille de la même entrée est chiffrée à sa surface. Au pied-planche, le volume d’une
  planche est sa taille réelle à la vente : un 2x4 × 8 ft fait 1½ × 3½ × 96 po, soit
  3,5 pieds-planche.
- Un *chant* se chiffre **le mètre**, par son nom de matière et son épaisseur : le même
  nom et la même épaisseur sur un autre travail, c’est le même rouleau.
- La *quincaillerie* se chiffre **l’unité**, ou **la paire** pour les coulisses, article
  par article : une charnière à 110° et une à 165° sont deux prix.
  Une [référence catalogue](joinery.md#hardware-catalogue) se chiffre comme référence : sa
  ligne la nomme — « 4 × charnière invisible 35 mm, 110°, à visser, Blum 71B3550 ; avec
  Blum 173L6100 … » — et le prix de la charnière générique ne la chiffre pas. Chiffrez la
  référence avec ce que sa ligne dit acheter avec elle, l’embase ou le dispositif de
  couplage.

Videz le champ et appuyez sur `Entrée` pour retirer un prix : la ligne redevient *non
chiffré*. Un prix de 0 est un prix — une chute que vous avez déjà — et reste un prix.

## Les taux de l’atelier {#rates}

**Fichier › Préférences…** a une rubrique **Chiffrage** :

- **Devise** : euro, dollar américain ou dollar canadien. Les prix se tapent dans cette
  devise ; rien n’est converti.
- **Panneaux** : **Facturés entiers**, chaque panneau entamé acheté entier, ou
  **Facturés à la surface × coefficient de chute**, pour un atelier qui garde ses chutes : la surface
  des pièces fois le **Coefficient de chute** (1,15 sauf autre choix) au prix du panneau
  au mètre carré.
- **Taux CN (de l’heure)**, 60 sauf autre choix, et **Taux main-d’œuvre (de l’heure)**, 45.
- **Marge (%)**, 30, ajoutée au sous-total, et **TVA (%)**, 20, sur le total HT.
- **Chute de chant (%)**, et les minutes de l’estimation : **Montage par pièce (min)**,
  **Par charnière, coulisse ou excentrique (min)**, **Par tourillon, vis ou taquet (min)**
  et **Finition par m² (min)**.

## Enregistrer un devis {#quote}

Sous les totaux, tapez pour qui est le devis dans **Client** — un nom et une adresse, une
ligne chacun — puis sa **Référence** et sa **Date** (celle du jour sauf autre choix).
Cliquez sur **Enregistrer le devis…** et choisissez où : le PDF reprend les chiffres du
panneau pour le travail tel qu’il est, dans la langue des documents d’atelier, sous le
titre *Devis* : chaque rubrique avec ses lignes et son sous-total, puis le sous-total, la
marge, le total HT, la TVA et le total TTC. Un devis qui a une ligne non chiffrée dit en
rouge combien manquent à son total. Un long travail continue sur d’autres pages,
numérotées, ses totaux réunis sur la dernière.

Le client et la référence sont retenus pour le devis suivant ; ils ne sont pas enregistrés
dans la pièce ni l’assemblage.
