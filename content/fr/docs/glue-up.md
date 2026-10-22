---
title: "Collages"
weight: 36
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Un plateau collé en lattes — combien, leur ordre et leurs cernes, les serre-joints et les cales — et les collages d’un assemblage découpés selon le temps ouvert de la colle."
source: "docs/user/fr/glue-up.md"
---
Un plateau de table de 800 mm de large ne sort pas d’une seule planche. On le colle en
lattes : refendues un peu larges, leurs chants dressés, posées côte à côte cernes
alternés, encollées, serrées en travers par des serre-joints dessus et dessous, tenues à
fleur par des cales, puis refendues et tronçonnées à la cote une fois sèches. Et un
piétement de table ou un caisson ne se colle pas non plus d’un seul coup : la colle
vinylique reste travaillable une dizaine de minutes, et quatre tenons-mortaises prennent
plus longtemps à encoller et serrer. **Atelier › Collage** prévoit les deux.

## Coller un panneau en lattes {#panel}

Cliquez sur **Collage** dans l’onglet **Atelier**, à côté de **Étiquettes**, ou trouvez-le
avec `Ctrl K`. La fenêtre liste chaque pièce faite de lattes, et chaque pièce en bois massif
assez large pour devoir sans doute l’être — plus large que la plus large planche de son
bois dans le stock du [plan de débit](shop.md#stock-layout), ou que 250 mm quand le stock
n’en a pas — marquée *suggéré*. Cliquez sur **Coller en lattes** pour en faire un panneau
collé. C’est une étape que `Ctrl Z` annule, et elle s’enregistre avec la pièce : la forme de
la pièce ne change pas, seulement la façon dont l’atelier la fabrique.

Pour chaque panneau collé, la fenêtre dit et dessine :

- *Les lattes.* Combien, et à quelle largeur les refendre : le panneau se colle 12 mm
  plus large que fini et 50 mm plus long, partagé en lattes pas plus larges que **Latte la
  plus large** (150 mm au départ, car une latte large sur dosse tuile davantage) ni que la
  plus large planche du stock. Chaque latte se refend 3,2 mm plus large qu’elle ne se colle,
  puis se dresse ; les largeurs sont arrondies au demi-millimètre supérieur, celui auquel on
  règle un guide.
- *L’ordre en travers du panneau*, latte par latte — A, B, C… — avec le sens de ses
  cernes : *cœur dessous* (les cernes font un ∩ sur son bout) ou *cœur dessus* (∪). Ils
  alternent, pour que le tuilage de chaque latte contrarie celui de sa voisine. Décochez
  **Alterner les cernes** pour les poser toutes dans le même sens, comme certains le
  préfèrent pour l’aspect.
- *Votre suite.* Déplacez une latte avec ↑ et ↓ pour mettre la teinte et le dessin où vous
  les voulez, donnez-lui une note (« foncée », « aubier en rive », « la ronceuse ») et
  **Retourner**-la à l’inverse de l’alternance. **Enregistrer** garde l’ordre, les notes et
  les réglages.
- *Les serre-joints*, au plus tous les 250 mm et ceux des bouts à 50 mm,
  *alternativement dessous et dessus* — serrés d’un seul côté, ils cintrent le panneau — et
  leur ouverture minimale.
- *Les cales de serrage* : une paire, dessus et dessous, à chaque bout et entre elles au
  plus tous les 600 mm, chacune 100 mm plus longue que le panneau n’est large, cirée ou
  scotchée, serrée à chaque bout.
- *Le temps.* Chaque joint de chant prend environ une minute, et la pose des serre-joints
  trois. Quand c’est plus que le temps ouvert de la colle, le panneau se colle en groupes
  qui tiennent — par exemple les lattes A à E, puis F à J — et les groupes se réunissent une
  fois desserrés.

**Lattes** fixe le nombre vous-même — plus pour un panneau plus stable, moins pour un beau
dessin large — et la fenêtre prévient quand une latte devient plus large que vos planches.
**Colle** est la colle propre au panneau. **D’une pièce** refait de la pièce une seule
planche.

Dans la fenêtre d’assemblage, une pièce rangée dans l’assemblage — toute table, caisson ou
lit généré — se change sur place. Une pièce qui est un fichier `.wcam` à part s’ouvre avec
**Ouvrir la pièce** et se colle là.

### Sur le plan de débit et la fiche de débit {#outputs}

Le [plan de débit](shop.md#stock-layout) place un panneau collé *en lattes* : une ligne,
« Plateau, latte », autant que le panneau en prend fois les exemplaires, à leur largeur de
refente et leur longueur de collage. Avec le [bois brut](shop.md#rough-lumber) coché, les
lattes se prévoient sur vos planches brutes et le brut listé, et se placent en bruts de
corroyage ; le dressage vient alors des surépaisseurs de corroyage, pas deux fois. La
[fiche de débit](shop.md#cut-sheet) dit « coller d’abord le brut en 6 lattes », et la
première page de la [notice de montage](assembly-guide.md) rappelle de coller le panneau
avant le montage.

## Collages d’un assemblage {#sessions}

Dans la fenêtre d’assemblage, la fenêtre de collage a aussi la **Colle** de l’assemblage et
les **Minutes par joint simple** qu’il vous faut (2 au départ). **Appliquer** les enregistre
avec l’assemblage, en une étape.

| Colle | Temps ouvert | Sous serrage | Avant de charger |
|---|---|---|---|
| Vinylique (jaune) | 10 min | 30 min | 24 h |
| Polyuréthane | 20 min | 2 h | 24 h |
| Époxy (lente) | 30 min | 8 h | 24 h |
| Colle d’os liquide | 25 min | 12 h | 24 h |

Chaque étape collée de la notice est chronométrée par ses joints : un bout à bout, une
rainure transversale ou une feuillure, un demi-joint simple ; tourillons, lamelles et
Dominos, trois quarts, et un peu plus pour chacun ; un tenon-mortaise, un ; queues d’aronde
et queues droites, un et demi — puis trois minutes pour serrer. Les étapes se regroupent en
*collages*, dans l’ordre de la notice, tant qu’elles tiennent dans le temps ouvert de la
colle. Un sous-ensemble monté à part — le cadre de bout d’une table — ne se colle jamais
dans la même séance que le reste, puisqu’il doit être desserré avant d’être mis en place ;
deux cadres identiques se collent l’un après l’autre quand les deux ne tiennent pas
ensemble.

La fenêtre liste chaque collage avec ses étapes et ses minutes. Celui qui ne tient pas même
seul est signalé : prendre une colle à temps ouvert plus long, ou coller en plusieurs fois.
La [notice](assembly-guide.md) le dit aussi sur les étapes — « Collage 2 sur 3 : environ
7 min… Le commencer une fois le collage 1 desserré. » — et sa note de serrage donne le temps
de la colle choisie (« Serrer 8 heures » à l’époxy).

**Enregistrer en PDF** imprime toute la fiche : les lignes des panneaux, les collages, puis
une page par panneau avec son dessin vu de dessus et en bout.

Les raisons de chaque chiffre sont dans les notes de conception du planificateur de
collage.

## Pages liées {#related}

- [Sorties atelier](shop.md#stock-layout) : le plan de débit où se placent les lattes.
- [Bois brut](shop.md#rough-lumber) : prévoir les lattes sur les planches que vous avez.
- [La notice de montage](assembly-guide.md) : les étapes dont les collages sont faits.
- [Raccorder le fil](grain-matching.md) : des pièces débitées à la suite dans une planche.
