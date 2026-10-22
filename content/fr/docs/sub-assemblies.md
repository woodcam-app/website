---
title: "Les sous-ensembles"
weight: 18
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Un tiroir de son propre fichier placé tout entier dans une commode, déplacé et contraint d’un bloc, et fabriqué deux fois dans les documents d’atelier."
source: "docs/user/fr/sub-assemblies.md"
---
Une commode, c’est un caisson et des tiroirs, et un tiroir est un assemblage à lui seul :
une façade, deux côtés, un dos et un fond, contraints et tourillonnés ensemble. Dessinez le
tiroir une fois, dans son propre fichier `.wcasm`, et placez-le dans la commode autant de
fois qu’elle a de tiroirs. Chaque tiroir placé est un *sous-ensemble*.

## Ce qu’est un sous-ensemble {#what}

Un sous-ensemble est un autre fichier d’assemblage placé tout entier. La commode garde un
lien vers le fichier du tiroir, comme elle le fait pour le fichier `.wcam` d’une pièce :
elle n’en garde pas de copie.

- Modifiez le fichier du tiroir et chaque commode qui l’utilise suit : à sa prochaine
  ouverture, ou quand vous y revenez par **Retour**, elle montre le tiroir tel
  qu’enregistré.
- Les contraintes, assemblages et ferrures propres au tiroir restent dans son fichier. La
  commode ne les montre pas et ne les résout pas à nouveau : dans la commode, le tiroir est
  un bloc rigide.
- Un sous-ensemble peut contenir ses propres sous-ensembles, à toute profondeur.

## Placer un assemblage {#add}

Dans la fenêtre d’assemblage, **Montage › Ajouter ensemble…**, à côté d’**Ajouter pièce…**,
place tout un assemblage d’un fichier `.wcasm`. Comme une pièce, il suit alors le pointeur, toutes ses pièces
ensemble, posé sur la face survolée ; `R` le tourne, un clic le pose, `Échap` le laisse à
côté de ce qui est déjà placé. Déplacez-le ou contraignez-le ensuite. Placez-le une seconde fois pour un second tiroir :
les deux suivent le même fichier.

Enregistrez le fichier du tiroir avant de le placer. La commode lit le fichier tel qu’il
est sur le disque, pas tel qu’une autre fenêtre le tient.

## Dans la liste {#list}

Le tiroir est une seule ligne dans **Occurrences** : son nom, et en dessous son fichier et
le nombre de pièces qu’il contient. Le ▸ devant le nom le déplie sur les pièces qu’il
contient, en retrait sous lui ; ▾ les replie.

- Un clic sur la ligne, ou sur n’importe quelle pièce du tiroir dans la vue, choisit le
  tiroir. La vue entoure toutes ses pièces.
- Un clic sur une pièce listée sous le tiroir choisit aussi le tiroir. Survolez-la : la
  bulle dit qu’elle se déplace, se fixe et se supprime avec lui.
- La marque 📌 fixe ou libère le tiroir entier, et le rendre transparent rend
  transparentes toutes ses pièces.

## Le déplacer d’un bloc {#move}

Tout ce que vous faites au tiroir, ou à une pièce qu’il contient, est fait au tiroir
entier :

- **Déplacer** (`W`) fait glisser ou tourner tout le tiroir.
- **Supprimer** retire tout le tiroir, avec les contraintes et ferrures de la commode qui
  touchent l’une de ses pièces. Le fichier du tiroir sur le disque n’est jamais supprimé.
- Fixer et rendre transparent agissent sur tout le tiroir à la fois.

Chacune est une modification : une annulation la défait.

## Le contraindre en place {#mate}

Contraignez le tiroir comme une pièce : choisissez une face d’une pièce qu’il contient. Une
contrainte de coïncidence de la façade du tiroir sur le chant avant du caisson, ou d’un
côté du tiroir sur sa coulisse, déplace tout le tiroir ; les pièces qu’il contient gardent
leur place en lui.

- Un tiroir libre compte six degrés de liberté, comme une pièce, et non six pour chacune
  de ses pièces.
- Les contraintes de la commode sont à la commode : elles sont enregistrées dans son
  fichier, et le fichier du tiroir ne les connaît pas.
