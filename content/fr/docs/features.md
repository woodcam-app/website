---
title: "Fonctions"
weight: 4
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Extrusion, enlèvement, révolution, congé et chanfrein, et que faire quand une étape échoue."
source: "docs/user/fr/features.md"
---
Une fonction est une étape de l’historique de la pièce : une esquisse poussée en planche,
un enlèvement, une arête arrondie. La liste **Fonctions**, à gauche, les tient dans l’ordre,
et woodCAM construit la pièce en les exécutant depuis le haut. Cette page présente les
fonctions de forme de l’onglet **Forme** ; les usinages de menuiserie nommés sont dans
[Usinages](operations.md).

## Extrusion : faire une planche {#extrude}

1. Sélectionnez une esquisse dans l’arbre (il lui faut un contour fermé).
2. **Forme › Extrusion** (`E`).
3. Réglez la **Profondeur** — l’épaisseur de la planche — et cochez **Inverser le sens**
   pour la faire pousser de l’autre côté du plan de l’esquisse. L’aperçu montre le
   résultat pendant la saisie.
4. Cliquez sur **Extrusion**.

## Enlèvement : retirer de la matière {#cut}

**Enlèvement** (`X`) pousse dans la pièce une esquisse tracée sur une face, en enlevant du
bois. **Traversant** est coché au départ, pour un contour découpé de part en part ;
décochez-le et réglez la **Profondeur** pour un creux.

Un enlèvement n’a pas de nom de menuiserie, donc la fiche de débit ne peut pas dire quel
outil le fait : elle le liste comme un travail à faire d’après le modèle. Quand c’est en
fait une rainure, une feuillure, une rainure transversale, une poche ou un trou, utilisez
cette commande-là (voir [Usinages](operations.md)) : la sortie atelier nommera la machine
et son réglage.

## Révolution : tourner un profil {#revolve}

**Révolution** (`V`) fait tourner une esquisse autour d’un axe, comme au tour : un bouton,
un pied, un pommeau. Tracez la moitié du profil contre une ligne, puis choisissez l’**Axe**
— une ligne de l’esquisse (un axe de construction est proposé en premier) ou un des axes
de la pièce situé dans le plan de l’esquisse. **Angle** vaut 360 pour un tour complet.

Les pièces tournées ne figurent pas encore sur la fiche de débit : elles y sont listées
comme travail à faire d’après le modèle.

## Lissage : faire passer un volume par des sections {#loft}

**Lissage** fait passer un volume par deux esquisses de section ou plus, l’une après
l’autre : un pied arrière de chaise d’un bas carré à un haut rond, un pied galbé, un
accoudoir sculpté.

1. Dessinez chaque section comme un seul contour fermé, sans trou. Des sections
   dessinées sur un même plan — un bas et un haut tous deux sur le plan de dessus —
   conviennent : le lissage écarte chacune de son plan de son décalage.
2. Choisissez la première section dans l’arbre, puis Ctrl-cliquez les autres dans l’ordre.
3. **Forme › Lissage**. Le formulaire liste chaque section (**Section 1**, **Section 2**…) avec son décalage le
   long de la normale au plan de son esquisse, et une ligne vide pour en ajouter une. Une
   esquisse peut servir deux fois : le même carré au bas d’un pied (décalage 0) et en haut
   (décalage 600), avec une taille ronde entre les deux.
4. Laissez **Rail** sur aucun pour aller droit d’une section à l’autre, ou choisissez une
   esquisse contenant une seule suite ouverte de lignes, d’arcs et de splines que le
   lissage suit — l’échine d’un accoudoir cintré, dessinée sur un plan en travers des
   sections.
5. Le lissage est lisse : une seule surface passe par toutes les sections. Cochez
   **Réglé** pour des faces planes d’une section à la suivante, les facettes d’un pied
   façonné à la main. Un lissage sur rail est toujours lisse.
6. Cliquez **Lissage**. Le premier lissage fait le corps de la pièce ; un suivant s’y
   ajoute.

Les côtés sont nommés d’après les lignes de la première section : un congé ou un trou
placé dessus suit une modification des sections.

Un lissage peut échouer sur des sections qui semblent correctes : des contours qui se
croisent en tournant, un rail sur lequel les sections ne sont pas posées, une surface
que le noyau géométrique ne sait pas construire. Le lissage est alors marqué en échec
avec la raison — quelle section, et pourquoi — et le reste de la pièce se construit.
Essayez moins de sections, des sections au même nombre de coins, ou **Réglé**.

