---
title: "Prise en main"
weight: 1
group: "Pour commencer"
group_anchor: "start"
group_weight: 1
description: "La fenêtre, les unités, les préférences, l’enregistrement et la récupération du travail après un plantage."
source: "docs/user/fr/getting-started.md"
---
woodCAM est un logiciel de bureau : vous dessinez une pièce, vous y taillez des
assemblages nommés, et il vous donne la fiche de débit, le plan et le programme CNC. Cette
page présente la fenêtre, la façon de commencer et de garder votre travail, et le réglage
de woodCAM pour votre atelier.

## Installer et lancer woodCAM {#install}

woodCAM s’installe à partir du paquet fait pour votre ordinateur (sous Linux, un paquet
`.deb` ou une AppImage). Une fois installé, lancez-le depuis le menu des applications comme
tout autre logiciel. Il ne demande ni réseau ni compte : tout, ce guide compris, est sur
votre ordinateur.

Un seul woodCAM tourne à la fois. Le relancer ramène la fenêtre ouverte au premier plan
plutôt que d’ouvrir une seconde copie qui pourrait écraser votre fichier.

## L’écran d’accueil {#welcome}

woodCAM s’ouvre sur l’écran d’accueil, par-dessus une planche d’exemple.

![L’écran d’accueil : les façons de commencer à gauche, les fichiers récents à droite](docs/img/fr/getting-started-welcome.png)

- **Nouvelle pièce** : une pièce vide, dans les unités et le bois des Préférences.
- **Nouvel assemblage** : un assemblage vide où placer des pièces.
- **Nouveau caisson…** : un caisson bas construit d’après ses dimensions extérieures,
  avec ses pièces et ses assemblages déjà en place.
- **Ouvrir une pièce…** et **Ouvrir un assemblage…** : un fichier de pièce `.wcam` ou un
  fichier d’assemblage `.wcasm`.
- **Planche d’exemple** : un côté en chêne de 600 × 300 × 18 mm avec un trou de
  tourillon, pour faire des essais.
- **Caisson d’exemple** : deux côtés et une tablette, assemblés, pour essayer la fenêtre
  d’assemblage.
- **Récents** liste les pièces et assemblages ouverts ou enregistrés en dernier. Un
  fichier déplacé ou supprimé est retiré de la liste, avec un message qui le dit.

**Fermer** (ou `Échap`) garde la planche d’exemple à l’écran. Décochez **Afficher au
démarrage** pour arriver directement dans la fenêtre la prochaine fois ; le même choix est
dans les Préférences.

## La fenêtre {#window}

![La fenêtre de pièce avec la planche d’exemple](docs/img/fr/getting-started-window.png)

- *En haut à gauche* : les menus **Fichier** et **Aide**, **Annuler** et **Rétablir**, et
  le nom de la pièce. Un point après le nom signale des modifications non enregistrées.
- *Les onglets* : les outils, dans l’ordre du travail — **Esquisse**, **Forme**,
  **Usinages**, **Montage**, **Atelier**. Les boutons de chaque onglet sont groupés par
  usage.
- **Fonctions**, à gauche : l’historique de la pièce, une ligne par étape, dans l’ordre.
  Une étape en échec porte un ⚠ et la raison sur sa ligne.
- *La vue*, au centre : la pièce, dessinée dans son bois.
- *Le panneau* de droite : le **Matériau**, le **Fil** et la **Finition** de la pièce
  quand rien n’est sélectionné, les valeurs d’une fonction quand elle l’est, et le
  formulaire de la commande en cours. **Applicable ici** liste les commandes qui
  conviennent à ce que vous avez choisi.
- *La barre d’état*, en bas : ce que woodCAM vient de faire, une indication pour la
  suite, et le sélecteur `mm` / `in`.

Un bouton grisé dit pourquoi quand on le survole : « Choisissez dans la vue la face plane
à rainurer ». C’est woodCAM qui dit ce qu’il faut à la commande, pas une panne.

### Se déplacer autour de la pièce {#navigate}

- Faites glisser avec le bouton gauche pour tourner la pièce, avec le bouton du milieu
  pour la déplacer, et tournez la molette pour zoomer.
- Cliquez une face, une arête ou un sommet pour le choisir. Un clic droit dessus propose
  les commandes qu’il accepte.
- Les boutons de vue en bas à gauche, ou les touches, montrent la pièce de face :
  `0` iso, `1` dessus, `2` dessous, `3` face, `4` arrière, `5` gauche, `6` droite, et `Z`
  cadre toute la pièce.