- Si le fichier du tiroir change au point que la face nommée par une contrainte de la
  commode disparaît (la pièce a été supprimée du tiroir, par exemple), cette contrainte est
  marquée comme désignant une pièce qui n’est plus là. Choisissez à nouveau les faces ou
  supprimez la contrainte (voir
  [Des contraintes qui ne tiennent pas](assemblies.md#mate-failed)).

## L’ouvrir et revenir {#open}

Pour modifier le tiroir lui-même, choisissez-le puis **Ouvrir l’ensemble**, sur l’onglet
**Montage**, dans le groupe **Ensemble**, ou **Ouvrir le sous-assemblage** d’un clic droit
sur le tiroir, dans la vue ou dans la liste.

1. Si la commode a des modifications non enregistrées, elle est d’abord enregistrée. Une
   commode jamais enregistrée demande où l’enregistrer ; **Annuler** laisse tout en
   l’état.
2. Le fichier du tiroir s’ouvre dans la même fenêtre, à modifier comme tout assemblage :
   ses pièces, ses contraintes, ses assemblages et ses ferrures.
3. Enregistrez le tiroir, puis choisissez **Retour**, sur le même onglet, ou le bouton
   en haut de la liste qui dit *← Retour à* suivi du nom de la commode. La commode revient
   en montrant chaque tiroir tel qu’il vient d’être enregistré.

Si le tiroir a des modifications non enregistrées, **Retour** demande d’abord, comme le
ferait sa fermeture. Un tiroir ouvert depuis la commode peut lui-même ouvrir l’un de ses
sous-ensembles : chaque **Retour** remonte d’un niveau.

## Un fichier introuvable {#missing}

Quand le fichier d’un tiroir a été déplacé, renommé ou supprimé, la commode s’ouvre quand
même. La ligne du tiroir est signalée, avec le nom du fichier introuvable, et ne dessine
rien ; le reste de la commode est dessiné, contraint et débité comme avant.
**Ouvrir le sous-assemblage** y est grisé.

Remettez le fichier où il était, et le tiroir revient à la prochaine ouverture de la
commode. Ou supprimez la ligne signalée et placez à nouveau le tiroir depuis son nouvel
emplacement.

## Un fichier ne peut pas se contenir {#loop}

**Ajouter ensemble…** refuse le fichier de la commode elle-même, et tout fichier qui
ramènerait la commode à l’intérieur d’elle-même : un tiroir dont le fichier place la
commode, ou place un autre fichier qui place la commode. Le message nomme chaque fichier
de la boucle, par exemple *commode.wcasm → tiroir.wcasm → commode.wcasm*.

Un assemblage qui se contient lui-même n’a pas de fin : la commode contiendrait un tiroir
contenant une commode, sans fin. Un fichier qui finit malgré tout par se contenir — un
fichier de tiroir modifié plus tard pour placer la commode — signale sa ligne à
l’ouverture de la commode, et le reste s’ouvre.

## Dans les documents d’atelier {#shop}

Les documents d’atelier traitent un sous-ensemble comme l’atelier : un tiroir fabriqué
plusieurs fois.

- **Fiche de débit**, **Plan de débit**, la liste d’achat et les étiquettes comptent chaque
  pièce de chaque tiroir : deux tiroirs d’un même fichier, c’est chaque pièce de tiroir
  débitée deux fois, à côté des pièces du caisson.
- **Plan d’ensemble** met un seul repère sur le premier tiroir, et sa nomenclature liste
  les pièces du caisson, puis une ligne *Tiroir (sous-ensemble)* en quantité 2, ses propres
  pièces en retrait dessous, chacune comptée pour un tiroir. Le chant total compte
  toujours chaque copie.
- **Notice de montage** monte d’abord le tiroir, dans un chapitre à lui fait ×2, puis
  amène chaque tiroir dans le caisson par une étape qui le nomme.

Voir [Documents d’atelier](shop.md#assembly-drawing) et
[La notice de montage](assembly-guide.md).

## Pages liées {#related}

- [Assembler les pièces](assemblies.md) : placer des pièces, les contraintes, déplacer
  une pièce.
- [Documents d’atelier](shop.md) : les fiches de débit, le plan de débit et la
  nomenclature.
- [La notice de montage](assembly-guide.md) : les étapes en notice illustrée.
