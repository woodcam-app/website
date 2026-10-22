---
title: "Paramètres et expressions"
weight: 9
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Des dimensions qui suivent une valeur nommée."
source: "docs/user/fr/parameters.md"
---
Le contreplaqué vendu en 18 mm fait souvent 17,6. Si chaque épaisseur, chaque largeur de
rainure transversale et chaque profondeur de rainure dit `epaisseur` au lieu de `18`,
mesurer le panneau et changer un seul nombre redimensionne toute la pièce. C’est à cela
que servent les paramètres.

## Ajouter un paramètre {#add}

1. **Forme › Paramètres** ouvre la liste des paramètres de la pièce.
2. Sous **Ajouter un paramètre**, tapez un **Nom** — une lettre ou `_` d’abord, puis des
   lettres, des chiffres ou `_`, et ni une unité ni une fonction comme `in` ou `max` :
   `epaisseur`, `hauteur_tablette`, `ep_fond` — et sa valeur, `18 mm`, ou une expression
   d’autres paramètres : `epaisseur * 2`.
3. Cliquez sur **Ajouter**.

Chaque ligne montre le **Nom**, l’**Expression** telle que tapée et la **Valeur** qu’elle
donne. **Modifier** change une ligne — renommer un paramètre le renomme dans chaque champ
qui l’utilise — et **Supprimer** le retire au second clic. Un paramètre encore utilisé
n’est pas supprimé : la liste dit quelles fonctions l’utilisent, pour que vous changiez
celles-là d’abord.

## L’utiliser dans un champ {#use}

Tout champ de longueur de woodCAM accepte une expression autant qu’une longueur simple :
la **Profondeur** d’une extrusion, la **Largeur** d’une rainure, une cote tapée dans une
esquisse, le **Pas** d’une répétition. Tapez le nom du paramètre, ou un calcul avec lui :

- `epaisseur`
- `epaisseur / 3`
- `(largeur - 2 * epaisseur) / 2`
- `hauteur_tablette + 32`

Le champ montre un badge ƒ avec la valeur obtenue, et l’expression au survol. Une erreur
— un nom qui n’existe pas, une longueur multipliée par une longueur — s’affiche sous le
champ pendant la saisie, pas après **Appliquer**.

Dès lors, le champ suit le paramètre. Taper un nombre simple par-dessus arrête ce suivi ;
le champ vous prévient avant que vous appliquiez. Un calcul sans nom, `600 - 2*18`, ne suit rien : il est fait et gardé comme la
longueur qu’il donne, affichée `= 564 mm` à côté du champ, sans ƒ.

## Ce que peut contenir une expression {#expressions}

- Des nombres avec ou sans unité, fractions comprises : `18`, `18 mm`, `3/4"`, `1 1/2 in`,
  `6' 2"`.
- `+`, `-`, `*`, `/` et des parenthèses.
- Les fonctions `min`, `max`, `round`, `floor` et `ceil` : `max(epaisseur, 12 mm)`.

Un nombre sans unité reste un nombre tant qu’il multiplie — `epaisseur * 2` est deux fois
l’épaisseur — et devient une longueur là où il doit en être une, lu dans les unités où il
a été tapé. Ainsi `epaisseur = 18`, tapé dans une pièce affichée en millimètres, reste
18 mm si la pièce passe en pouces plus tard.

Dans une expression plus longue, un trait d’union est toujours un moins : `2-1/2` vaut un
et demi. Seul dans un champ, `1-1/2"` reste le pouce et demi du mètre ruban.

## Quand un paramètre change {#change}

Seules les fonctions dont les valeurs ont bougé sont reconstruites, avec tout ce qui les
suit. Un paramètre qui ne peut pas être calculé — il dépend de lui-même par un autre, il
divise par zéro, il nomme un paramètre disparu — met en échec les fonctions qui
l’utilisent, chacune en nommant le paramètre, et rien d’autre.

## Exemple : un côté qui suit son panneau {#example}

1. Nouvelle pièce. **Paramètres** : ajoutez `epaisseur` = `18 mm` et `hauteur_tablette` =
   `300 mm`.
2. Un rectangle de 720 × 300 sur le plan de dessus, extrudé avec la **Profondeur**
   `epaisseur`.
3. Une **Rainure trans.** sur la face du dessus, guide contre le bout : **Depuis le guide**
   `hauteur_tablette`, **Largeur** `epaisseur`, **Profondeur** `epaisseur / 3`.
4. Votre panneau mesure 19 mm : **Modifier** `epaisseur` à `19 mm`. Le côté passe à 19 mm
   d’épaisseur et la rainure transversale à 19 mm de large et 6,33 mm de profondeur, sans
   rien d’autre à toucher.

![Le côté après le passage de l’épaisseur à 19 mm : la planche et sa rainure transversale suivent toutes deux](docs/img/fr/parameters-side.svg)

## Dépannage {#troubleshooting}

### Un champ ou un paramètre est refusé {#expression-error}

Un champ dit, pendant la frappe, pourquoi il ne peut pas lire ce qui est tapé :

- *il n’y a pas de paramètre nommé* un nom : il est mal écrit, ou le paramètre a été
  renommé ou supprimé. Les majuscules comptent.
- *dépend de lui-même* : deux paramètres s’utilisent l’un l’autre, directement ou par un
  troisième. L’un d’eux doit être une simple valeur.
- *il faut une longueur, et le résultat est un nombre* : ajoutez une unité, `18 mm`, ou
  multipliez une longueur.
- *il divise par zéro* : un paramètre par lequel l’expression divise vaut 0.

Un paramètre qui cesse de fonctionner après une modification fait échouer les fonctions
qui l’utilisent, chacune disant lequel. Réparez le paramètre et toutes se reconstruisent.

## Pages liées {#related}

- [Esquisser](sketching.md#dimension) : des cotes tapées en expressions.
- [Usinages](operations.md) : les champs d’un usinage.
- [Prise en main](getting-started.md#units) : les longueurs en millimètres et en pouces.