- **Mètre** (`M`), épinglé à droite des onglets, mesure une aire, une longueur, un
  diamètre, ou la distance entre deux points choisis. Deux choix donnent aussi ΔX, ΔY et
  ΔZ, tracés en rouge, vert et bleu à côté du trait, chacun avec sa longueur écrite dessus, et, pour deux faces planes parallèles,
  l’écart (« Perpendicular ») mesuré d’équerre entre elles. Deux trous ou tourillons,
  choisis par leur paroi ou leur bord, se mesurent d’axe en axe : le trait va d’un centre
  à l’autre et l’étiquette lit leur entraxe (« Centre to centre »). Maintenir `Ctrl` mesure
  bord à bord, le bois qui reste entre eux (« Gap »). Ses boutons **mm** / **in** le
  font lire dans l’une ou l’autre unité sans changer celle du document.
- **Récents**, en haut à gauche de la vue, ouvre les derniers fichiers travaillés, Pièces
  et Assemblages à part, du plus récent au plus ancien, celui à l’écran marqué. Un clic en
  ouvre un, en demandant d’abord s’il reste des modifications non enregistrées. Cliquez à
  nouveau sur **Récents** pour le replier ; il reste comme vous l’avez laissé.

### Le fond et la mise en situation {#presentation}

L’onglet **Vue** change la couleur derrière le modèle, le place dans une pièce meublée et
en fait un rendu photoréaliste : voir [Présenter son travail](presentation.md).

### Trouver une commande {#search}

Appuyez sur `Ctrl K` (ou cliquez sur **Chercher une commande**) et tapez quelques lettres
de ce que vous voulez : `feuillure`, `congé`, `fiche de débit`. La liste dit où se trouve
la commande et, quand elle ne peut pas encore s’exécuter, ce qu’il lui faut. Les noms
anglais marchent aussi. La plupart des commandes ont un raccourci d’une lettre, affiché
sur leur bouton : `S` Nouvelle esquisse, `E` Extrusion, `G` Rainure, etc.

`Ctrl Z` annule et `Ctrl Maj Z` rétablit, aussi loin que remonte votre séance.
`Ctrl N` crée un nouveau document et `Ctrl O` en ouvre un : une petite fenêtre demande
s’il s’agit d’une pièce ou d’un assemblage, depuis l’une ou l’autre fenêtre.

## La matière de la pièce {#material}

**Forme › Matériau**, un clic droit sur la pièce ou dans le vide, ou un clic sur la ligne
de la pièce elle-même, en haut des **Fonctions**, montre la pièce dans le panneau avec son
**Matériau** : chaque choix en pastille, groupé en **Bois massif**, **Panneaux**,
**Plastique** et **Métal**, celui de la pièce marqué. Cliquez-en un autre pour le changer.

Le changement est une étape, annulée par `Ctrl Z`. La vue dessine la nouvelle matière — le
fil pour le bois, une surface unie ou métallique pour le plastique et le métal — et la
fiche de débit, la nomenclature et le calepinage la nomment. Chaque matériau a un poids,
dont la notice de montage se sert pour dire quand une pièce se porte à deux. Le MDF, le
HDF, l’aggloméré, l’OSB, le panneau mélaminé, le HPL, les plastiques et les métaux n’ont
pas de fil : la fiche de débit les laisse placer dans un sens ou dans l’autre.

## Millimètres ou pouces {#units}

Le sélecteur `mm` / `in`, en bas à droite, change l’affichage des longueurs de la
pièce. Il ne change jamais la pièce : un panneau de 18 mm reste le même dans les deux.

Vous pouvez taper une longueur dans n’importe quel champ, quel que soit l’affichage :

| Vous tapez | Cela veut dire |
|---|---|
| `18` | 18 mm dans une pièce affichée en mm, 18 pouces dans une pièce affichée en pouces |
| `18 mm`, `1,8 cm` | toujours des millimètres |
| `3/4`, `3/4"`, `1 1/2"`, `1-1/2"` | des pouces, écrits comme sur un mètre ruban |
| `6' 2"` | pieds et pouces |
| `0,75` | la virgule décimale marche aussi |
| `3/4+1/8`, `(3/4)/2`, `12 + 39`, `600 - 2*18` | le calcul fait : 7/8", 3/8", 51 mm, 564 mm |

Un calcul est gardé comme la longueur qu’il donne, et le champ l’affiche à côté du
texte, `= 7/8"`. Ses nombres sans unité se lisent comme `18` seul, dans les unités de la
pièce. `1-1/2"` seul reste un pouce et demi, pas une soustraction. Pour qu’un champ suive
un paramètre, tapez son nom : voir [Paramètres](parameters.md).