À l’atelier, aucun guide ni gabarit ne coupe un lissage : la fiche de débit et la liste
d’outils disent qu’il se sculpte en 3D, sur la CN (une fraise droite pour l’ébauche, une
fraise hémisphérique pour la finition) ou à la main. Choisissez le lissage dans l’arbre —
ou faites un clic droit dessus — et **Usinages › Gabarit 1:1** imprime un gabarit à taille
réelle de chaque section, dans l’ordre du lissage, chacun titré avec sa place et barré
d’une croix sur l’origine de son esquisse : tracez un axe le long du brut, alignez-y la
croix de chaque gabarit, et sculptez de l’un à l’autre.

## Cintrage : un lamellé-collé cintré ou un cintrage par traits de scie {#bend}

**Cintrage** fait une pièce cintrée le long d’une courbe : la traverse de dossier d’une
chaise, une ceinture courbe, un patin de rocking-chair. C’est une opération nommée, pas un
balayage, car l’atelier doit savoir comment la pièce est cintrée.

1. Dessinez la courbe dans une esquisse, en une seule suite ouverte de lignes, d’arcs et de
   splines, bout à bout. Là où deux morceaux se rejoignent, ils doivent être tangents — le
   bois se cintre suivant une courbe, pas dans un angle — reliez donc une ligne à un arc
   par un congé ou une contrainte de tangence.
2. Choisissez l’esquisse dans l’arbre. **Forme › Cintrage**.
3. La courbe est une face de la pièce. **Épaisseur** se mesure à travers la courbe,
   **Largeur** le long de la normale au plan de l’esquisse — la largeur à laquelle les
   lames sont refendues. Le bois se trouve à gauche de la courbe dans le sens où elle a été
   dessinée ; cochez **Retourner** pour le mettre de l’autre côté. Dessinez la courbe que
   vous connaissez : l’intérieur d’une traverse de dossier autour de l’assise, l’extérieur
   d’une ceinture le long du caisson.
4. **Fabrication** :
   - **Lamellé-collé** colle des plis minces sur un gabarit. Les plis se déduisent de la
     courbe la plus serrée : un pli se cintre à environ 50 fois son épaisseur, selon
     l’essence, une courbe de 150 mm demande donc des plis de 3 mm au plus. Cochez **Mes
     propres plis** si vous avez un placage d’épaisseur donnée, et indiquez son
     **Épaisseur des plis**.
   - **Traits de scie** scie des traits en travers de la face intérieure à la scie
     circulaire, en laissant une fine peau de bois, et cintre la planche jusqu’à ce qu’ils
     se referment. Indiquez le **Trait de scie** — la largeur de la lame — et la **Peau
     laissée sous les traits**. Un cintrage par traits de scie ne cintre que dans un sens.
5. Cliquez **Cintrage**. Le premier cintrage fait le corps de la pièce ; un suivant s’y
   ajoute.

La face dessinée est nommée d’après les lignes et les arcs de la courbe : un trou placé
dessus suit une modification de la courbe.

Un cintrage échoue, avec la raison, quand la courbe fait un angle (le message dit où),
quand le bois se trouve à l’intérieur d’une courbe plus serrée que son épaisseur, quand la
courbe est droite ou fermée, quand la peau d’un cintrage par traits de scie est aussi
épaisse que la planche, ou quand un cintrage par traits de scie doit cintrer dans les deux
sens. Le reste de la pièce se construit.

À l’atelier, la fiche de débit dit comment la pièce se fait avant tout autre travail.
Un lamellé-collé est donné par ses plis — combien, de quelle épaisseur, à quelle largeur
et quelle longueur les couper, avec 25 mm à recouper à chaque bout — et par le gabarit de
cintrage sur lequel on les colle. Un cintrage par traits de scie est donné par sa planche,
la largeur et la profondeur des traits, et chaque série de traits : combien, à quel
écart, et où elle commence et finit le long de la planche depuis le bout où commence la
courbe. Choisissez le cintrage dans l’arbre — ou faites un clic droit dessus — et
**Usinages › Gabarit 1:1** imprime le gabarit à taille réelle : les deux
moitiés pour un lamellé-collé, celle de l’intérieur pour un cintrage par traits de scie.
Empilez du MDF de 18 mm aussi large que la pièce plus une marge, chantournez ou défoncez
chaque couche sur le gabarit et affleurez-la sur la première. Chaque moitié se tient à
6 mm de la pièce pour une contre-forme en isorel sur chaque face. Le gabarit d’un
lamellé-collé est tracé un peu plus serré que la courbe — d’environ un sur le nombre de
plis au carré — car un collage se détend d’autant en sortant du gabarit.

