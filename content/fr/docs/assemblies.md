---
title: "Assembler les pièces"
weight: 15
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Placer les pièces, les contraintes, les déplacements, la vue éclatée et le contrôle des interférences."
source: "docs/user/fr/assemblies.md"
---
Une pièce, c’est une planche. Un assemblage, c’est le meuble : les planches placées là où
elles vont, tenues les unes contre les autres par des contraintes, réunies par des
assemblages (tourillons, tenons…) et équipées de leur quincaillerie. C’est une fenêtre et
un fichier à part, d’où sortent la nomenclature, le plan d’ensemble et la notice de
montage.

## La fenêtre d’assemblage {#window}

![La fenêtre d’assemblage sur le caisson d’exemple : occurrences et étapes à gauche, le ruban au-dessus](docs/img/fr/assemblies-window.png)

- **Occurrences**, à gauche, liste chaque pièce placée. Deux tablettes tirées d’une même
  pièce sont deux occurrences de celle-ci, comptées une fois dans la liste de débit avec
  une quantité de deux. Cliquez une ligne, ou la pièce dans la vue, pour la choisir.
- **Étapes de montage**, en dessous, donne l’ordre dans lequel les planches se montent,
  déduit des contraintes (voir [Étapes de montage](#steps)).
- Le ruban a deux onglets : **Montage** (placer, contraindre, assembler, poser la
  quincaillerie, contrôler) et **Atelier** (les documents d’atelier, voir
  [Documents d’atelier](shop.md)).
- **Fichier › Retour à la pièce** revient à la fenêtre pièce telle que vous l’avez
  laissée. **Fichier › Nouvelle pièce** et **Fichier › Ouvrir une pièce…** y commencent ou
  y ouvrent une pièce à la place, en demandant d’abord si celle qu’elle tenait a des
  modifications non enregistrées ; l’assemblage reste ouvert, prêt pour **Ajouter pièce…**
  une fois la pièce enregistrée.

## Placer des pièces {#place}

- Depuis une pièce, **Montage › Vers assemblage** commence un assemblage où cette pièce
  est placée.
- **Fichier › Nouvel assemblage** en commence un vide. **Fichier › Nouveau caisson…**
  construit tout un caisson d’après ses dimensions : voir
  [Le générateur de caissons](cabinet.md).
- Dans la fenêtre d’assemblage, **Ajouter pièce…** (`I`) place une pièce d’un fichier `.wcam`.
  L’assemblage garde un lien vers le fichier, et suit donc la pièce à chaque
  enregistrement de ce fichier.
- **Pièce ouverte** place une copie de la pièce de la fenêtre pièce, rangée dans
  l’assemblage. La copie est la pièce telle qu’elle était à l’ajout : les modifications
  faites ensuite dans la fenêtre pièce ne l’atteignent pas.
- **Ajouter ensemble…** place tout un assemblage d’un fichier `.wcasm`, comme un tiroir
  dans une commode, déplacé et contraint d’un bloc : voir
  [Les sous-ensembles](sub-assemblies.md).

Une pièce ajoutée à côté d’autres suit le pointeur, de même qu’un sous-ensemble, toutes
ses pièces ensemble. Elle se pose sur la face qu’il
survole — sur une tablette, sous un plateau, contre un côté — ou sur le sol s’il n’y en a
pas, centrée sur le pointeur au millimètre. `R`, ou `Maj` et la molette, la tourne d’un
quart de tour. Cliquez pour la poser : **Déplacer** s’ouvre alors sur elle pour les
derniers millimètres. La vue tourne et zoome toujours pendant qu’elle suit. `Échap` la
laisse à côté de l’assemblage, là où elle a été mise.

Une occurrence marquée 📌 dans la liste est *fixe* : elle reste où elle est, et les
contraintes amènent les autres contre elle. La première pièce placée est fixe ; les
suivantes sont *mobiles* (▭). Cliquez sur la marque pour passer une occurrence de fixe à
mobile et inversement : c’est une modification qu’on peut annuler, et rien ne bouge avant
la contrainte suivante ou **Résoudre**. Le générateur de caissons fixe son côté gauche. Si
rien n’est fixe, les contraintes tiennent immobile la première occurrence qu’une
contrainte touche.

## Déplacer une pièce {#move}

**Déplacer** (`W`, ou un clic droit sur la pièce) fait glisser l’occurrence choisie selon X, Y ou Z, ou la fait tourner autour.
Glissez une flèche pour translater, un anneau pour tourner — il suffit d’en approcher le
pointeur ; de deux à portée, la plus proche est prise — par pas de 1 mm et 15°, `Maj`
pour un mouvement libre — ou tapez les valeurs et appuyez sur `Entrée`. Pendant le
glissement, une petite bulle à côté du pointeur indique la distance parcourue, ou l’angle
de rotation en degrés. `Échap` la remet
en place. Un déplacement s’annule comme toute autre modification. Une occurrence fixe ne
se déplace pas : la barre d’état le dit.

Déplacer à la main sert à un premier placement grossier. Ce sont les contraintes qui
gardent les pièces à leur place quand une dimension change.

## Copier une pièce {#copy}

Choisissez une occurrence et appuyez sur `Ctrl C`, puis sur `Ctrl V` pour en placer une
copie ; chaque `Ctrl V` en place une autre. **Dupliquer** (dans l’onglet Montage à côté de
Déplacer, ou un clic droit) copie tout de suite l’occurrence choisie. Quatre pieds, c’est
un même pied placé quatre fois.

- La copie est la même pièce, pas une nouvelle : la liste de débit la compte avec
  l’originale, et une modification de la pièce change toutes les copies.
- Elle est posée à côté de l’originale selon X, tournée comme elle, et transparente si
  l’originale l’est. Elle est choisie, prête pour **Déplacer** ou une contrainte.
- Ses contraintes et ses assemblages ne sont pas copiés, et elle est mobile même si
  l’originale est fixe : contraignez-la à sa place, ou collez-la avec ses contraintes
  (ci-dessous).
- Copier et coller se font dans un même assemblage. Ce que `Ctrl C` retient est oublié à
  l’ouverture d’un autre assemblage, et rien ne passe par le presse-papiers du système.

Un collage est une seule modification : une annulation retire la copie.

## Copier avec les contraintes {#paste-mates}

Une deuxième étagère sur sa propre paire de tasseaux se contraint comme la première, mais
sur d’autres tasseaux. **Copier avec contraintes** place la copie avec les contraintes de
l’originale, en demandant pour chacune à quoi la copie doit être contrainte. Copiez
l’occurrence avec `Ctrl C` et appuyez sur `Ctrl Maj V`, ou choisissez-la puis
**Copier avec contraintes** (dans l’onglet Montage à côté de Dupliquer, d’un clic droit, ou dans
`Ctrl K`). `Ctrl V` colle toujours sans les contraintes.

Une fenêtre au-dessus de la vue passe les contraintes de l’originale une à une. Chacune
montre le nom et le type de la contrainte, le côté que reprend la copie (la même face,
arête ou coin de la même pièce, nommé comme sur l’originale, qui est choisie dans la vue)
et ce à quoi l’originale est contrainte. Les deux côtés de la contrainte montrée sont
éclairés dans la vue, comme quand on la choisit dans la liste des contraintes, pour voir
quelles faces ces noms désignent. Pour chaque contrainte :

- Choisissez dans la vue ce à quoi la copie est contrainte, comme pour une nouvelle
  contrainte : une face, une arête, un coin, l’axe d’un trou, ou une origine avec
  **Afficher les origines** coché. Une pièce qui porte un choix est dessinée transparente,
  pour pouvoir choisir la face derrière elle. Choisissez de nouveau pour changer.
- **Comme l’original** garde l’autre côté de l’originale : deux étagères sur un même
  tasseau.
- **Ignorer cette contrainte** la laisse de côté : la copie n’a pas cette contrainte.

**Précédente** et **Suivante** passent d’une contrainte à l’autre ; un clic droit dans la vue vaut **Suivante**. **Terminer**, une fois
que chaque contrainte a sa réponse, place la copie avec ses contraintes et résout, pour
qu’elle se mette en place ; la ligne d’état dit ce qu’a fait la résolution. **Annuler**,
le ✕ ou `Échap` ne laissent aucune copie.

- Chaque contrainte garde son type, sa distance, le sens de ses faces et sa colle. Son nom
  est celui de l’originale suivi d’un numéro, « Shelf on left cleat 2 », pour que la liste
  des contraintes n’en montre jamais deux du même nom.
- Un côté qui ne peut pas porter le type de la contrainte, comme une face ronde pour une
  contrainte coïncidente, est refusé à la fin : la fenêtre revient à cette contrainte pour
  la choisir de nouveau, et rien n’est placé.
- Des contraintes qui ne peuvent pas toutes tenir sont gardées avec la copie et nommées,
  comme à l’ajout d’une contrainte : rien ne bouge, et vous corrigez ou supprimez la
  contrainte fautive.
- Une occurrence sans contrainte est collée tout de suite, comme par `Ctrl V`.

La copie, ses contraintes et la résolution sont une seule modification : une annulation
les retire toutes.

## Supprimer une pièce {#delete}

Choisissez une occurrence et appuyez sur `Suppr` ou sur `Retour arrière`, ou choisissez
**Supprimer** (dans l’onglet Montage à côté de Copier avec contraintes, d’un clic droit, ou
dans `Ctrl K`).

- Ses contraintes partent avec elle, ainsi que les assemblages que ces contraintes
  portent, et la quincaillerie posée sur elle ou qui l’atteint, comme une charnière entre
  une porte et le côté qui la porte. Les autres pièces restent où elles sont.
- Une occurrence qui n’emporte rien part tout de suite. Celle qui emporte quelque chose
  demande d’abord, en nommant chaque contrainte, assemblage et ferrure qui partirait ;
  **Annuler** ou `Échap` gardent tout.
- La dernière occurrence d’une pièce retire la pièce de l’assemblage : la liste de débit
  et le fichier ne la portent plus. Un fichier de pièce sur le disque n’est jamais
  supprimé.

Une suppression est une seule modification : une annulation rétablit la pièce avec ses
contraintes, ses assemblages et sa quincaillerie.

## Modifier une pièce {#edit}

**Ouvrir la pièce**, dans le menu du clic droit sur une pièce (dans la vue ou sur sa
ligne), montre la pièce que copie cette occurrence dans la fenêtre pièce, pour la modifier.
**Fichier › Retour à l’assemblage** revient. Chaque occurrence de la pièce suit la
modification ; une contrainte dont la face a disparu est marquée en échec sur sa ligne.

- Une pièce issue d’un fichier `.wcam` s’ouvre comme ce fichier. **Enregistrer la pièce**
  écrit le fichier, et l’assemblage montre la pièce telle qu’enregistrée.
- Une pièce rangée dans l’assemblage — toutes celles d’un caisson généré, ou une pièce placée
  par **Pièce ouverte** — n’a pas de fichier. **Enregistrer la pièce** la réécrit
  dans l’assemblage, qui a alors des modifications non enregistrées : enregistrez
  l’assemblage pour les garder. `Ctrl Z` dans la fenêtre d’assemblage annule la
  modification. **Enregistrer la pièce sous…** écrit un fichier à la place et laisse
  l’assemblage tel quel.

## Contraintes {#mates}

Une contrainte dit comment une face d’une occurrence se place contre une face d’une autre :
le bout d’une tablette contre un côté, un fond contre l’épaulement d’une feuillure.

1. Cliquez sur **Contraintes**, ou appuyez sur `A`. La fenêtre **Nouvelle contrainte** s’ouvre sur la vue ;
   faites-la glisser par son titre si elle cache une face utile. `Échap` la ferme.
2. Cliquez la **Première face** dans la vue, puis la **Seconde face**. L’une ou l’autre
   peut être une arête ou un coin : tant que la fenêtre est ouverte, l’arête sous le
   pointeur s’allume, et un clic près d’elle prend l’arête plutôt que la face ; un coin
   s’affiche comme un point, et près de lui un clic prend le coin avant ses arêtes. Une pièce qui porte
   une sélection devient transparente, et un clic la traverse, pour pouvoir prendre une
   face cachée derrière elle ; elle redevient opaque quand sa sélection est retirée (✕) ou
   que la fenêtre se ferme.
3. Choisissez le **Type**. La liste ne propose que les types que ces deux éléments admettent.
4. **Faces** : **Face à face** (un bout de tablette contre un côté) ou **Dans le même
   sens** (deux devants affleurants). Le choix de départ suit le sens actuel des deux faces.
   Une arête ou un coin n’a pas de côté vers lequel tourner, le choix est donc grisé quand
   l’un d’eux est choisi.
5. Pour une contrainte **Distance**, tapez l’écart. Il est tenu du côté où se trouve la
   seconde face maintenant — une largeur hors tout entre deux faces extérieures marche
   dans les deux sens ; cochez **De l’autre côté** pour la tenir de l’autre côté de la
   première face. Donnez-lui si vous voulez un **Nom**, puis cliquez sur **Ajouter la
   contrainte**. La fenêtre reste ouverte, ses choix effacés et le même type gardé, pour
   la contrainte suivante en deux clics ; **Fermer** ou `Échap` quand vous avez fini.

Dès que les deux choix et le type font une contrainte, la vue la montre appliquée : la
pièce mobile est dessinée là où **Ajouter la contrainte** la laissera, et suit chaque
changement — un autre type, l’autre côté, la distance à mesure que vous la tapez. La
fenêtre dit quand la contrainte ne pourrait pas tenir avec les autres ; les pièces restent
alors où elles sont. Le ✕ à côté d’un choix le retire, et les pièces reviennent, comme
avec **Fermer** ou `Échap`. Rien n’est modifié avant **Ajouter la contrainte**.

| Type | Pour |
|---|---|
| Coïncidence | deux faces en contact, ou affleurantes : la contrainte de tous les jours, et celle qu’un assemblage demande |
| Concentricité | un tourillon dans son trou, deux trous alignés |
| Parallélisme, Perpendicularité | des faces tenues d’équerre ou alignées sans se toucher |
| Tangence | une face ronde contre une face plane |
| Distance | deux faces à un écart donné |
| Soudure | deux pièces en métal soudées face à face, pour de bon ; **Côté du cordon** est celui du cordon, 4 mm s’il est laissé vide |

La soudure n’est proposée qu’entre deux faces planes de pièces en métal. La fenêtre avertit quand les deux métaux ne se soudent pas avec un métal d’apport ordinaire, de l’acier sur de l’aluminium par exemple, et la ligne de la contrainte le dit aussi ; la soudure est faite quand même. Tous les aciers, doux, galvanisé ou inoxydable, se soudent entre eux.

Une arête admet les contraintes de coïncidence, de concentricité, de parallélisme et de
perpendicularité. Une arête droite compte comme sa droite, et une arête ronde, comme le
bord d’un trou, comme l’axe de son cercle. Contre une face, la coïncidence couche l’arête
dans le plan de la face, ou pose le bord à plat dessus. Deux arêtes en coïncidence sont
sur une même droite. La concentricité met un bord sur l’axe d’un tourillon. La distance
et la tangence demandent une face de chaque côté. Une arête taillée par un assemblage,
comme la lèvre d’une mortaise, ne peut pas être choisie : prenez l’arête de la pièce
elle-même à côté.

Un coin, là où trois faces se rejoignent, compte comme un point. La coïncidence le pose sur
un autre coin, dans le plan d’une face ou sur la droite d’une arête droite. La distance le
tient à un écart donné d’une face plane. La concentricité le met sur l’axe d’un trou ou
d’un tourillon. Le parallélisme, la perpendicularité et la tangence demandent une
direction, qu’un point n’a pas. Un coin fait par un assemblage, comme l’épaulement d’un
tenon, ne peut pas être choisi.

L’axe d’un trou ou d’un tourillon peut aussi être un côté. Tant que la fenêtre est ouverte,
pointer une face ronde dessine son axe en pointillé, qui reste jusqu’à ce qu’une autre face
ronde soit pointée ; cliquez le trait pour prendre l’axe plutôt que la face. Un axe
compte comme une arête droite : la coïncidence le couche dans une face ou l’aligne sur
une arête ou un autre axe, le parallélisme le dresse d’équerre à une face, la
perpendicularité le couche le long d’elle.

Pour une pièce sans face à contraindre, comme un pied tourné ou une ferrure importée, cochez
**Afficher les origines** dans la fenêtre. La pièce sous le pointeur, et chaque pièce qui
porte une sélection, montre sa propre origine : les plans XY, XZ et YZ en petits carrés
teintés, les axes X, Y et Z en traits et l’origine en point. Cliquez l’un d’eux pour en
faire un côté. Un plan compte comme une face plane, un axe comme une arête droite et
l’origine comme un coin. Une origine appartient à la pièce, pas à une face : la contrainte
tient quelle que soit la modification de la pièce.

La liste dit où en est chaque contrainte : **Tenue**, **En conflit** (elle ne peut pas
tenir avec les autres), **En double** (une autre dit déjà la même chose ; l’une ou l’autre
peut être supprimée) ou **Non résolue** (une face qu’elle nomme a disparu — la contrainte
est gardée, avec la raison, jusqu’à ce que vous répariez la pièce ou la supprimiez). Sous
la liste, l’assemblage dit ce qui peut encore bouger, « Shelf peut encore bouger :
1 translation », ou qu’il est entièrement contraint.

**Voir les contraintes**, dans le menu du clic droit sur une pièce, ne garde dans la liste
que les contraintes qui tiennent cette pièce et fait défiler la liste jusqu’à elles ; la
ligne du menu dit combien il y en a, et elle est grisée quand il n’y en a aucune. **Tout
afficher**, au-dessus de la liste, remet toutes les contraintes.

Une contrainte cliquée dans la liste éclaire ses deux côtés en vert. Un côté caché derrière
une autre pièce reste visible, plus pâle : un trou dans une planche ou une face entre deux
planches se voit sans rien rendre transparent. Pour qu’une contrainte se trouve d’un coup
d’œil sur un grand assemblage, même sur une petite pièce, chaque côté reçoit aussi un anneau
vert de taille fixe à l’écran et ses faces sont soulignées d’un contour épais, tous deux
dessinés par-dessus les pièces. Double-cliquez la contrainte, ou appuyez sur `F`
quand elle est éclairée, pour cadrer ses deux côtés dans la vue.

Ajouter une contrainte résout aussitôt : la pièce mobile se déplace jusqu’à ce que ses faces
soient comme la contrainte le dit — le dessous d’une tablette descend sur son tasseau, un
tourillon glisse dans son trou — et la pièce fixe ne bouge pas. **Annuler** reprend la
contrainte et le déplacement ensemble. **Résoudre** recommence, après avoir fixé ou libéré
une pièce ou en avoir déplacé une à la main.

Pour changer une contrainte, cliquez sur le ✎ de sa ligne. La fenêtre **Modifier la
contrainte** s’ouvre avec ses deux côtés choisis, et son type, sa distance, ses faces et
son nom remplis. Changez ce que vous voulez, ou retirez un côté (✕) et choisissez une
autre face. La vue montre le résultat à mesure, comme pour une nouvelle contrainte.
**Enregistrer la contrainte** met la contrainte modifiée à la place de l’ancienne et
résout. Un assemblage de menuiserie qui repose sur la contrainte y reste. **Annuler** reprend la
modification et le déplacement ensemble. Pour une contrainte **Non résolue**, le côté dont
la face a disparu s’ouvre vide : choisissez sa nouvelle face et enregistrez pour la
réparer.

Une pièce modifiée et enregistrée change les assemblages qui l’utilisent. Un assemblage
ouvert résout aussitôt ses contraintes. Un assemblage ouvert plus tard les résout à
l’ouverture : une tablette rallongée repousse le côté contraint à son bout. Si quelque
chose a bougé, l’assemblage s’ouvre modifié, et **Annuler** remet les pièces où le fichier
les avait. Un sous-assemblage dont une pièce a changé est résolu de même dans son parent,
sans toucher au fichier du sous-assemblage. Ouvrez le sous-assemblage et enregistrez-le
pour y garder les nouvelles places.

## Étapes de montage {#steps}

La liste des étapes est écrite d’après les contraintes, jamais tapée : « Étape 2 :
Assembler Shelf à Left side par une rainure transversale (rainure transversale
« Shelf housing » de Left side) ». Une pièce n’arrive qu’une fois en place ce dans
quoi elle entre : un fond attend les rainures où il glisse. Chaque étape dit ce qui la
tient, où coller et combien de temps serrer, et quand vérifier l’équerrage. Changez une
contrainte et les étapes suivent. Les mêmes étapes, dessinées, font la
[notice de montage](assembly-guide.md).
Cliquez sur le titre **Étapes de montage**, ou sur le ▾ devant, pour replier la liste ;
le titre **Contraintes** se replie de même. Le compte sous le titre reste, et le panneau
se souvient de ce que vous avez replié.
Faites glisser une étape pour changer l’ordre, ou fusionnez-en plusieurs : voir
[Changer l’ordre, fusionner des étapes](assembly-guide.md#order).

## Assemblages et quincaillerie {#joints}

**Montage › Assembler** ajoute tourillons, tenon et mortaise, vis en poche, lamelles,
Dominos et queues d’aronde entre deux pièces, et **Quincaillerie** pose charnières,
coulisses, excentriques, vis et taquets. Chacun usine ou perce les deux pièces, et les
documents d’atelier des pièces portent ce travail. [Assemblages](joinery.md) les présente.

## Vue éclatée {#explode}

**Éclater** montre un curseur qui écarte les pièces depuis le milieu de l’assemblage,
pour voir comment elles se montent. La quincaillerie suit la pièce sur laquelle elle est
posée. Ce n’est qu’une façon de regarder : rien n’est déplacé, enregistré ni mis dans
l’historique. Le **Plan d’ensemble** peut imprimer la même vue éclatée (voir
[Documents d’atelier](shop.md#assembly-drawing)).

## Animation {#animation}

**Animation** ouvre un panneau au bas de la vue pour enregistrer des pièces qui bougent
et les relire : pour un client, une vidéo pour le site, ou pour vérifier qu’un tiroir
passe à côté de la porte.

1. Cliquez **Nouvelle** pour créer une animation. Un assemblage en garde autant que vous
   voulez, chacune avec son nom (**Renommer**, **Supprimer**).
2. Cliquez **● Enregistrer**. **Déplacer** s’active. Choisissez une pièce et
   tirez une flèche ou un anneau de son manipulateur, ou tapez le déplacement dans le
   panneau. Chaque déplacement devient une étape de la ligne de temps, d’une seconde. Il
   respecte les contraintes comme Déplacer : une porte ne tourne que sur ses
   charnières, et la façade du tiroir sort avec son caisson.
3. Faites le déplacement suivant. L’enregistrement part de là où l’animation a laissé
   les pièces : ouvrez la porte, puis tirez le tiroir.
4. Cliquez **▶ Lire**, ou faites glisser le curseur du temps, pour la voir. **■ Arrêter**
   remontre l’assemblage tel qu’il est.

L’assemblage lui-même ne bouge jamais : enregistrer, lire ou faire défiler ne change que
ce qui est dessiné. L’animation est enregistrée avec l’assemblage, et chaque modification
peut être annulée.

Cliquez une barre de la ligne de temps pour modifier son étape : sa durée en
secondes, quand elle débute (**À la suite** des autres, ou **En même temps** que celle d’avant : la porte
s’ouvre pendant que le tiroir sort), et son mouvement (**Départ et arrêt doux**, ou
**Régulier**). **Plus tôt** et **Plus tard** la déplacent sur la ligne de temps. Une étape
rejoue exactement le mouvement fait : une porte tournée pivote sur l’axe de ses charnières,
sans couper l’angle. Une rotation tapée au-delà de 180° fait le grand tour, comme tapée.

**Caméra.** Sans étape de caméra, la vidéo est vue d’où est la vue. Orientez la vue comme
vous la voulez et cliquez **+ Vue caméra** : la caméra s’y rend pendant l’étape, en tournant
autour du meuble plutôt qu’à travers.

**Exporter la vidéo.** Choisissez une taille (720p, 1080p, 4K, ou celle de la vue) et un
nombre d’images par seconde, puis où enregistrer le `.mp4`. Chaque image est dessinée comme
la vue la dessine, charnières et poignées suivant leurs pièces. **Arrêter l’export**
abandonne le fichier. Une image 1080p prend environ un dixième de seconde à encoder : une
vidéo de dix secondes à 30 images par seconde prend environ une demi-minute.

Une étape qui déplace une pièce supprimée depuis est dessinée en rouge et le dit ; le
reste de l’animation se lit quand même. Si vous modifiez l’assemblage après
l’enregistrement (une pièce plus longue, une contrainte changée), les étapes rejouent le
mouvement enregistré. Enregistrez de nouveau l’étape si elle ne convient plus.

## Voir à travers une pièce {#ghost}

**Transparence** (dans l’onglet Assembler à côté d’Éclater, `T`, ou un clic droit)
affiche la pièce choisie pâle et transparente, pour voir ce qu’elle cache : un tourillon
dans son trou, un boulon qui traverse les deux planches, le fond derrière un côté de
caisson. La pièce garde ses arêtes, bords des trous compris, pour juger l’alignement à
travers elle. Un clic dans la vue traverse une pièce transparente jusqu’à celle de
derrière ; pour la choisir elle-même, passez par la liste des occurrences. Le
[mètre](#measure) fait exception : il choisit une pièce transparente comme une pleine. Le ◉ d’une
ligne la rend transparente et le ◌ la rend de nouveau pleine ; **Tout opaque** rend
toutes les pièces pleines.

Dans un sous-assemblage, dépliez sa ligne : chaque pièce a son propre ◉ et ◌. Rendez
tout le tiroir transparent depuis sa ligne, puis rendez sa façade de nouveau pleine pour
ne regarder qu’elle, ou rendez transparente une seule pièce. Ce choix est enregistré dans
cet assemblage, pas dans le fichier du sous-assemblage : les autres assemblages qui
utilisent le même tiroir ne changent pas. Changer la transparence depuis la ligne du
sous-assemblage remet toutes ses pièces au même état.

La transparence est enregistrée avec l’assemblage, pour retrouver la vue telle que vous
l’avez laissée, mais ce n’est pas une modification : l’annulation n’y touche pas, et la
liste de débit, les plans, les étapes et le contrôle des interférences restent les mêmes.
L’aperçu dans la pièce montre toutes les pièces pleines.

## Mesurer entre les pièces {#measure}

**Mètre** (`M`, épinglé à droite des onglets comme dans la fenêtre de pièce, ou un clic
droit) mesure les pièces là où elles sont. Choisissez une face ou une arête de n’importe
quelle pièce pour lire son aire, sa longueur ou le diamètre d’un trou ; choisissez-en une
seconde, sur la même pièce ou une autre, pour lire la distance entre elles, tracée d’un
trait dans la vue : le jeu sous une tablette, ou la distance d’une embase de charnière au
chant avant. Deux choix donnent aussi ΔX, ΔY et ΔZ dans les axes de l’assemblage, tracés
en rouge, vert et bleu avec leur longueur écrite dessus, et l’écart d’équerre (« Perpendicular ») quand ce sont deux faces planes
parallèles. Deux choix ronds, trous ou tourillons, se mesurent d’axe en axe,
trait et étiquette (« Centre to centre ») ; maintenir `Ctrl` lit l’écart entre leurs bords (« Gap »). Un troisième choix commence une nouvelle mesure, et `Échap` ou **Fermer**
range le mètre.

Le mètre choisit aussi une pièce [transparente](#ghost) : ses faces, et ses arêtes, celles
du fond comprises, puisqu’on les voit à travers elle. Sa face passe avant ce qu’il y a
derrière ; les arêtes d’une pièce derrière elle se choisissent toujours à travers.

Les boutons **mm** et **in** de la barre de titre du mètre changent les unités des
lectures sans toucher à celles de l’assemblage : vérifiez une planche contre une règle
en pouces tout en travaillant en millimètres. Changer les unités au pied de la fenêtre y
ramène le mètre.

Il mesure l’assemblage monté : l’ouvrir ferme **Éclater**, et il se ferme quand un
formulaire de contrainte, d’assemblage ou de quincaillerie, ou **Déplacer**,
s’ouvre. Rien n’est modifié.

## Contrôler les interférences {#interference}

**Interférences** compare chaque paire d’occurrences, usinages des assemblages faits, et
liste celles qui se partagent du bois, la plus grande d’abord : « Left side et Shelf se
partagent 3.2 cm³ ». Cliquez une ligne pour voir où dans la vue. Une liste vide — « No
parts overlap. » — c’est ce qu’il faut avant de débiter. La liste est une question, pas
une modification ; après un changement elle le dit, et vous relancez le contrôle.

## Enregistrer {#save}

**Fichier › Enregistrer l’assemblage** écrit l’assemblage dans son propre fichier `.wcasm`.
Les pièces ajoutées par **Ajouter pièce…** restent dans leurs fichiers ; enregistrez-les
aussi. **Fichier › Enregistrer l’image…** enregistre une image de la vue en PNG, à la
taille de la vue ou à un format prédéfini jusqu’à la 4K, sur fond blanc ou transparent —
pour un client ou un carnet de fabrication.

## Dépannage {#troubleshooting}

### Des contraintes qui ne tiennent pas {#mate-failed}

- **En conflit** : deux contraintes demandent des choses différentes, souvent une distance
  par-dessus une coïncidence sur les mêmes faces. Supprimez-en une.
- **Non résolue** : une face que nomme la contrainte a disparu de sa pièce. Choisissez de
  nouveau les faces ou supprimez la contrainte.
- *ne peut pas être respectée* après l’ajout d’une contrainte ou **Résoudre** : rien ne
  bouge, et la nouvelle contrainte est gardée. Une fenêtre dit quelle contrainte ne peut
  pas tenir, de combien elle reste décalée et quelles autres contraintes l’en empêchent :
  « `Holes lined up` ne peut pas être respectée : ses axes restent à 42 mm l’un de
  l’autre, à cause de `Ends flush` ». Les contraintes en cause sont dessinées en rouge
  dans la vue, même derrière d’autres pièces, et les pièces qu’elles tiennent sont nommées
  en rouge dans la liste. **Supprimer** dans la fenêtre retire la nouvelle contrainte
  (Annuler la rend). **La garder** la laisse, pour corriger l’une des autres.

### Une pièce introuvable {#part-missing}

Un assemblage se réfère aux fichiers de ses pièces. Quand l’un d’eux a été déplacé,
renommé ou supprimé, l’instance dit *le fichier de pièce est introuvable* et garde sa place.
Remettez le fichier où il était, ou retirez l’instance et placez de nouveau la pièce depuis
là où elle se trouve.

## Pages liées {#related}

- [Le générateur de caissons](cabinet.md) : tout un caisson d’après ses dimensions.
- [Les sous-ensembles](sub-assemblies.md) : un tiroir de son propre fichier placé tout entier.
- [Assemblages](joinery.md) : les assemblages et la quincaillerie de caisson.
- [Documents d’atelier](shop.md) : fiches de débit, plan de débit, plans et nomenclature.
- [La notice de montage](assembly-guide.md) : les étapes en notice illustrée.
