---
title: "Photos de planches"
weight: 33
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Une vraie planche photographiée et étalonnée par ses coins, ses défauts marqués sur l’image, et des pièces placées sur son veinage pour que le plan de débit les y débite et que la vue 3D les montre."
source: "docs/user/fr/board-photos.md"
---
Une porte ne vaut que la planche dont elle sort. Avec une photo de la vraie planche, vous
choisissez où chaque pièce y sera prise — la cathédrale au milieu du panneau, la veine
d’aubier dans la chute, trois façades de tiroirs l’une après l’autre pour que le dessin
coure le long de la rangée — et le plan de débit la débite là. La vue 3D montre ensuite
chaque pièce avec le morceau de photo qu’elle a reçu : votre client voit le vrai bois avant
que vous ne le coupiez.

Les photos appartiennent aux [planches brutes en stock](shop.md#rough-lumber) : les
planches de votre atelier, mesurées, avec leurs défauts. Un plateau massif, ou un panneau
au beau placage, s’entre comme une planche en stock de ses dimensions. Rien n’est
automatique : vous cliquez les coins, vous marquez les défauts, vous placez les pièces.

## Prendre la photo {#take}

Posez la planche à plat et photographiez-la entière, de dessus, sous une lumière égale,
toute la planche dans le cadre. Un léger angle ne gêne pas : woodCAM le redresse. Évitez
un grand-angle de très près, dont les bords courbés ne se redressent pas.

## L’étalonner {#calibrate}

Dans le plan de débit, **Bois brut** coché, cliquez **Photo…** à côté de la planche sous
**Planches brutes en stock**. Dans **Nouvelle photo**, cliquez **Choisir une photo…** et
ouvrez l’image. Cliquez ensuite les quatre coins de la planche, dans cet ordre — la ligne
sous l’image dit lequel vient :

1. le bout d’où la planche est mesurée, sur sa rive proche ;
2. l’autre bout, sur la même rive ;
3. l’autre bout, sur la rive opposée ;
4. le premier bout, sur la rive opposée.

Les défauts de la planche sont mesurés depuis le coin 1 : les marques déjà faites restent
à leur place. **Effacer les coins** recommence.

Vérifiez **Longueur** et **Largeur** : elles partent des mesures de la planche, et la photo
est mise à leur échelle. Cliquez **Redresser** : la planche revient à plat et à l’échelle,
au plus deux pixels par millimètre et 4096 pixels de long. Si ses rives sont droites,
cliquez **Enregistrer la photo**. Une dimension changée est enregistrée sur la planche
aussi, comme si vous l’aviez mesurée à nouveau.

La photo est gardée à côté du fichier de stock de l’atelier, dans un dossier
`board-photos` — jamais dans une pièce ni un assemblage, qui restent légers. Sortir la
planche du stock efface sa photo. **Retirer la photo** l’enlève et garde la planche, ses
défauts et les pièces placées dessus.

## Marquer les défauts {#defects}

Dans **Défauts**, choisissez le **Type** — nœud, gerce, fente, flache ou autre — et tracez
un rectangle sur le défaut, sur la photo. Il est enregistré avec la planche, comme s’il
avait été tapé dans sa fiche, et le plan de débit le purge. Cliquez un défaut pour le
choisir, puis **Retirer le défaut choisi**. Les marges grisées sont les purges de bout et
de rive que la scie enlève avant tout. **Zoom** rend une longue planche assez haute pour
travailler ; la photo défile de côté.

## Placer les pièces {#place}

Ouvrez le plan de débit de l’assemblage (**Atelier › Plan de débit** dans la fenêtre
d’assemblage), cliquez **Photo…** sur la planche et choisissez **Placer des pièces**. La
liste à côté de la photo donne chaque pièce de l’essence de la planche qu’elle est assez
épaisse pour corroyer, et où elle est.

- **Placer** met la pièce au milieu de la planche. Glissez son contour sur le veinage
  voulu. Le contour plein est la pièce finie ; le pointillé est l’ébauche sciée autour,
  plus longue de la surcote de bout et plus large de celle du dressage. Tous deux passent
  au *rouge* là où le plan de débit refuserait la place : hors de la planche ou sur sa
  purge, sur un défaut, ou à moins d’un trait de scie d’une autre pièce. La ligne sous la
  photo dit laquelle.
- Le fil court toujours le long de la planche. **Retourner bout pour bout** échange les
  bouts de la pièce — la flèche devant son nom part de son début — pour un veinage qui
  penche d’un côté. Une pièce ne tourne jamais en travers ni en biais : la scie ne la
  libérerait pas par des coupes droites.
- **Retirer** rend la pièce au placement automatique.
- Une pièce d’un [groupe de fil](grain-matching.md) montre sa place dans le groupe.
  **Placer le groupe** pose toutes les pièces du groupe, depuis celle choisie, bout à bout
  le long de la planche, dans l’ordre du groupe, un trait de scie entre leurs ébauches :
  le veinage passe de l’une à l’autre — une rangée de tiroirs prise dans un seul madrier.

Chaque changement est enregistré avec l’assemblage, une étape que `Ctrl Z` annule.

## Ce que l’atelier reçoit {#shop}

**Bois brut** coché, l’ébauche de chaque pièce placée est débitée exactement là où vous
l’avez mise, et la planche est réservée aux pièces placées dessus : rien d’autre n’y est
calé. Le plan de sciage les libère par des coupes droites ; le reste de la planche, hors
défauts, est proposé en chutes comme d’habitude. La **liste de corroyage** signale les
pièces dont la place a été choisie sur la photo, et chaque [étiquette](labels.md) donne la
planche dont la pièce sort : la pièce au veinage choisi est celle qui va sur la porte.

Une place que le plan de débit ne peut pas débiter — planche utilisée ou sortie du stock,
autre essence, place sur un défaut ou trop près d’une autre pièce, ou pièces qu’aucune
coupe droite ne sépare — n’est pas suivie : la pièce est placée comme les autres, et une
ligne sous le plan dit laquelle et pourquoi. **Bois brut** décoché, les planches en stock
ne sont pas dans le rack, et le plan dit que les places attendent qu’il soit coché.

## En 3D {#3d}

Dans la fenêtre d’assemblage, chaque pièce placée montre son morceau de photo sur ses deux
grandes faces, tourné comme vous l’avez placé. Ses chants et son bois de bout gardent le
bois de woodCAM, qu’une photo d’une face ne peut pas montrer. Une pièce peinte reste
peinte.

## Pages liées {#related}

- [Sorties atelier : bois brut](shop.md#rough-lumber)
- [Raccorder le fil](grain-matching.md)
- [Étiquettes de pièces](labels.md)