## Congé et chanfrein : arrondir ou abattre une arête {#edges}

1. Choisissez l’arête dans la vue.
2. **Forme › Congé** (`F`) l’arrondit à un **Rayon**, comme une fraise à arrondir.
   **Forme › Chanfrein** (`C`) l’abat à plat, en retrait d’une **Distance** sur chaque face ;
   cochez **Deux distances** pour un chanfrein inégal, la seconde mesurée **Sur la seconde
   face**.
3. Tant que le formulaire est ouvert, cliquez d’autres arêtes dans la vue pour les arrondir
   ou les abattre aussi ; elles s’éclairent en bleu, et **Arêtes** les compte. Cliquez de
   nouveau une arête pour l’écarter.
4. Cliquez sur **Congé** ou **Chanfrein**.

Pour changer les arêtes plus tard, sélectionnez le congé ou le chanfrein dans l’arbre :
cliquez une arête pour l’ajouter, ou un de ses arrondis (ou pans) pour enlever cette arête,
puis **Appliquer**. **Rétablir** remet les arêtes comme elles étaient. La dernière arête ne
peut pas être enlevée.

Chaque arête est tenue par les deux faces entre lesquelles elle se trouve : elle reste la
même arête quand une étape antérieure change la taille de la planche. Une arête qui longe
une face créée par le congé lui-même, ou par une étape qui le suit, ne peut pas être
ajoutée : elle n’existe pas encore là où le congé est fait.

![Une tablette au chant avant arrondi de 6 mm et au chant arrière chanfreiné de 3 mm](docs/img/fr/features-edges.svg)

Un congé ou un chanfrein peut échouer sur une planche tout à fait valable : le rayon peut
être plus large qu’une face voisine de l’arête — un arrondi de 30 mm sur une planche de
18 mm — et le noyau géométrique ne sait pas le faire. C’est un résultat prévu, traité
comme ci-dessous.

## Profils d’arête : passer une fraise le long d’une arête {#edge-profiles}

Un arrondi, une gorge, une doucine romaine, une baguette, un chanfrein ou un bec-de-corbin
se taille comme à l’atelier : une fraise à roulement passée le long de l’arête, à la table
de défonceuse.

1. Choisissez l’arête dans la vue.
2. **Forme › Profil d’arête**, ou clic droit sur l’arête. Choisissez la **Fraise** —
   **Arrondi**, **Chanfrein**, **Gorge**, **Doucine romaine**, **Baguette** ou
   **Bec-de-corbin** — et sa taille comme elle se vend : un **Rayon** pour un arrondi, une
   gorge, une doucine ou une baguette ; une **Profondeur** et un angle pour une fraise à
   chanfrein (45 donne le chanfrein d’équerre) ; une **Largeur** et une **Profondeur** pour
   un bec-de-corbin.
3. Cliquez d’autres arêtes pour les profiler aussi ; **Arêtes** les compte. Cliquez de
   nouveau une arête pour l’écarter.
4. Le roulement roule sur la plus étroite des deux faces de chaque arête — le chant d’une
   planche, pas sa face. Cochez **Roulement sur l’autre face (planche retournée)** pour une
   doucine, une baguette ou un bec-de-corbin taillé dans l’autre sens.
5. Cliquez sur **Profil d’arête**.

Là où deux arêtes profilées se rejoignent en angle saillant, le coin sort d’onglet, comme
le laisse le roulement ; une arête ronde, un plateau rond ou un coin arrondi est suivi
sur tout son tour. Chaque arête est tenue par ses deux faces, comme celle d’un congé.

La fiche de débit règle la table de défonceuse — « table de défonceuse, fraise à arrondir
6 mm, à roulement — 4 arêtes, 1800 mm en tout, 1 passe », en passes d’environ 6 mm pour
une grosse fraise ; la liste d’outils nomme la fraise de la bibliothèque de cette forme et
de cette taille, ou la dit manquante ; le plan l’indique, « arrondi R6 » ; et le devis
compte la table de défonceuse au mètre, dans Fichier › Préférences › Coûts. Un profil plus
profond que la face où roule le roulement, ou sur un angle rentrant, échoue seul et dit
pourquoi ; la planche garde son arête vive.

## Fuselages et tournages : amincir un pied vers le sol {#tapers-and-turnings}

Un pied s’amincit vers le sol de deux façons, et woodCAM garde chacune comme l’atelier la
fait, pour que la fiche de débit puisse dire comment.

