---
title: "La cuisine"
weight: 21
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Meubles bas et hauts le long d’un mur d’après un seul formulaire, fileurs, socle et plan de travail, et un angle en L avec un meuble d’angle."
source: "docs/user/fr/kitchen.md"
---
**Fichier › Nouvelle cuisine…** dispose une rangée de meubles de cuisine le long d’un mur
d’après un seul formulaire : des meubles bas sur un socle en retrait, des meubles hauts
au-dessus, des fileurs là où les largeurs standard n’arrivent pas, un plan de travail, et
si vous le voulez un angle en L avec un meuble d’angle aveugle. Chaque meuble est celui du
[générateur de caissons](cabinet.md), fait de la largeur que demande sa place : ses
rainures, ses taquets, ses tourillons et ses charnières sont ceux que lui donnerait
Nouveau caisson, et toute la cuisine est un seul assemblage : une liste de débit, un
plan de débit, un devis.

## La boîte Nouvelle cuisine {#dialog}

| Champ | Ce qu’il règle | Au départ |
|---|---|---|
| **Nom** | le nom de l’assemblage | Kitchen |
| **Longueur du mur** | le mur principal que la rangée remplit | 3000 mm |
| **Bout gauche**, **Bout droit** | ce que chaque bout de la rangée rencontre : **Contre un mur (fileur à scribe)** ou **Libre** | contre un mur, les deux |
| **Angle en L à gauche, meuble d’angle aveugle** | une seconde rangée sur un mur en retour au bout gauche ([L’angle en L](#corner)) | non coché |
| **Longueur du mur en retour**, **Bout du retour** | le mur en retour, mesuré depuis la face du mur principal, et ce que son autre bout rencontre | 2400 mm, contre un mur |
| **Largeur du meuble d’angle**, **Fileur d’angle** | le meuble d’angle, et le fileur entre les deux rangées | 1000 mm, 50 mm |
| **Largeurs standard** | les largeurs parmi lesquelles les meubles sont choisis, séparées par des virgules | 300 à 900 mm (9 à 36 po de 3 en 3 en pouces) |
| **Fileur le plus étroit** | le moins qu’on donne à un fileur à scribe contre un mur | 25 mm |
| **Caissons**, **Épaisseur des panneaux** | le panneau des caissons et son épaisseur | contreplaqué bouleau, 18 mm |
| **Portes et fileurs** | le panneau des portes pleines et des fileurs | contreplaqué bouleau |
| **Hauteur des meubles bas**, **Profondeur des meubles bas** | les meubles bas, socle compris | 870 mm, 560 mm |
| **Socle en retrait**, **Hauteur du socle**, **Retrait du socle** | le socle sous chaque meuble bas | coché, 150 mm, 50 mm |
| **Meubles hauts**, **Hauteur des meubles hauts**, **Profondeur des meubles hauts**, **Meubles hauts au-dessus du sol** | la rangée au mur et la hauteur où elle est accrochée | coché, 720 mm, 320 mm, 1450 mm |
| **Plan de travail**, **Matériau du plan de travail**, **Épaisseur du plan de travail** | le plan de travail : **Stratifié**, **Bois massif** ou **Pierre** | coché, stratifié, 30 mm |
| **Débord à l’avant**, **Débord à un bout libre** | de combien le plan dépasse l’avant des caissons, et un bout libre | 40 mm, 20 mm |

Chaque champ est vérifié pendant la saisie, comme dans Nouveau caisson : un mur trop
court pour aucun meuble, une largeur qui n’est pas une dimension, un meuble d’angle trop
étroit pour sa partie aveugle sont marqués avec la raison, et **Créer** attend que tout
soit juste. La **Liste de débit** sous les champs est celle de toute la cuisine, la même
pièce de la même taille comptée ensemble. La vue derrière la boîte montre la cuisine un
moment après la dernière frappe — une cuisine se construit en quelques secondes — et
**Créer** l’ouvre comme un nouvel assemblage, pas encore enregistré.

## Comment un mur est rempli {#filling}

Les meubles sont choisis parmi les **Largeurs standard** : autant de mur qu’ils peuvent
couvrir, avec le moins de meubles possible, les plus larges d’abord depuis la gauche. Le
reste va aux fileurs :

- Un bout *contre un mur* reçoit toujours un fileur à scribe d’au moins **Fileur le plus
  étroit**, pour qu’une porte ou un tiroir dégage le mur ; on l’ajuste au mur sur
  place. Le reste est partagé également entre les bouts contre un mur.
- Un bout *libre* n’en reçoit pas : la rangée s’arrête sur le côté du meuble, et le plan
  de travail le dépasse. Ce n’est que quand aucun bout n’est contre un mur que le reste va
  à un fileur au bout libre — ou que les meubles remplissent le mur exactement.

La rangée remplit donc toujours la longueur saisie, au centième près. Un mur de 3000 mm
entre deux murs prend des meubles de 900, 800, 800 et 450 mm et un fileur de 25 mm à chaque
bout. Un meuble jusqu’à 600 mm de large a une porte, ferrée du côté le plus proche de son
bout de rangée ; un plus large en a deux. Les meubles hauts sont remplis de la même
façon le long de leur propre rangée : sur un mur droit, ils s’alignent sur les meubles
bas.

## Ce qu’elle construit {#builds}

- *Les meubles bas*, chacun un caisson du générateur avec une tablette mobile, un socle et
  des portes pleines posées au-dessus du socle sur charnières invisibles. Le côté gauche
  de chacun est fixe là où la rangée le met : dans la cuisine, on les visse entre eux
  et au mur, ce qui ne change rien à ce que l’atelier fabrique.
- *Les meubles hauts*, avec leur fond en retrait pour le rail d’accrochage comme le meuble
  haut de Nouveau caisson, accrochés à **Meubles hauts au-dessus du sol**, le dos au mur.
- *Les fileurs*, des panneaux du bois des portes, debout dans le plan des portes, aussi
  hauts que les portes : du dessus du socle au dessus du caisson sur la rangée basse.
  Chaque meuble bas garde sa plinthe en retrait ; le pied du fileur reste ouvert pour la
  plinthe coupée à longueur sur place.
- *Le plan de travail*, une pièce par mur, posée sur le dessus des meubles bas : aussi
  long que la rangée, plus **Débord à un bout libre** au-delà d’un bout libre, et aussi
  profond que les meubles plus **Débord à l’avant**. Il porte le nom de son matériau —
  « Countertop (laminate) » — et en est fait : hêtre pour le bois massif, l’âme en
  aggloméré pour le stratifié, quartz reconstitué pour la pierre, que l’atelier commande
  au marbrier plutôt que de la couper.

## L’angle en L {#corner}

Cochez **Angle en L à gauche, meuble d’angle aveugle** et le bout gauche du mur principal
rencontre un mur en retour. La rangée en retour est disposée le long de celui-ci, le dos
de ses meubles contre ce mur.

La rangée principale commence dans l’angle par un *meuble d’angle aveugle*. La rangée en
retour se tient devant son bout gauche, si bien que cette partie de sa face est aveugle :
un *panneau aveugle* la couvre, aussi large que la profondeur du retour, ses portes et le
fileur d’angle. L’unique porte du meuble couvre le reste et est ferrée du côté ouvert, et
sa tablette court sur toute la largeur intérieure : ce qu’on range dans l’angle s’atteint
en passant la main derrière la porte. La rangée en retour s’arrête à la porte du meuble
d’angle, un *fileur d’angle* entre les deux pour que les poignées des deux rangées se
dégagent.

Le plan de travail principal entre dans l’angle sur toute sa profondeur ; celui du
retour vient buter contre son chant avant. En haut, l’angle reste ouvert : aucune des
deux rangées ne s’approche de l’angle plus que la profondeur de l’autre, ses portes et le
fileur d’angle, le même écart que la rangée basse.

### Les portes près de l’angle {#corner-doors}

Une porte à l’angle s’ouvre vers les portes de l’autre rangée, et sur ses charnières de
110° elle passerait le fileur jusqu’à elles ou leurs poignées. Le meuble voisin de l’angle
— le dernier de la rangée en retour, en bas comme en haut, et le premier de la rangée
principale en haut — ferre donc ses portes pour l’angle :

- *Une porte seule* est ferrée du côté opposé à l’angle, quel que soit le bout de la
  rangée le plus proche, pour s’ouvrir en s’en écartant. La porte du meuble d’angle
  aveugle l’est déjà.
- *D’une paire*, le vantail côté angle garde ses charnières de ce côté, mais un
  *limiteur d’ouverture* clipsé sur chacune de ses charnières le retient à peu près
  d’équerre : sur des charnières génériques un limiteur à 90°, acheté sur description ;
  sur des charnières Blum CLIP top le limiteur de Blum, 70T3553, qui les retient à 86°.
  Les limiteurs figurent sur la liste d’achat et au devis avec les charnières, la fiche
  de débit et l’étape de montage les nomment, et le contrôle d’ouverture n’ouvre ce
  vantail que jusqu’où son limiteur le laisse aller.

Avec le fileur d’angle de 50 mm, toutes les portes de la cuisine s’ouvrent sans rien
heurter et **Contrôles**, dans l’onglet **Montage**, n’a rien à signaler
([Contrôles de menuiserie](checks.md)). Le fileur est là pour les poignées : faites-le
plus étroit que la saillie d’une poignée — 25 mm, ou rien — et le contrôle nomme les
portes dont les poignées se rencontrent.

## À l’atelier {#shop}

La cuisine est un seul travail. Les fiches de débit en ont une pour chaque pièce de chaque
meuble, le panneau aveugle et les fileurs compris ; le plan de débit place toute la
cuisine ensemble, si bien que les meubles partagent les panneaux ; les étapes de
montage placent chaque pièce ; et le devis chiffre d’un coup les panneaux, la
quincaillerie et la main-d’œuvre de la cuisine, le plan de travail sur sa propre ligne par
son matériau ([Documents d’atelier](shop.md), [Chiffrage](costing.md)). Un long plan de
travail se place sur un plan brut : ajoutez-en un de sa longueur au catalogue de stock
([Stock](stock.md)).

## Exemple complet : une cuisine en L {#example}

Cochez **Angle en L à gauche, meuble d’angle aveugle** et laissez tout le reste tel qu’il
s’ouvre :

| | Mur | Se remplit de |
|---|---|---|
| Principal, bas | 3000 mm | le meuble d’angle de 1000 mm, puis 900, 600, 450 et un fileur à scribe de 50 mm au mur de droite |
| Retour, bas | 2400 mm | un fileur à scribe de 72 mm au mur du fond, 900 et 800, puis le fileur d’angle de 50 mm et la porte du meuble d’angle |
| Principal, haut | 3000 mm | à partir de 388 mm de l’angle : 900, 900, 450, 300 et un fileur de 62 mm |
| Retour, haut | 2400 mm | un fileur de 62 mm, 900, 600 et 450, arrêtés à 388 mm du mur principal |

Le panneau aveugle fait 628 mm de large moins ses jeux : les 560 mm de profondeur du
retour, ses portes de 18 mm et le fileur d’angle de 50 mm. Les rangées hautes gardent le
même écart à l’angle : les 320 mm de profondeur de l’autre rangée, ses portes de 18 mm et
le fileur, 388 mm.

À l’angle, le meuble bas de 800 mm du retour et le premier meuble haut de 900 mm de la
rangée principale retiennent chacun leur vantail côté angle à 90° par un limiteur — quatre
limiteurs sur la liste d’achat — et le meuble haut de 450 mm du retour ferre sa porte du
côté opposé.

## Pages liées {#related}

- [Le générateur de caissons](cabinet.md) : chaque meuble de la cuisine, et ses champs un à un.
- [Documents d’atelier](shop.md) : fiches de débit, plan de débit et nomenclature de la cuisine.
- [Chiffrage](costing.md) : le devis de toute la cuisine.
