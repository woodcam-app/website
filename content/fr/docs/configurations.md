---
title: "Configurations"
weight: 10
group: "Modéliser"
group_anchor: "modelling"
group_weight: 2
description: "Une pièce ou un assemblage en plusieurs tailles, depuis une table."
source: "docs/user/fr/configurations.md"
---
Une bibliothèque se fait en 600, 900 et 1200 de large. Plutôt que trois fichiers qui
divergent, dessinez-la une fois avec ses cotes en [paramètres](parameters.md), et
donnez-lui une table : une ligne par taille, qui fixe les paramètres et supprime les
fonctions que cette taille n’a pas. La pièce *est* une ligne à la fois, et passer d’une
ligne à l’autre ne reconstruit que ce que les nouvelles valeurs touchent.

## Les configurations d’une pièce {#part}

1. Donnez à la pièce les [paramètres](parameters.md) dont dépendent ses tailles —
   `largeur`, `tablettes` — et utilisez-les dans ses champs.
2. **Forme › Configurations** ouvre la table.
3. **Ajouter une colonne…** ajoute un paramètre que la table fixe, ou une fonction qu’elle
   peut supprimer : une tablette que seule la version haute a.
4. **Ajouter une configuration** ajoute une ligne, réglée comme la pièce l’est. La
   première créée est celle où est la pièce.
5. Tapez les valeurs de chaque ligne dans ses cases, comme dans un champ de longueur :
   `900 mm`, `largeur - 36 mm`. Cochez la case d’une fonction pour la supprimer dans cette
   ligne.

**La pièce est** fait passer la pièce à une autre ligne. Renommez une ligne en tapant sur
son nom ; **Supprimer** la retire au second clic. Tant qu’une ligne est active, un
paramètre changé dans **Forme › Paramètres** ou une fonction supprimée dans l’arbre change
aussi cette ligne : revenir à une autre ligne puis à celle-ci ne défait jamais votre
travail sans le dire.

## Les configurations d’un assemblage {#assembly}

Chaque pièce placée dans un assemblage peut être dans n’importe laquelle des
configurations de sa pièce : clic droit sur l’occurrence, puis choisissez-en une, ou
**Comme dans son fichier de pièce**. Deux occurrences dans la même configuration sont une
seule pièce sur la fiche de débit ; une dans une autre configuration a sa propre ligne.

**Montage › Configurations** donne à l’assemblage sa propre table : ses colonnes sont
les paramètres de l’assemblage et les occurrences dont elle choisit la configuration, ses
lignes les tailles de l’ouvrage entier. **L’assemblage est** fait passer l’ouvrage d’une
taille à l’autre ; seules les pièces dont la configuration change sont reconstruites.
Une pièce intégrée à l’assemblage plutôt que gardée dans un fichier n’y a qu’une
configuration : enregistrez-la comme fichier de pièce pour utiliser les autres. Une
occurrence qu’un changement n’a pas pu faire passer est nommée dans la barre d’état, et
les autres changent.

## Sorties d’atelier {#shop}

La fiche de débit, les plans et les étiquettes nomment la configuration :
« Bibliothèque – 900 de large ».

## Un tableur {#csv}

**Enregistrer en CSV…** écrit la table pour un tableur ; **Charger un CSV…** en relit
une et remplace toute la table, ou la refuse en disant quelle ligne ne se lit pas. La
première colonne est le nom de la configuration, puis une colonne par paramètre, puis une
par fonction supprimée — intitulée `Supprimer` et le nom de la fonction, une case `x` pour
la supprimer — ou, pour un assemblage, une par occurrence, la case nommant la
configuration de sa pièce. Virgules et points-virgules se lisent tous deux.