*Un fuselage* est ce que laisse le gabarit à fuseler sur la scie sur table : chaque face
entamée d’une profondeur au pied et de rien une longueur plus haut, une passe par face.

1. Choisissez le bas du pied dans la vue : l’extrémité plane où finit le fuselage.
2. **Forme › Fuselage**, ou clic droit sur le bas du pied. Le formulaire liste les côtés
   du pied, tous cochés. Laissez cochées les deux faces intérieures pour un pied Shaker,
   les faces extérieures d’aplomb ; les quatre pour un pied centré sous le plateau ; une
   seule pour un montant écarté.
3. Tapez les deux cotes du gabarit : **Longueur, depuis l’extrémité** — où commence le
   fuselage, d’habitude un peu sous la ceinture pour que l’épaulement de la ceinture
   porte sur une face d’équerre — et **Profondeur à l’extrémité, par face**. Un pied de
   45 mm fuselé sur ses deux faces intérieures jusqu’à 30 mm au pied a 15 mm de
   profondeur ; sur les quatre faces, 7,5 mm. Les deux acceptent un paramètre ou une
   expression.
4. Cliquez sur **Fuselage**.

*Un tournage* est ce que le tour laisse d’un carrelet : rond selon un profil sur une
longueur depuis le pied, et carré au-dessus — le dé où s’assemblent les ceintures.

1. Choisissez le bas du pied dans la vue.
2. **Forme › Tournage**, ou clic droit sur le bas du pied. Écrivez le profil comme se lit
   une baguette de report, chaque point une distance depuis le pied, puis `Ø` et le
   diamètre, les points séparés par `;` — `0 Ø28; 435 Ø36; 500 Ø26; 545 Ø38; 580 Ø38`.
   Si votre clavier n’a pas de `Ø`, tapez `@`. Le dernier point est où commence le carré.
   Le formulaire s’ouvre sur un pied tourné à l’échelle du carrelet.
3. Cliquez sur **Tournage**.

Les faces au-dessus d’un fuselage ou d’un tournage gardent leur nom, si bien qu’une
mortaise placée sur la face intérieure d’un pied la retrouve. Cliquez l’un ou l’autre
dans l’arbre pour en changer les cotes ou le profil ; un fuselage garde les faces qu’on
lui a données — pour en fuseler d’autres, supprimez-le et ajoutez-en un nouveau.

La fiche de débit les règle une fois les assemblages taillés — « Fuselage1 : gabarit
à fuseler, 2 faces, 15 mm sur 550 mm depuis le pied (1,6°) », « Tournage1 : tour à
bois, tourné sur 580 mm depuis le pied, Ø26 à Ø38 mm » — la liste d’outils demande une
scie sur table et un gabarit à fuseler, ou un tour, et le plan CNC laisse les deux à
l’atelier. Un fuselage plus long que le pied ou si profond qu’il ne laisse pas de bois,
ou un profil dans le désordre ou plus long que le carrelet, échoue seul et dit pourquoi ;
le pied reste carré.

## Modifier une fonction {#edit}

Cliquez une fonction dans l’arbre : ses valeurs remplissent le panneau de droite, et ses
faces s’allument dans la vue. Changez-les et cliquez sur **Appliquer** ; **Rétablir** remet
ce qu’elle avait. Appliquer reconstruit cette fonction et tout ce qui suit, rien de ce qui
précède.

- **Suspendre**, sur une ligne, saute cette fonction à la reconstruction sans la supprimer ;
  **Rétablir** la remet.
- Faites glisser une ligne vers le haut ou le bas pour changer l’ordre, ou sélectionnez-la
  et appuyez sur `Alt ↑` / `Alt ↓`. Une fonction placée au-dessus d’une autre dont elle a
  besoin est marquée en échec, avec la raison ; la redescendre répare.
- `Ctrl Z` annule chacune de ces actions.

## Quand une fonction échoue {#failed}

Une fonction qui ne peut pas être construite ne casse pas la pièce. Elle est gardée,
marquée en échec, et tout le reste est construit sans elle :

- sa ligne dans l’arbre porte ⚠ et la raison, par exemple « un rayon de 30 mm est trop
  grand pour arrondir cette arête ; le plus grand qui passe est 17,99 mm » ;
- la barre d’état dit combien de fonctions ont échoué, et lesquelles ;
- la fiche de débit et le plan s’ouvrent sur un avertissement qui la nomme, pour que
  personne ne débite une planche à laquelle il manque une étape.

