---
title: "Essai de charge"
weight: 17
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Des poids en kg ou en lb posés sur des faces, et où l’ouvrage fléchit, ce que porte chaque appui et où il casserait."
source: "docs/user/fr/load-test.md"
---
**Essai de charge** pose des poids sur une pièce ou un assemblage et montre ce qu’ils lui
font : où il fléchit, de combien, ce que porte chaque pied ou appui, à quel point chaque
assemblage travaille, et où le bois casserait. Il est dans le groupe **Contrôler** — sur
l’onglet **Forme** d’une pièce, sur l’onglet **Montage** d’un assemblage — et `Ctrl K` le
trouve.

Un essai de charge est un contrôle, pas une garantie. Il calcule l’ouvrage tel que le bois
se comporte le jour où le poids est posé, avec un coefficient de sécurité en plus ; il ne
connaît ni le nœud, ni le joint de colle maigre, ni le fluage des années, ni le coup de
pied dans un pied de table. Lisez-le comme l’œil d’un menuisier expérimenté lirait
l’ouvrage — et là où il dit *de justesse*, construisez plus solide.

## Poser des poids {#weights}

Cliquez **Poser un poids**, puis la face où il repose : le poids est centré où vous avez
cliqué. Sa masse et sa forme sont les champs sous les boutons — un rectangle
(largeur le long de la pièce, profondeur en travers) ou un disque — réglés avant de
cliquer, ou après : cliquez un poids dans la liste pour reprendre ses valeurs dans les
champs, modifiez-les, et **Appliquer** les lui remet. La × à côté d’un poids le retire.

Tapez la masse comme vous la diriez : `20`, `20 kg`, `500 g`, `45 lb`. Un nombre seul est
en kilogrammes dans un document métrique et en livres dans un document impérial ; une unité
tapée avec lui l’emporte toujours. Les dimensions sont dans les unités du document.

Un poids tire toujours droit vers le bas, quelle que soit l’orientation de sa face : posé
sur le côté d’une traverse, il y est suspendu, comme un manteau à une patère.

Les poids sont enregistrés avec le document, et chaque changement s’annule. Un poids suit
sa face au fil des modifications : une tablette rendue plus profonde garde son poids où il
était posé, et un poids qui dépasserait d’une face rétrécie retombe sur le point le plus
proche de la face.

## Les appuis {#supports}

Ce qui touche le niveau le plus bas de l’ouvrage repose sur le sol à cet endroit : le
sol pousse vers le haut et ne retient jamais vers le bas, si bien qu’un pied qui se
soulèverait se soulève. Il tient latéralement, pour que l’ouvrage ne glisse pas. Décochez
**Repose sur le sol** pour essayer un ouvrage tenu autrement.

**Tenir une face**, puis un clic sur une face, tient cette face immobile, comme vissée à un
mur : un meuble haut est suspendu ainsi par son fond, une console par son montant.

## Comment les pièces se tiennent {#joints}

Dans un assemblage, deux pièces qui se touchent sont liées par les faces en contact :

- un assemblage — tourillons, tenon et mortaise, lamelles, Domino, queues d’aronde,
  entailles à mi-bois — ou une **soudure** les tient franchement ensemble ; les vis de
  poche comptent comme vissées ;
- les pièces **sans assemblage** entre elles suivent **Pièces sans assemblage** : *tenues
  ensemble* (le choix par défaut — la plupart des assemblages sont dessinés avec des
  contraintes et sans assemblage modélisé, et sont faits pour tenir), ou *simplement
  posées* : elles appuient l’une sur l’autre sans jamais tirer, et glissent librement.
  Choisissez *simplement posées* pour voir ce que fait seule une tablette posée sur ses
  taquets, ou un plateau posé sur son cadre.

