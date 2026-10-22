---
title: "Dépannage"
weight: 42
group: "Référence"
group_anchor: "reference"
group_weight: 4
description: "Que faire quand une fonction échoue, qu’un fichier ne s’ouvre pas, ou que woodCAM signale une erreur interne."
source: "docs/user/fr/troubleshooting.md"
---
Quand quelque chose ne se construit pas, woodCAM garde votre travail et dit pourquoi.
Cette page dit où regarder d’abord, et où chaque sorte de problème est traitée en détail.
Appuyez sur `F1` avec une fonction en échec sélectionnée pour ouvrir directement la section
de sa raison.

## Une fonction a échoué {#failed-feature}

Une fonction en échec est gardée dans l’arbre, marquée ⚠ avec sa raison, et le reste de la
pièce est construit sans elle. Rien n’est perdu : sélectionnez-la, changez ce que la
raison désigne et **Appliquer**, ou annulez avec `Ctrl Z` la modification qui l’a cassée.
La fiche de débit et les plans avertissent tant qu’une fonction est en échec, pour que
personne ne débite une planche à laquelle il manque une étape.

Où chaque sorte de raison est expliquée :

- un congé ou un chanfrein : [Un congé ou un chanfrein échoue](features.md#fillet-failed) ;
- une extrusion, un enlèvement ou une révolution : [Une extrusion ou un enlèvement échoue](features.md#extrude-failed) ;
- un profil ouvert ou qui se croise : [Un profil qui n’est pas fermé](sketching.md#profile-open) ;
- des cotes en conflit : [Des cotes qui ne peuvent pas toutes tenir](sketching.md#sketch-conflict) ;
- une rainure, une poche, un trou ou un perçage en ligne : [Usinages](operations.md#troubleshooting) ;
- les copies d’une répétition : [Quand une copie ne tient pas](patterns.md#copy-failed) ;
- un paramètre ou une expression : [Un champ ou un paramètre est refusé](parameters.md#expression-error) ;
- une face ou une fonction disparue : [Une fonction a perdu ce à quoi elle se réfère](features.md#reference-lost) ;
- un assemblage : [Assemblages](joinery.md#troubleshooting) ;
- une contrainte : [Des contraintes qui ne tiennent pas](assemblies.md#mate-failed).

## Un fichier ne s’ouvre pas ou ne s’enregistre pas {#file}

- *pas un fichier de pièce woodCAM*, ou *pas un fichier d’assemblage woodCAM* : le fichier
  est d’une autre sorte, ou d’un autre programme. Ouvrez une pièce depuis la fenêtre de
  pièce et un assemblage depuis la fenêtre d’assemblage.
- *fait par un woodCAM plus récent* : le fichier a été enregistré par une version
  ultérieure. Ouvrez-le avec celle-ci, ou mettez woodCAM à jour.
- *endommagé* : le fichier a été tronqué ou modifié à la main. Si woodCAM s’est fermé sans
  enregistrer, le démarrage suivant propose la copie qu’il a gardée (voir
  [Si woodCAM se ferme sans enregistrer](getting-started.md#autosave)).
- *permission refusée* ou *fichier ou dossier introuvable* : le dossier est en lecture
  seule, le disque est plein ou absent, ou le fichier a été déplacé. Enregistrez ailleurs
  avec **Enregistrer la pièce sous…**.

## Une erreur interne de woodCAM {#report}

Un message qui dit que woodCAM a rencontré une erreur interne signale une faute de woodCAM,
pas de votre pièce. Le document reste ouvert et votre dernière modification n’est pas
appliquée. Enregistrez votre travail sous un nouveau nom, puis signalez ce que vous veniez
de faire, avec le fichier si vous pouvez le partager. Indiquez votre version :
**Aide › À propos de woodCAM** l’affiche.
