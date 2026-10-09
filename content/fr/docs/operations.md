---
title: "Usinages"
weight: 5
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Rainure, feuillure, rainure transversale, poche, rainure circulaire, perçage et perçage en ligne, et ce que chacun donne sur la fiche de débit."
source: "docs/user/fr/operations.md"
---
L’onglet **Usinages** rassemble les coupes que fait un atelier, chacune sous son nom : une
rainure est une **Rainure**, pas un enlèvement qui aurait la forme d’une rainure. Ce nom la
suit jusqu’à la fiche de débit, au plan et au G-code, qui disent quelle machine la fait et
comment la régler. Cette page les prend une par une.

## Rainure : un canal le long de la face {#groove}

Pour un panneau de fond, un fond de tiroir, un panneau dans un cadre.

1. Choisissez la face plane à usiner.
2. **Usinages › Rainure** (`G`).
3. **Guide contre** : la face de chant sur laquelle court le guide de la défonceuse.
   Chaque face est listée avec son orientation — « facing +Y » est le chant arrière d’une
   planche posée sur le plan de dessus.
4. **Depuis le guide** (distance du guide à la joue la plus proche), **Largeur** (la
   fraise) et **Profondeur** (la plongée).
5. Cochez **Arrêtée** pour une rainure qui ne débouche pas, et réglez **Arrêt avant le
   début** et **Arrêt avant la fin**.