Un assemblage à tourillons ou à tenon et mortaise que le
[contrôle de solidité des assemblages](checks.md#joint-strength) sait chiffrer est aussi
mesuré à sa capacité.

## Lancer l’essai {#run}

Cliquez **Lancer l’essai**. Un caisson prend quelques secondes ; **Arrêter** l’interrompt.
**Précision** règle la finesse du découpage des pièces en cellules : *Grossière* est la plus
rapide et suffit pour voir où l’ouvrage fléchit et ce qui porte le poids ; *Fine* précise
les contraintes aux assemblages et aux angles, et prend plusieurs fois plus de temps.
**Compter le poids des pièces** ajoute ce que pèse le bois lui-même.

Toute modification du modèle après un essai efface la réponse : relancez l’essai.

## Lire la réponse {#answer}

Le verdict dit à quel point travaille l’endroit le plus sollicité de l’ouvrage, *en part
de sa résistance, coefficient de sécurité compris* (celui du contrôle de solidité des
assemblages, 3 par défaut, réglé dans Fichier › Préférences) :

- **Tient** : moins de 70 % de sa résistance utilisée ;
- **Tient, de justesse** : de 70 % à 100 % — il ne casserait pas, mais la marge est plus
  faible que ce que le coefficient demande ;
- **Casserait** : au-delà de 100 % — la contrainte, multipliée par le coefficient de
  sécurité, dépasse ce que le bois supporte à cet endroit. La liste dit de combien de fois.

Chaque pièce est colorée selon la résistance qu’elle utilise : vert à rien, jaune à la
moitié, rouge là où elle casse, pourpre foncé au-delà du double. **Couleur selon** : **déplacement** montre plutôt de combien bouge chaque endroit, du bleu au rouge. **Forme
déformée** plie le modèle dans la forme qu’il prend sous les poids, exagérée pour qu’on la
voie — le panneau dit de combien de fois.

Les listes sous le verdict, chaque ligne cliquable pour cadrer son endroit dans la vue :

- **Endroits les plus sollicités** : chacun avec la façon dont le bois céderait — fléchir
  ou tirer dans le fil (la planche casse), se fendre dans le fil, s’écraser en travers, se
  délaminer dans l’épaisseur d’un panneau, ou se cisailler ;
- **Ce que porte chaque appui** : la masse que reprend chaque pièce posée au sol, ou
  chaque face tenue — c’est là que va le poids ;
- **Assemblages et contacts** : l’effort dans les faces où deux pièces se rencontrent —
  traction, appui, glissement, flexion — et, pour un assemblage chiffré, la part de sa
  capacité utilisée. Un contact posé qui se décolle par endroits le dit.

Dans la vue, les poids sont dessinés en bleu avec une flèche vers le bas, les faces tenues
en orange, les poussées des appuis en flèches vertes, les pires endroits cerclés et chaque
assemblage par un point de sa couleur.

## Ce qui est calculé, et à partir de quoi {#method}

Les pièces sont découpées en petites briques sur une grille ajustée à chacune, de quelques
millimètres à quelques centimètres selon la **Précision** et la taille de l’ouvrage, et les
briques sont calculées en éléments finis élastiques linéaires — la méthode des logiciels
d’ingénierie — avec un bois raide dans le fil et souple en travers. Un panneau mince
fléchit juste même d’une seule cellule d’épaisseur.

Les valeurs sont celles du Wood Handbook de l’USDA pour les bois massifs (module
d’élasticité, module de rupture, traction et compression en travers du fil, cisaillement
dans le fil, à 12 % d’humidité), celles des fabricants et des normes EN pour le
contreplaqué, le MDF, l’aggloméré et l’OSB, et celles des fiches techniques pour les
plastiques et les métaux. La flexion et la traction dans le fil sont comparées au module de
rupture, ce à quoi casse une tablette à l’essai.

Ce qu’il laisse de côté : le flambement (un pied long et fin qui ploie sous sa charge), le
fluage au fil des ans ([Flèche des tablettes](checks.md#shelf-sag) le compte), les fixations
et les joints de colle au-delà de ce que sait le contrôle de solidité, et le frottement
entre pièces simplement posées. Une pièce courbe est découpée en escalier sur la grille, et
ses angles se lisent un peu forts ; une contrainte dans un angle rentrant vif augmente quand
la précision s’affine, comme dans l’ouvrage réel.