![Une fiche de débit qui s’ouvre sur un avertissement : le congé n’a pas pu être construit](docs/img/fr/features-failed-cut-sheet.svg)

Pour réparer, sélectionnez la fonction en échec et changez ce que la raison désigne — ici,
un rayon plus petit — puis **Appliquer**. Si une étape dont elle dépend a échoué,
réparez d’abord celle-là. Une fonction que vous ne pouvez pas encore réparer peut être
suspendue pendant que vous travaillez sur le reste.

## Exemple : arrondir le chant avant d’une tablette {#example}

1. Tracez un rectangle de 400 × 250 sur le plan de dessus et extrudez-le de `18` (comme
   dans [Votre première pièce](first-part.md)).
2. Choisissez la longue arête du dessus, à l’avant. **Congé**, **Rayon** `6`, **Congé**.
3. Choisissez la longue arête du dessus, à l’arrière. **Chanfrein**, **Distance** `3`,
   **Chanfrein**.
4. Essayez un **Rayon** de `30` sur l’arête avant : le congé échoue, la tablette reste, et
   la fiche de débit avertit. Remettez `6` et **Appliquer**.

## Dépannage {#troubleshooting}

### Un congé ou un chanfrein échoue {#fillet-failed}

Le noyau géométrique ne sait pas toujours arrondir ou abattre une arête, même sur une
planche saine. La raison, sur la ligne, dit de quel cas il s’agit :

- *trop grand pour arrondir cette arête ; le plus grand qui passe est …* : le rayon ou la
  distance ne tient pas sur la planche. Un arrondi de 30 mm sur une planche de 18 mm est
  impossible ; la raison donne le plus grand possible, réglez le **Rayon** à cette valeur ou
  moins.
- *il est sans doute plus large qu’une face voisine de l’arête* : le noyau a refusé même
  des tailles plus petites, la taille n’est donc pas seule en cause ; essayez un **Rayon**
  plus petit, ou arrondissez les arêtes une à une.
- *les deux faces ne se rejoignent plus en une arête* : une modification antérieure a
  déplacé les faces entre lesquelles l’arête a été choisie. Choisissez de nouveau l’arête,
  faites un nouveau congé, puis supprimez l’ancien.
- *aucune arête* : le congé vient d’un fichier plus ancien ou a perdu son arête ;
  choisissez-en une.

Deux congés qui se rejoignent à un coin peuvent échouer ensemble là où chacun seul se
construirait : faites d’abord le plus grand, ou faites-les un peu plus petits.

Une taille qui dépasse de un millimètre au plus ce qui passe — un chanfrein de 3/4" sur une
planche de 3/4", qui prend toute la face voisine de l’arête — n’est pas un échec : elle est
taillée au plus grand qui passe, un centième de millimètre en dessous au plus, et la ligne
porte ⚠ avec la taille demandée et la taille taillée.

### Une extrusion ou un enlèvement échoue {#extrude-failed}

- *le profil est ouvert*, *se croise* ou *n’enferme aucune surface* : c’est l’esquisse qui
  pose problème, pas l’extrusion. Voir [Un profil qui n’est pas fermé](sketching.md#profile-open).
- *cet enlèvement n’atteint pas la pièce* : l’esquisse de l’enlèvement est hors de la
  planche, ou il part du mauvais côté. Cochez ou décochez **Inverser le sens**, ou
  déplacez l’esquisse.
- *cet enlèvement retire toute la pièce* : le contour couvre la planche et la profondeur
  la traverse. Vérifiez l’esquisse et la **Profondeur**.

### Une fonction a perdu ce à quoi elle se réfère {#reference-lost}

Une fonction tient aux faces et aux fonctions dont elle est faite. Quand une modification
antérieure en supprime une, la place plus bas, coupe une face en deux ou l’enlève, la
raison le dit :

- *utilise une fonction qui n’existe plus* ou *qui vient après elle dans l’arbre* : remettez
  ce qui a été supprimé (`Ctrl Z`), ou faites glisser la fonction sous celle qu’elle utilise.
- *utilise une fonction dont la construction a échoué* : réparez d’abord celle-là ;
  celle-ci suit.
- *une fonction suivante a enlevé cette face* ou *a coupé cette face* : modifiez la
  fonction et choisissez de nouveau sa face.

## Pages liées {#related}

- [Esquisser](sketching.md) : les contours dont sont faites les fonctions.
- [Usinages](operations.md) : rainures, feuillures, rainures transversales, poches et
  trous.
- [Répétitions et symétrie](patterns.md) : répéter un trou ou un usinage.