Sur la fiche de débit : « défonceuse, fraise droite de 6 mm, 8 mm de profondeur, guide à
12 mm de la fraise, contre le chant opposé au chant marqué ». [Votre première
pièce](first-part.md#groove) en taille une pas à pas.

## Feuillure : une marche le long d’un chant {#rabbet}

Pour un fond affleurant dans le caisson, ou la lèvre d’un couvercle. Choisissez la face,
puis **Usinages › Feuillure** (`R`), choisissez le chant sous **Le long de l’arête avec**,
et réglez la **Largeur** (dans cette face depuis le chant) et la **Profondeur** (le long de
la face de chant). Elle peut être **Arrêtée** comme une rainure. Elle est imprimée comme un
réglage de défonceuse, comme la rainure. [Exemples](examples.md#rabbet) montre un côté
feuilluré.

## Rainure transversale : un logement en travers du fil {#dado}

Pour une tablette fixe logée dans un côté.

1. Choisissez la face plane.
2. **Usinages › Rainure trans.** (`D`).
3. **Guide contre** : seules les faces qui mettent la rainure en travers du fil sont
   proposées — pour un côté, ses bouts.
4. **Depuis le guide** est la hauteur de la tablette, **Largeur** son épaisseur,
   **Profondeur** la profondeur du logement.

Une rainure transversale s’imprime comme un réglage de scie sur table, pas de défonceuse :

![La fiche de débit d’un côté de caisson : une rainure transversale de 18 mm de large et 6 mm de profondeur, à 300 mm du bout marqué, réglée à la scie sur table](docs/img/fr/operations-dado-cut-sheet.svg)

## Poche : un creux à fond plat {#pocket}

Pour une platine de charnière, une incrustation, une prise de main.

1. Tracez le contour dans une esquisse sur la face — un rectangle ou un cercle.
2. Sélectionnez cette esquisse dans l’arbre, puis **Usinages › Poche** (`P`).
3. **Profondeur**, et **Arrondir les coins** avec le **Rayon des coins** que laisse la fraise
   (décochez-le pour des coins repris d’équerre au ciseau).

La fiche de débit place une poche rectangulaire ou ronde depuis les repères et nomme la
fraise : celle dont le rayon a été donné aux coins, ou une fraise droite et un ciseau pour
des coins d’équerre.

## Rainure circulaire : un anneau au compas {#circular-groove}

Pour un plateau tournant, une incrustation ronde, la piste d’un plateau pivotant.

1. Dans une esquisse sur la face, placez un **Point** au centre (ou tracez un cercle
   autour).
2. Sélectionnez l’esquisse, puis **Usinages › Rainure circ.** (`O`).
3. **Rayon** est celui du milieu du canal — le réglage du compas — puis **Largeur** et
   **Profondeur**. Avec plusieurs points ou cercles, **Autour de** choisit le centre.
4. Cliquez sur **Défoncer**.

![Un panneau avec une poche et une rainure circulaire défoncées, en trois vues](docs/img/fr/operations-router.svg)

La fiche de débit ne place pas encore les rainures circulaires : elle les liste, à
défoncer au compas d’après le modèle.

## Perçage : un trou sur un point {#drill}

1. Dans une esquisse sur la face, placez un **Point** là où va chaque trou. Pour le placer
   exactement, choisissez-le avec **Sélection** et tapez ses `x` et `y` dans le panneau, ou
   cotez-le depuis un chant.
2. Sélectionnez l’esquisse, puis **Usinages › Perçage** (`H`).
3. **Sur**, quand l’esquisse a plusieurs points : **Tous les points** (par défaut) les perce
   tous — l’arbre reçoit le trou sur le premier point et une
   [répétition sur points](patterns.md) qui le copie sur les autres ; un point dessiné plus
   tard est donc percé aussi, un point de construction ne l’est pas. Ou choisissez un
   **Point** pour ne percer que celui-là.
4. **Diamètre**, **Débouchant** ou une **Profondeur**, et le **Foret** : **Foret à bois**,
   **Foret hélicoïdal**, **Mèche Forstner**, **Mèche à simple spire** ou **Scie cloche**.
5. **Tête**, pour loger une tête de vis ou de boulon : **Lamage** — un **Diamètre de la
   tête** et une **Profondeur du lamage**, prise depuis la face — ou **Fraisure** — un
   **Diamètre de la tête** et un **Angle de la fraisure**, 90° pour les vis métriques, 82°
   pour les vis impériales. Le **Diamètre** du trou est alors celui de l’avant-trou, et sa
   **Profondeur** se prend toujours depuis la face.
6. **Pointe de foret**, sur un trou borgne : le cône qu’un foret hélicoïdal laisse au
   fond, à son **Angle de la pointe** (118° pour un foret hélicoïdal). La profondeur se
   prend jusqu’à l’épaulement où la pointe commence, comme on règle une butée.

Une tête se perce avec un second outil après le trou, comme à l’établi : le foret de
l’avant-trou, puis une mèche Forstner ou une fraise à lamer pour un lamage, une fraise à
chanfreiner pour une fraisure. La liste d’outils donne une ligne à chaque outil, le
[guide de perçage](drilling-guide.md) perce tous les trous d’une face avant de leur faire
leur tête, la fiche de débit écrit « puis lamage ⌀10 mm, 6 mm de profondeur » sous le
trou, et le G-code usine la tête après le trou. Ajoutez une **Fraise à chanfreiner** à
votre bibliothèque d’outils, avec son angle, pour que l’atelier en trouve une.

La fiche de débit mesure chaque trou depuis le bout marqué et le chant marqué, et
regroupe les trous identiques :

![La fiche de débit d’une traverse : deux trous de 8 mm, à 32 mm et 568 mm du bout marqué, à 50 mm du chant marqué](docs/img/fr/operations-holes-cut-sheet.svg)

Percer directement sur une face choisie, sans point, n’est pas encore possible.

## Perçage en ligne : les rangées de taquets {#line-bore}

Pour des tablettes mobiles, système 32. Choisissez la face intérieure d’un côté, puis
**Usinages › Perçage ligne**. Il part du réglage courant : **Rangées** avant et arrière,
**Retrait** de 37 mm depuis le **Chant avant**, trous de 5 mm, 12 mm de profondeur, tous
les 32 mm (**Pas**), le **Premier trou depuis le début** et le **Dernier trou depuis la
fin** à 37 mm. Les **Rangées** peuvent aussi être à l’avant seulement, ou deux ou trois
rangées réglées chacune ; la **Fin des rangées** peut être **Autant qu’il en tient** ou
**Après un nombre de trous**.

La fiche de débit l’imprime comme le réglage du gabarit — « 2 rangées × 18 trous Ø5×12 mm
au pas de 32 mm » — et non comme trente-six trous. [Exemples](examples.md#shelf-pins)
montre un côté percé en ligne.

## Filetage : un trou taraudé ou un tourillon fileté {#thread}

Un filetage est nommé, pas modélisé : le solide garde son alésage de taraudage ou son
tourillon lisse, et le filetage est dessiné en tirets par-dessus, au grand diamètre d’un trou
taraudé ou au fond d’un filetage extérieur, comme les autres logiciels de CAO dessinent un
filetage cosmétique.

- *Un trou taraudé* : dans le formulaire **Perçage**, cochez **Taraudé**. Le **Diamètre**
  est alors celui du foret de taraudage : 5 mm pour M6×1.
- *Un filetage sur un alésage ou un tourillon* : choisissez sa face ronde, puis
  **Usinages › Filetage**. Taraudé ou fileté, c’est la face qui le dit : un alésage se
  taraude, un tourillon se filète à la filière ou à la boîte à fileter. Le formulaire
  s’ouvre sur la taille normalisée que prend la face.

**Filetage** est une taille normalisée, ISO métrique à pas gros de M3 à M20 ou UNC de #6 à
3/4, ou **Autre taille**, pour une vis en bois : tapez son **Diamètre du filetage** et son
**Pas**. **Fileté sur toute la longueur**, ou une **Longueur filetée** depuis le début du
filetage. C’est la face d’où le trou est percé, ou pour un filetage le haut de la face.
**Commencer à l’autre bout** le retourne. Le **Sens** est à droite sauf indication contraire.

Un filetage qui ne va pas échoue seul. C’est une face qui n’est pas entre le fond et le grand
diamètre de la taille, un pas trop gros pour le diamètre, ou un filetage plus long que son
trou ou son tourillon. Une répétition de trous taraudés donne des trous taraudés.

**Modéliser le filetage** taille aussi le vrai filetage dans le solide, pour une pièce à
imprimer en 3D ou à envoyer dans un autre logiciel : le profil ISO à 60°, enroulé dans le
sens du filetage et arrêté net à sa longueur. La vue 3D le montre ; le dessin, la fiche de
débit et les documents d’atelier montrent toujours le filetage nommé, et choisir le filetage
choisit l’alésage ou le tourillon qui le porte, et
[Fichier › Exporter en STEP… ou en STL…](import.md#export) l’écrit taillé. Un filetage modélisé prend quelques secondes
à tailler à chaque modification de la pièce : laissez l’option décochée tant qu’elle ne sert
pas. Un filetage que le logiciel ne peut pas modéliser reste un filetage nommé, et sa ligne
dans l’arbre dit *le filetage n’a pas pu être modélisé* et pourquoi.

## Modifier ou répéter un usinage {#edit}

Sélectionnez l’usinage dans l’arbre pour changer ses valeurs et **Appliquer** : il est
refait sur la même face, depuis le même guide. **Répétition**, **Rép. circulaire** et
**Symétrie** répètent un trou ou n’importe lequel de ces usinages, chaque copie listée sur
la fiche de débit comme l’usinage qu’elle est — voir [Répétitions et
symétrie](patterns.md).

Un usinage qui ne tient pas — trop large pour la face, tracé au-delà du chant opposé — est
gardé et marqué en échec avec la raison, comme toute fonction ([Quand une fonction
échoue](features.md#failed)).

## Dépannage {#troubleshooting}

Un usinage qui ne peut pas être taillé est marqué en échec dans l’arbre, avec sa raison,
et le reste de la pièce est construit sans lui. Les raisons les plus courantes :

- *manque la pièce* : l’usinage est implanté hors de la planche, ou sur une face que la
  planche n’a plus. Vérifiez sa face, sa face de référence et ses décalages.
- *plus profond que le panneau* : un usinage ou un trou borgne est aussi profond que la
  planche est épaisse, ou plus. Rendez-le moins profond, ou traversant.
- *hors de la face* ou *plus large que la face* : la rainure, la rangée ou la poche dépasse
  un bord de la face où elle est taillée. Changez le décalage, la largeur ou le nombre.
- *la face de référence doit être d’équerre* : la face d’où l’usinage est implanté n’est
  plus d’équerre avec la face où il est taillé. Modifiez-le et choisissez une autre face de
  référence.
- *se taille entre* ou *trop gros* : le filetage n’a pas la taille de son trou ou de son
  tourillon. Choisissez la taille que prend la face, ou percez au foret que demande le
  filetage.
- *il n’y a pas encore de corps à percer* : le trou vient avant l’extrusion qui fait la
  planche. Faites-le glisser sous l’extrusion.
- *le filetage n’a pas pu être modélisé* : le filetage nommé reste, seule son hélice
  modélisée manque. *took nothing out* veut dire que l’alésage est déjà aussi large que le
  filetage, il n’y a rien à tailler : percez au foret de taraudage. *turns* veut dire que le
  filetage est trop long pour son pas.

Pour réparer, sélectionnez l’usinage, changez ce que la raison désigne et **Appliquer**.

## Pages liées {#related}

- [Fonctions](features.md) : extrusion, enlèvement, révolution, congé et chanfrein.
- [Assemblages](joinery.md) : tourillons, mortaises, lamelles, queues d’aronde et
  quincaillerie, taillés dans les deux pièces d’un assemblage.
- [Placage de chant](edge-banding.md) : les chants plaqués et la cote de débit.
- [CNC : outils et G-code](cnc.md#not-machined) : les usinages que réalisent les
  programmes CNC.
