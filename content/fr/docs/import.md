---
title: "Fichiers d’autres logiciels de CAO"
weight: 8
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Pièces et assemblages STEP ouverts, percés et enregistrés en fichiers woodCAM, fichiers SolidWorks amenés en STEP, et une pièce exportée en STEP, en STL ou en 3MF."
source: "docs/user/fr/import.md"
---
Une charnière du catalogue d’un fabricant, un meuble dessiné dans un autre logiciel, une
pièce envoyée par un client : woodCAM les ouvre en fichiers STEP (`.step`, `.stp`), le
format d’échange que tous les logiciels de CAO écrivent. Le solide exact arrive — un trou
est un cylindre, pas un polygone — si bien qu’on peut le percer, le rainurer, esquisser
dessus et le contraindre comme une pièce dessinée soi-même.

Un dessin à plat — un profil de fournisseur, un gabarit relevé dans un autre logiciel, le
contour d’une pièce tiré du fichier d’une découpe laser — arrive en fichier DXF, dans une
esquisse, où on l’extrude, le découpe ou l’évide comme ce qu’on y dessine
([Importer un dessin DXF](#dxf)) Un
fichier SVG — d’Inkscape, d’Illustrator ou du logiciel d’une découpe laser — arrive de la
même façon ([Importer un dessin SVG](#svg)).

## Ouvrir un fichier STEP {#open}

**Fichier › Ouvrir une pièce…** ouvre un fichier STEP aussi bien qu’un fichier woodCAM, et
**Fichier › Importer un fichier STEP…** ne montre que les fichiers STEP.
**Importer un fichier STEP…** se trouve aussi sur l’écran d’accueil et dans le menu
**Fichier** de la fenêtre d’assemblage.

Ce que devient le fichier dépend de ce qu’il contient :

- *Un solide* s’ouvre comme pièce, à la place de la pièce à l’écran. Sa première fonction
  est un **Solide importé**, le corps tel que le fichier l’avait. Tout ce qu’on ajoute
  ensuite se construit sur ce corps : trous, rainures, feuillures, poches, une esquisse sur
  l’une de ses faces.
- *Plusieurs solides* s’ouvrent comme assemblage, à la place de l’assemblage à l’écran :
  une pièce pour chaque solide que le fichier définit, et une occurrence à chaque endroit
  où il en place une. Deux côtés de même taille que le fichier dessine comme une pièce
  placée deux fois sont ici aussi une seule pièce, si bien qu’une modification atteint les
  deux. Pièces et occurrences gardent les noms que leur donne le fichier.

woodCAM demande avant de remplacer une pièce ou un assemblage qui a des modifications non
enregistrées, et seulement une fois le fichier lu, quand il sait lequel des deux il
remplace.

Un gros fichier prend quelques secondes. Un panneau dit où en est l’import ; **Annuler**
l’arrête, et rien ne change à l’écran.

La pièce ou l’assemblage importé n’est encore enregistré nulle part.
**Enregistrer la pièce** ou **Enregistrer l’assemblage** demande où, et écrit un fichier
woodCAM qui garde les solides importés en lui : le fichier STEP n’est plus nécessaire.

## Ajouter les pièces d’un fichier STEP à un assemblage {#add}

Dans la fenêtre d’assemblage, **Montage › Pièces d’un STEP…** ajoute toutes les pièces d’un
fichier STEP à l’assemblage à l’écran, chacune là où le fichier la met, en une seule étape
d’annulation. On s’en sert pour amener une coulisse ou une charnière dans un caisson, puis
la placer avec des contraintes.

## Nommer l’usinage d’une planche importée {#recognise}

Un fichier STEP contient la forme d’une pièce et rien de la façon dont elle a été faite :
pour woodCAM, un trou dans une planche importée est une face ronde, pas un perçage. La
fiche de débit le dit — elle liste le solide importé comme un usinage qu’elle ne sait pas
décrire — et la CNC n’a rien à usiner. **Forme › Nommer l’usinage** (aussi dans le menu du
clic droit sur une pièce importée) relit le solide comme les opérations qu’un menuisier
aurait faites, et montre ce qu’il a trouvé :

- *La planche.* Sa longueur, sa largeur et son épaisseur, et ce que votre catalogue de
  débit a dans cette épaisseur. Un solide qui n’est pas une planche — un pied tourné, une
  équerre en L, une charnière — est signalé comme tel, avec la raison, et rien n’est
  proposé.
- *Reconnu.* Chaque trou (son diamètre, sa profondeur ou débouchant, et la face d’où il est
  percé — un trou borgne qui finit par le cône d’une pointe de foret, comme la plupart des
  logiciels de CAO le dessinent, est un trou aussi, sa profondeur prise jusqu’à l’épaulement
  où la pointe commence et l’angle de la pointe indiqué à côté ; un lamage ou une
  fraisure à son entrée est nommé aussi, avec sa taille, et repris comme la tête du trou),
  rainure, rainure transversale, feuillure (largeur, profondeur, le guide d’où elle
  est réglée, traversante ou arrêtée) et poche rectangulaire, avec les faces du solide
  qu’il explique, et chaque découpe traversante : une forme découpée de part en part,
  ses parois d’équerre aux faces — rectangle, cercle de plus de 50 mm, angles arrondis,
  tout contour de droites et d’arcs. Acceptée, elle devient une fonction **Découpe
  traversante**, que la fiche de débit fait couper par une passe de détourage à la
  défonceuse ou à la scie sauteuse. Les angles intérieurs qu’une fraise ne peut pas suivre
  sont signalés dans la fenêtre et sur la fiche, jamais refusés : un angle vif se reprend
  au ciseau ou à la scie sauteuse, et une courbe serrée demande une fraise d’au plus deux
  fois son rayon.
- *Gardé comme géométrie importée.* Tout le reste — une face en biais (dont une découpe
  aux parois en dépouille), un alésage à trois étages, une encoche entaillée depuis le
  chant — listé par ses faces, avec la raison. Rien n’est perdu :
  cela reste dans le solide tel que le fichier l’a amené, et la fiche de débit le nomme
  toujours.

Décochez ce que vous préférez garder tel quel, choisissez le **Fil** (**Dans la longueur**,
le cas courant, ou **Dans la largeur**), et cliquez sur **Accepter la sélection**. Chaque
opération acceptée devient une fonction à part entière après le **Solide importé** — un
**Trou**, une **Rainure**, une **Rainure transversale**, une **Feuillure**, une **Poche** —
et figure donc sur la fiche de débit, la liste d’outils, le G-code et le DXF comme celles
que vous dessinez, et se modifie de même. **Garder tel qu’importé** ferme la fenêtre sans
rien changer.

Avant tout changement, woodCAM vérifie que les nouvelles fonctions refont exactement le
solide du fichier. Une opération que les fonctions de woodCAM ne savent pas reproduire —
une rainure qui court jusqu’au bout de sa face là où celle du fichier croise un autre
usinage, par exemple — reste de la géométrie importée, et la fenêtre dit laquelle et
pourquoi. Accepter est une seule étape : **Annuler** remet le solide importé tel qu’il
est arrivé.

Nommer l’usinage s’applique à une pièce importée à laquelle rien n’a encore été ajouté :
dès que la pièce a ses propres fonctions, leurs faces leur appartiennent, et la fenêtre le
dit. Seule une planche d’équerre avec les axes de la pièce est lue, car les sorties
atelier mesurent selon ces axes.

## Ce qui arrive, et ce qui n’arrive pas {#what}

- *Unités.* Le fichier dit dans quelle unité il est dessiné, et woodCAM convertit : une
  planche dessinée en pouces arrive à sa taille en millimètres. La barre d’état le dit
  quand un fichier n’était pas en millimètres, et quand une pièce est bien plus grande ou
  plus petite qu’un meuble, ce qui veut presque toujours dire que le fichier déclare la
  mauvaise unité.
- *Surfaces.* Seuls les solides fermés deviennent des pièces. Les surfaces qui ne se
  ferment pas en solide n’ont pas de volume à usiner ; elles sont laissées de côté, et la
  barre d’état dit combien.
- *Fichiers endommagés.* Un fichier dont une entité est endommagée est refusé avec le
  numéro de l’entité, pour que l’expéditeur puisse l’exporter de nouveau. woodCAM ne lit
  jamais un tel fichier à moitié.
- *Matériau.* Chaque pièce importée est dans le bois que les Préférences donnent aux
  nouvelles pièces ; changez-le dans le panneau Propriétés.
- *Sorties atelier.* Un solide importé est le brut : la liste de débit le mesure et la
  fiche de débit liste ce qu’on y usine, mais il n’a pas de contour pour un détourage CNC.
  Les trous et les rainures dessinés dans le fichier sont nommés une fois
  [l’usinage nommé](#recognise) ; jusque-là, la fiche de débit prévient que le solide
  porte un usinage qu’elle ne sait pas décrire.

Si le solide importé d’une pièce enregistrée manque ou est endommagé, la pièce s’ouvre
quand même : le **Solide importé** est marqué en échec et dit pourquoi, et tout le reste
demeure.

## Importer un dessin DXF dans une esquisse {#dxf}

**Fichier › Importer un fichier DXF…**, ou **Importer un DXF** dans l’onglet
**Esquisse**, amène un dessin DXF dans une esquisse : ses droites, arcs, cercles,
polylignes (leurs angles arrondis compris), ellipses, splines et points, les blocs éclatés
là où le dessin les place. Choisissez le fichier ; un formulaire demande quatre choses
avant que rien n’arrive :

- *Où il va.* Une esquisse ouverte, il va dedans. Sinon, dans une nouvelle esquisse sur le
  **Plan** choisi — ou sur la face choisie dans la vue, proposée en premier quand il y en
  a une, comme **Nouvelle esquisse** la propose.
- *L’unité.* Un fichier DXF dit dans quelle unité il a été dessiné, et woodCAM convertit :
  un dessin en pouces arrive à sa taille en millimètres. Un fichier qui ne le dit pas
  demande **Dessiné en**, les millimètres en premier ; choisissez l’unité dans laquelle
  il a été dessiné, car une supposition rendrait la pièce 25,4 fois trop grande ou trop
  petite.
- *Où il se pose.* **Sur l’origine de l’esquisse** y met l’origine du dessin, ou son coin
  inférieur gauche, ou son centre : un dessin fait loin de son origine, dans les
  coordonnées d’un bâtiment, arrive sur la pièce avec l’un des deux derniers.
  **Puis décaler en X** et **Puis décaler en Y** le déplacent de là, dans les unités du
  document ou par le nom d’un paramètre.
- *Ses calques.* Chaque calque qui porte quelque chose est listé avec le nombre de ses
  entités, réglé sur **Importer**. Choisissez **En construction** pour les axes et les
  repères, sur lesquels on s’accroche et qu’on cote mais qui ne font jamais partie d’un
  profil, ou **Ignorer** pour ce que vous ne voulez pas du tout.

Le formulaire dit aussi ce que le fichier contient qu’une esquisse ne peut pas tenir :
les textes, les cotes, les hachures et autres annotations sont laissés de côté et comptés
par leur nom DXF, comme tout ce qui est dessiné dans l’espace papier — le cadre d’une
feuille, son cartouche.

**Importer** ajoute le tout en une seule étape d’annulation et ouvre l’esquisse, pour voir
ce qui est arrivé.

### Les extrémités qui ne se rejoignent pas tout à fait {#dxf-gaps}

Les dessins se ferment rarement exactement : un fichier écrit avec six décimales, ou
relevé, laisse deux droites qui devaient partager un angle à quelques millièmes de
millimètre l’une de l’autre, et un profil qui n’est pas fermé ne s’extrude pas. L’import
répare donc le dessin à son arrivée :

- Les extrémités à moins de 0,01 mm l’une de l’autre sont raccordées. Une droite ou une
  spline déplace son extrémité ; un arc est refait par ses nouvelles extrémités et son
  milieu ; un arc d’ellipse garde son extrémité, et les autres viennent dessus.
- Une droite restée sans longueur, et une forme dessinée deux fois au même endroit, sont
  laissées de côté.
- Un arc qui fait presque tout le tour est pris pour le cercle qu’il devait être, et une
  spline qui revient à son départ pour une spline fermée.

Un jour de plus de 0,01 mm n’est jamais fermé à votre place — il est peut-être voulu. La
barre d’état dit combien il en reste et où est le plus large, et chaque extrémité ouverte
est cerclée de rouge dans l’esquisse. Fermez un jour avec **Prolonger**, ou en glissant une
extrémité sur l’autre ; son cercle disparaît dès qu’il est fermé.

Une entité mal décrite par le fichier — un rayon qui n’est pas un nombre, une spline dont
les nœuds ne tombent pas juste — est laissée de côté, nommée avec la raison, et le reste
du dessin arrive. Une spline donnée seulement par ses pôles est refaite par des points
pris dessus, et la barre d’état dit à quel point elle suit l’originale. Un DXF binaire ne
peut pas être lu : enregistrez-le en DXF ASCII depuis le logiciel qui l’a fait.

## Importer un dessin SVG dans une esquisse {#svg}

**Fichier › Importer un fichier SVG…**, ou **Importer un SVG** dans l’onglet
**Esquisse**, amène un dessin vectoriel dans une esquisse comme [Importer un DXF](#dxf) le
fait — le même formulaire, la même réparation — : un logo, un gabarit dessiné dans
Inkscape ou le fichier laser d’un client devient des droites, des arcs, des cercles, des
ellipses et des splines sur lesquels travaillent les outils d’esquisse.

Ce qui arrive : les tracés, avec leurs droites, leurs arcs et leurs courbes ; les lignes,
les rectangles (leurs coins arrondis en arcs), les cercles, les ellipses, les polylignes
et les polygones ; et les clones, dessinés là où ils sont placés. Chaque déplacement,
rotation, mise à l’échelle et inclinaison en chemin est appliqué, si bien que le dessin
arrive tel qu’il se voit — un cercle écrasé dans un groupe arrive en l’ellipse qu’il est
devenu. Un arc reste un arc et un cercle un cercle. Une courbe de Bézier devient une spline
passant par des points de la courbe, les courbes qui se suivent sans angle réunies en une
seule, et la barre d’état dit à combien près la spline suit la courbe, quelques millièmes
de millimètre ; une courbe dont les poignées sont sur sa droite est la droite qu’elle
trace. Le dessin est remis à l’endroit : un SVG compte vers le bas de la page et une
esquisse vers le haut, si bien que le haut de la page est le haut de l’esquisse.

Le formulaire demande ce que demande l’import DXF, à deux différences près :

- *L’unité.* Un dessin dont la page est donnée en millimètres, centimètres, pouces, points
  ou picas dit son unité et arrive à sa taille — tout document Inkscape le fait. Un dessin
  donné en pixels, ou sans taille, ne dit pas ce qu’est un pixel : **Dessiné en** propose
  d’abord les pixels à 96 au pouce, comme les comptent Inkscape et les navigateurs, puis
  les points à 72 au pouce, comme Illustrator écrit ses fichiers, puis les millimètres et
  les pouces. Vérifiez la taille que donne le formulaire avant d’importer.
- *Ses calques.* Chaque groupe de premier niveau est un calque : un calque Inkscape par son
  nom, un autre groupe par son libellé ou son identifiant. Un calque masqué dans Inkscape
  est listé avec *(hidden)* après son nom, pour que vous puissiez choisir **Ignorer** ; les
  formes dessinées hors de tout groupe sont listées ensemble, hors calque. Chacun peut être
  importé, gardé **En construction** ou ignoré.

Les textes et les images ne sont pas dessinés, et le formulaire les compte : convertissez
le texte en chemins dans votre logiciel de dessin (*Chemin › Objet en chemin* dans
Inkscape, *Vectoriser le texte* dans Illustrator) pour en amener les lettres, ou posez-le
avec l’outil Texte de l’esquisse. Les formes masquées dans un calque visible sont comptées
aussi, pas amenées. Les extrémités à moins de 0,01 mm sont jointes, ce qui est dessiné
deux fois ou n’a pas de longueur est laissé de côté, et les jours plus larges sont signalés
et entourés de rouge, exactement comme pour un DXF
([Les extrémités qui ne se rejoignent pas tout à fait](#dxf-gaps)). Un SVG compressé
(`.svgz`) n’est pas lu : enregistrez-le en SVG simple.

## Exporter une pièce en STEP, en STL ou en 3MF {#export}

Dans la fenêtre de pièce, **Fichier › Exporter en STEP…** écrit la pièce dans un fichier
STEP (AP214, en millimètres) pour un autre logiciel de CAO, sous le nom de la pièce.
**Fichier › Exporter en STL…** l’écrit en maillage fin pour le trancheur d’une imprimante
3D ; la barre d’état dit combien de triangles il contient. Chacun demande où
enregistrer, et un export qui échoue laisse intact un fichier précédent du même nom.

**Fichier › Exporter en 3MF…** écrit le même maillage fin dans un fichier 3MF, que
PrusaSlicer, Cura, Bambu Studio et OrcaSlicer ouvrent directement. Là où un STL n’est que
des triangles, un 3MF dit son unité — le millimètre, si bien que la pièce n’arrive jamais
25,4 fois trop petite ou trop grande —, nomme l’objet d’après la pièce et le colore comme
la vue le dessine : la couleur de son matériau, ou sa peinture. Chaque sommet n’est écrit
qu’une fois et partagé par les triangles qui l’entourent : le trancheur trouve la surface
déjà fermée, et le fichier est plus léger que le STL.

Dans la fenêtre d’assemblage, **Fichier › Exporter en 3MF…** écrit tout l’assemblage de
la même façon : chaque pièce une fois, en un objet qui porte son nom et sa couleur, et
chacun de ses exemplaires placé où l’assemblage le met — une maquette du caisson, ou un
gabarit imprimé à sa place sur le caisson, se pose sur le plateau tel qu’assemblé. Ses
maillages sont ceux que la vue dessine, assemblages taillés, au dixième de millimètre.
Une pièce sans solide — un fichier manquant, une pièce dont la première fonction a
échoué — est laissée de côté, et la barre d’état dit combien l’ont été.

Les trois écrivent le solide tel que la vue le montre : un filetage réglé sur
[Modéliser le filetage](operations.md#thread) y est taillé, les autres restent leur
alésage ou leur tourillon lisse. Une pièce sans solide — vide, ou dont la première
fonction a échoué — n’a rien à exporter, et la barre d’état le dit.

## Amener des fichiers SolidWorks et d’autres logiciels de CAO {#solidworks}

woodCAM ne peut pas ouvrir directement les fichiers SolidWorks (`.sldprt`, `.sldasm`,
`.slddrw`). SolidWorks les garde dans son propre format fermé, qu’aucun autre logiciel ne
lit. Amenez-les plutôt en STEP : rien ne se perd, car le STEP porte le solide exact.

Si l’on ouvre ou dépose quand même un fichier SolidWorks, woodCAM le reconnaît — à son nom,
ou à ses premiers octets quand il a été renommé — et dit comment l’exporter. Son bouton
**Ouvrir un fichier STEP…** ouvre la boîte de dialogue sur le même dossier, en montrant les
fichiers STEP, pour quand l’export est fait.

Pour exporter depuis SolidWorks :

1. Ouvrez la pièce ou l’assemblage dans SolidWorks.
2. Choisissez *Fichier › Enregistrer sous*, et prenez le type *STEP AP214 (\*.step)* ou
   *STEP AP242*.
3. Pour un assemblage, enregistrez l’assemblage entier en un seul fichier STEP, pas chaque
   pièce à part : les pièces, leurs noms et la place de chacune suivent, et woodCAM
   l’ouvre comme assemblage.
4. Ouvrez le fichier STEP dans woodCAM ([Ouvrir un fichier STEP](#open)).

Une mise en plan SolidWorks (`.slddrw`) contient des vues d’une pièce, pas la pièce :
ouvrez la pièce ou l’assemblage qu’elle dessine, et exportez-le.

Sans SolidWorks, demandez un export STEP à qui vous a envoyé le fichier ; les fabricants de
quincaillerie publient d’ordinaire le STEP à côté de leurs téléchargements SolidWorks. Le
visionneur gratuit eDrawings affiche les fichiers SolidWorks mais ne sait pas les
enregistrer en STEP.

Les autres logiciels de CAO écrivent le STEP de la même façon :

- *Fusion* : *Fichier › Exporter…*, type *STEP*.
- *Onshape* : clic droit sur l’onglet du Part Studio ou de l’assemblage, *Exporter…*,
  format *STEP*.
- *FreeCAD* : sélectionnez les corps, *Fichier › Exporter…*, type *STEP*.
- *Inventor* : *Fichier › Exporter › Format CAO*, type *STEP*.

Un fichier enregistré dans le format propre d’un autre logiciel — Inventor et Solid Edge
écrivent des fichiers comme les anciens de SolidWorks — reçoit la même réponse :
exportez-le en STEP depuis ce logiciel.