Les pouces s’affichent en fractions — au 1/64" à l’écran, au 1/32" sur la fiche de
débit — et une longueur qui ne tombe pas sur une fraction le dit : `scant 23/32"` est un
peu moins, `strong 23/32"` un peu plus. Sur la fiche de débit, un panneau de 18 mm est un
« scant 23/32" » : une rainure transversale taillée pour du contreplaqué de 23/32" exact y
aurait un quart de millimètre de jeu.

## Préférences {#preferences}

**Fichier › Préférences…** (`Ctrl ,`) règle :

- **Unités** et **Bois** des nouvelles pièces et des nouveaux assemblages. Ceux qui sont
  déjà ouverts gardent les leurs.
- **Magnétisme** : si le curseur d’esquisse s’accroche aux coins, aux milieux et aux
  arêtes, et à quelle distance (**Rayon d’accroche**, en pixels à l’écran).
- **Sauvegarde auto** : la fréquence de la copie du travail non enregistré (toutes les
  minutes sauf autre choix), ou **Désactivée**.
- **Au démarrage** : si l’écran d’accueil s’ouvre.
- **Langue** : français ou anglais, ou **Automatique** pour suivre l’ordinateur. Le guide
  suit aussi.
- **Défonceuse CN** : sa vitesse rapide, son accélération et la durée d’un changement
  d’outil, pour les durées des programmes.
- **Chiffrage** : la devise, les taux CN et main-d’œuvre, la marge, la TVA et la
  facturation des panneaux, pour le [panneau Coût et les devis](costing.md#rates).
- **Mouvement du bois** : le plus sec et le plus humide que devient le bois là où le meuble
  vivra, pour les [contrôles de menuiserie](checks.md#moisture).
- **Flèche des tablettes** : ce que porte une tablette qui n’a pas sa propre charge, pour
  le [contrôle de flèche](checks.md#shelf-load).

## Enregistrer, ouvrir et renommer {#save}

- **Fichier › Enregistrer la pièce** (`Ctrl S`) enregistre dans le fichier de la pièce ;
  la première fois, il demande où.
- **Fichier › Enregistrer la pièce sous…** (`Ctrl Maj S`) enregistre une copie sous un
  autre nom.
- **Fichier › Ouvrir une pièce…** ouvre un fichier `.wcam` — ou un `.wcasm`, ou un
  fichier STEP d’un autre logiciel de CAO ([Fichiers d’autres logiciels de CAO](import.md))
  — et **Fichier › Ouvrir un fichier récent** les fichiers utilisés en dernier.

Si la pièce à l’écran a des modifications non enregistrées, woodCAM demande avant que
quoi que ce soit la remplace.

Pour renommer la pièce, cliquez sur son nom en haut à gauche, ou appuyez sur `F2`, tapez
le nouveau nom et appuyez sur `Entrée` (`Échap` garde l’ancien). Cela renomme la pièce
elle-même — le nom sur sa fiche de débit et ses plans. Son fichier garde son nom jusqu’à
**Enregistrer la pièce sous…**, qui propose le nouveau.

Une pièce dont le fichier est abîmé, ou dont une fonction ne peut pas être construite
par cette version, s’ouvre quand même : ce qui ne peut pas être construit est marqué en
échec, et le reste est là pour être réparé.

## Si woodCAM se ferme sans enregistrer {#autosave}

Pendant que vous travaillez, woodCAM met de côté une copie de toute pièce ou de tout
assemblage non enregistré, à l’intervalle choisi dans les Préférences. Après une séance
normale, il ne reste rien. Si woodCAM a été fermé par un plantage, un arrêt forcé ou une
coupure de courant, le démarrage suivant demande, pour chaque document gardé, en disant
quand sa copie a été faite — *faite il y a 3 minutes* — pour que vous sachiez combien de
travail elle contient :

- **Restaurer** ouvre la copie, marquée non enregistrée. Votre fichier n’est pas touché
  avant que vous enregistriez, et l’enregistrement écrit dans le fichier qu’avait le
  document.
- **Abandonner** jette la copie.
- **Plus tard** la laisse de côté, pour la proposer au démarrage suivant.

Rien n’est jeté sans votre réponse. Une copie illisible est déplacée dans un dossier
`corrupt` à côté des autres et nommée dans un message ; les autres s’ouvrent quand même.
Avec l’intervalle d’une minute, celui par défaut, un plantage coûte au plus une minute
de travail environ.

## Pour continuer {#next}

- [Votre première pièce](first-part.md) : un côté de caisson de l’esquisse à la rainure,
  pas à pas.
- [Esquisser](sketching.md) : tous les outils de tracé, le magnétisme et les cotes.
- [Fonctions](features.md) : transformer une esquisse en bois, et que faire quand une
  étape échoue.
- [Le générateur de caissons](cabinet.md) : tout un caisson d’après ses dimensions, puis
  l’atelier.
