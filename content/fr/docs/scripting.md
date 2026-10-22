---
title: "Scripts"
weight: 11
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Une pièce ou l’assemblage d’un générateur construit par un court programme, exécuté en une étape d’annulation."
source: "docs/user/fr/scripting.md"
---
Certaines pièces se disent plus facilement qu’elles ne se dessinent : un panneau perforé
de 77 trous au pas de 32 mm, une étagère dont les dimensions sont trois paramètres, une
bibliothèque avec autant de tablettes qu’il en tient tous les 300 mm. Un script le dit en
quelques lignes de [Rhai](https://rhai.rs/book/), un petit langage intégré à woodCAM, et le
construit avec les mêmes opérations que les formulaires.

## Le panneau Script {#panel}

1. **Forme › Script** ouvre le panneau à droite de la vue.
2. Tapez un script, ou choisissez-en un sous **Ouvrir un script…** : les exemples livrés
   avec woodCAM, les scripts enregistrés dans cette pièce, et les vôtres.
3. Cliquez sur **Exécuter**, ou appuyez sur Ctrl+Entrée dans l’éditeur.

La pièce, l’arbre des fonctions et les panneaux d’atelier suivent aussitôt. Ce que le
script a affiché apparaît sous l’éditeur. **Annuler** défait toute l’exécution en
une étape, quel que soit le nombre de fonctions ajoutées.

## Un premier script {#first}

```
set_parameter("thickness", 19);
let s = sketch("top");
rectangle(s, 0, 0, 800, 250);
extrude(s, "thickness");
print(volume());
```

Ce script ajoute un paramètre `thickness`, une esquisse sur le plan de dessus avec un
rectangle de 800 × 250, et une extrusion dont la profondeur est le paramètre. Changez
ensuite `thickness` dans le panneau Paramètres et la planche suit, comme si vous aviez tapé
`thickness` dans le formulaire Extrusion.

## Nombres et longueurs {#lengths}

- Un nombre est en millimètres, quelles que soient les unités affichées par la pièce :
  `extrude(s, 18)` fait 18 mm de profondeur.
- Une longueur donnée en texte se lit comme dans un champ de formulaire :
  `"thickness * 2"` suit un paramètre, `"3/4 in"` fait trois quarts de pouce.
- Les positions et les tailles dans une esquisse sont des nombres seulement. Pour y
  utiliser un paramètre, lisez-le : `parameter("thickness")`.

## Ce qu’un script peut faire {#functions}

Paramètres :

- `set_parameter(nom, valeur)` ajoute un paramètre, ou change celui de ce nom.
- `parameter(nom)` donne sa valeur en millimètres ; `parameters()` les donne tous, par nom.
- `remove_parameter(nom)`.

Esquisses, sur le plan `"top"` (dessus), `"front"` (face) ou `"side"` (côté) :

- `sketch(plan)` en commence une et la rend, pour y dessiner.
- `rectangle(s, x, y, largeur, hauteur)`, `circle(s, x, y, rayon)`,
  `line(s, x1, y1, x2, y2)`, `polyline(s, [[x, y], …], fermée)`.

Fonctions, d’une esquisse ou d’une liste d’esquisses :

- `extrude(s, profondeur)`, ou `extrude(s, profondeur, true)` dans l’autre sens.
- `cut(s)` à travers tout, `cut(s, profondeur)`, `cut(s, profondeur, true)`.
- `pocket(s, profondeur)`, ou `pocket(s, profondeur, rayon_de_coin)`.
- `suppress(fonction, true)` ou `false` ; `feature(nom)` en trouve une par son nom dans
  l’arbre.
- `features()` les liste, chacune avec son `id`, son `name`, son `kind`, son `status` et
  son `error` ; `failed(fonction)` dit si une fonction n’a pas pu être construite.
- `volume()` est le volume de la pièce en mm³ ; `name_part(nom)` renomme la pièce.

`print(…)` écrit une ligne sous l’éditeur. Le reste du langage — `let`, `if`,
`for x in range(0, 10)`, vos propres fonctions avec `fn` — est celui de Rhai.

## Générateurs {#generators}

`cabinet()`, `bookcase()`, `kitchen()`, `bed()`, `chair()` et `table()` créent un nouvel
assemblage, comme les dialogues Nouveau. Donnez-leur les champs du dialogue par leur nom ;
les autres gardent leur valeur par défaut :

```
cabinet(#{ name: "Caisson à tiroirs", width: 450, drawer_count: 3, face_frame: true });
```

Les tiroirs, les portes et le cadre de façade sont des réglages du caisson :
`drawer_count`, `door_count`, `face_frame`. Un nom que le dialogue n’a pas arrête le
script, pour qu’une faute de frappe ne reste pas discrètement à sa valeur par défaut. Un
script crée un seul assemblage. Une fois qu’il a tourné, cliquez sur **Ouvrir l’assemblage
créé** : woodCAM demande d’abord quoi faire du travail non enregistré dans l’assemblage à
l’écran, comme le fait Nouveau.

## Vos propres générateurs {#own-generators}

Un script qui commence par `generator(…)` est un générateur à vous : comme Nouveau
caisson, il demande des dimensions dans un formulaire et fait un assemblage de panneaux,
assemblés et percés. L’exemple **Boîte à queues droites (générateur)** en est un :

```
let p = generator("Boîte à queues droites", [
    length("length", 300, 120, 1200),
    length("thickness", 12, 6, 25),
    count("dividers", 0, 0, 6),
    wood("wood", "Maple"),
]);
let side = board("Côté", p.length, 150, p.thickness, #{ wood: p.wood });
groove(side, "bottom", "front", 6, 6, p.thickness / 2);
let front = place(side, "Devant", [0, 0, 0], [90, 0, 0]);
```

Dès que le script est ouvert ou tapé, ses paramètres s’affichent en formulaire sous
l’éditeur, et **Exécuter** devient **Générer**. Les longueurs se tapent dans les unités de
la fenêtre, `16 in` comme `400 mm` ; une valeur hors de sa plage est signalée sur son
champ, et rien n’est fait tant que toutes ne conviennent pas. Une fois exécuté, cliquez
sur **Ouvrir l’assemblage créé**.

Ce que fait un générateur est un assemblage ordinaire : déplacez-le, modifiez-le,
assemblez-le et chiffrez-le comme un autre. Il garde le script et les valeurs avec
lesquels il a été fait, enregistrés dans son fichier.

### Paramètres {#params}

`generator(titre, [ … ])` prend le nom de l’assemblage et ses paramètres, dans l’ordre où
le formulaire les montre, et rend leurs valeurs par nom : `p.length`, `p.wood`.

- `length(nom, défaut, min, max)` : des millimètres. Le défaut et la plage peuvent être
  du texte avec une unité : `length("width", "24 in", "6 in", "48 in")`.
- `number(nom, défaut, min, max)` : un nombre, un angle ou un rapport.
- `count(nom, défaut, min, max)` : un nombre entier.
- `choice(nom, défaut, ["a", "b"])`, `flag(nom, true)`, `wood(nom, "Oak")`.

La plage est facultative : `length("overhang", 20)`. Un nom s’écrit en lettres, chiffres
et `_` ; le formulaire montre `rod_diameter` comme « Rod diameter ».

### Panneaux et opérations de menuiserie {#boards}

- `board(nom, longueur, largeur, épaisseur)` fait une pièce : un panneau à plat, sa
  longueur selon X, sa largeur selon Y et son épaisseur selon Z, depuis l’origine. Son
  épaisseur est le paramètre `thickness` de la pièce. Une table d’options peut suivre :
  `#{ wood: "Walnut", grain: "width" }`.
- `outline(nom, [[x, y], …], épaisseur)` fait un panneau de n’importe quelle forme à
  côtés droits.

Chaque opération est celle du formulaire, nommée comme la sortie atelier la nomme :

- `groove(pièce, face, guide, décalage, largeur, profondeur)`, et avec deux longueurs de
  plus, arrêtée avant chaque bout : `groove(…, début, fin)`.
- `dado(pièce, face, guide, décalage, largeur, profondeur)` : une rainure en travers du
  fil, faite à la scie sur table.
- `rabbet(pièce, face, guide, largeur, profondeur)`, arrêtée comme une rainure.
- `hole(pièce, face, [x, y, z], diamètre, profondeur)` : la profondeur une longueur ou
  `"through"` ; un sixième argument nomme la mèche, `"forstner"`, `"twist"`, `"auger"`,
  `"hole_saw"` ou `"brad_point"` par défaut. Le centre est un point du panneau, dans son
  propre repère.
- `holes(pièce, face, [[x, y, z], …], diamètre, profondeur)` : un trou, copié à chaque
  point.
- `line_bore(pièce, face, guide)` : deux rangées de trous de taquets, 5 mm au pas de
  32 mm, à 37 mm du chant avant ; une table change `rows` (`"front"` pour une rangée),
  `setback`, `pitch`, `diameter`, `depth`, `first`, `last` ou `bit`.
- `set_wood(pièce, "Cherry")`, `rename_part(pièce, nom)`.

### Faces {#faces}

Une face se nomme dans le repère du panneau : `"top"` et `"bottom"` (son épaisseur),
`"front"` et `"back"` (sa largeur), `"left"` et `"right"` (ses bouts). Chacun nomme la
face plane la plus en dehors tournée de ce côté, si bien qu’un dessus rainuré reste le
dessus. Le guide est la face depuis laquelle l’opération se mesure, comme le guide de la
machine s’y appuie.

### Placer et assembler {#placing}

- `place(pièce, nom, [x, y, z])` met une instance de la pièce dans l’assemblage, son coin
  le plus bas en ce point, et la rend. `place(pièce, nom, [x, y, z], [rx, ry, rz])` la
  tourne d’abord, en degrés autour de X, puis Y, puis Z : `[90, 0, 0]` met un panneau
  sur chant. Une pièce placée est fixée où elle est mise.
- `mate(a, face_a, b, face_b)` tient deux faces l’une contre l’autre.
- `join(a, face_a, b, face_b, assemblage)` les tient par un assemblage, taillé dans les
  deux pièces comme l’onglet Assembler le taille : la première est le panneau contre
  lequel on bute, la seconde celui dont le bout bute. Les assemblages sont
  `box_joint()`, `box_joint(doigt)`, `box_joint(doigt, fraise)`,
  `dowels(diamètre, longueur, nombre)`, `dominos("5x30", nombre)`,
  `biscuits(10, nombre)`, `pocket_screws(longueur_vis, nombre)` et
  `dovetails(nombre, largeur_tenon)`.

### Quincaillerie {#hardware}

`hardware(instance, face, chant, sorte, retrait, le_long)` pose de la quincaillerie sur
une face, placée depuis une face de chant, et avec deux arguments de plus,
`autre, autre_face`, dans la pièce qu’elle fixe. Les sortes sont
`screw(diamètre, longueur)`, `shelf_pin(diamètre)`, `cam_lock()`, `confirmat()`,
`wall_hanger()` et `wall_anchor()`. La nomenclature les compte.

## Macros {#macros}

Dans la fenêtre d’assemblage, **Montage › Script** ouvre le même panneau. Là, un script
qui n’est pas un générateur est une macro : il agit sur l’assemblage à l’écran, en une
étape qu’un seul **Annuler** défait. Les exemples **Taquets sur chaque côté (macro)**,
**Liste de débit par matériau (macro)** et **Renommer les pièces selon leur place
(macro)** en sont.

Une macro a tout ce qu’a un générateur — elle peut ajouter des panneaux et les placer —
et lit l’assemblage :

- `assembly_name()`.
- `parts()` : chaque pièce avec son `id`, son `name`, son `material`, sa `size` (la plus
  longue d’abord, en mm), le `count` de ses instances et si elle est `embedded` dans
  l’assemblage.
- `instances()` : chacune avec son `id`, son `name`, sa `part`, et ses coins `min` et
  `max` dans l’assemblage.
- `cut_list()` : une ligne par pièce, avec `name`, `material`, `count`, `length`,
  `width` et `thickness`, triée par matériau.
- `facing(instance, "right")` : la face de la pièce de l’instance tournée de ce côté dans
  l’assemblage, pour travailler une pièce d’après sa place.
- `rename_instance(instance, nom)`.

Seule une pièce gardée dans l’assemblage peut être travaillée : celle gardée dans son
propre fichier appartient à ce fichier ; ouvrez-la pour la travailler.

## Fichiers rendus par un script {#files}

Un script n’écrit jamais de fichier. `save_text(nom, texte)` rend du texte — un CSV, une
liste — nommé `….csv`, `.txt`, `.tsv`, `.md`, `.json`, `.svg` ou `.html`. À la fin de
l’exécution, le panneau montre un bouton Enregistrer pour chacun ; le fichier n’est écrit
que là où vous le choisissez dans la boîte d’enregistrement, et pas du tout si vous
annulez. `fmt_mm(valeur, décimales)` écrit un nombre avec autant de décimales.

## Régénérer {#regenerate}

Ouvrez **Script** dans la fenêtre d’un assemblage fait par un générateur : le panneau
s’ouvre sur son script, le formulaire rempli des valeurs avec lesquelles il a été fait.
Changez-les et cliquez sur **Régénérer** : l’assemblage est refait sur place, en gardant
son nom, ses unités et son fond. Ce que vous avez changé à la main sur ses pièces depuis
n’est pas gardé, car les pièces sont refaites ; **Annuler** rend l’assemblage tel qu’il
était.

## Enregistrer des scripts {#saving}

- **Enregistrer dans la pièce** garde le script dans le fichier de la pièce, pour qui
  l’ouvrira ensuite. C’est une modification comme une autre : la pièce est marquée
  modifiée, et Annuler la défait.
- **Enregistrer dans mes scripts** le garde dans votre dossier de scripts, un fichier
  `.rhai` par script à côté de vos préférences, proposé dans toutes les pièces.
- **Supprimer** retire le script ouvert dans l’éditeur de là où il était enregistré. Un
  exemple ne se supprime pas ; enregistrez-le sous un nom à vous pour le changer.

Un nom fait au plus 64 caractères, ne commence pas par un point et ne contient aucun de
`/ \ : * ? " < > |`, pour être un nom de fichier sur tous les systèmes.

## Quand un script s’arrête {#stops}

Un script s’arrête sur une erreur de sa part — un nom mal écrit, une parenthèse qui manque —
ou quand une opération refuse ce qu’on lui donne, comme le ferait le formulaire : une
extrusion d’une esquisse qui n’existe pas, une profondeur qui ne se lit pas. Le panneau dit
à quelle ligne et quelle colonne et pourquoi, et la pièce est exactement comme avant l’exécution : rien de ce
que le script a fait avant cette ligne ne reste.

Une fonction ajoutée qui ne se construit pas n’arrête pas le script. Elle apparaît dans
l’arbre, marquée en échec avec sa raison, comme une fonction que vous auriez ajoutée
vous-même ; `failed(fonction)` permet au script de le vérifier.

## Ce qu’un script ne peut pas faire {#sandbox}

Un script atteint la pièce, ou l’assemblage, et rien d’autre : il ne peut ni lire ni
écrire de fichiers, ni accéder au réseau, ni lancer de programmes ; le seul texte qui en
sort est celui qu’il rend pour être enregistré, là où vous le choisissez (voir
[Fichiers rendus par un script](#files)). Une macro ou un générateur qui s’arrête laisse
l’assemblage exactement comme il était. Un script qui dure trop — plus de 30 secondes,
ou une boucle qui ne finit pas — est arrêté, et la pièce reste telle qu’elle était.
