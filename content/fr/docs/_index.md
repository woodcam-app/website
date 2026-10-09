---
title: "Guide de l’utilisateur de woodCAM"
weight: 0
source: "docs/user/fr/index.md"
---
woodCAM dessine des meubles en bois comme l’atelier les fabrique : les panneaux sont
débités, rainurés, feuillurés et percés par des usinages nommés, et chacun arrive tel
qu’il est dans la liste de débit, sur les plans et jusqu’à la machine.

## Pour commencer {#start}

- [Prise en main](getting-started.md) : la fenêtre, les unités, les préférences,
  l’enregistrement et la récupération du travail après un plantage.
- [Votre première pièce](first-part.md) : un côté de caisson, de l’esquisse à la rainure
  du fond.

## Modéliser {#modelling}

- [Esquisser](sketching.md) : les outils de tracé, le magnétisme, les cotes et les
  modifications.
- [Fonctions](features.md) : extrusion, enlèvement, révolution, congé et chanfrein, et
  que faire quand une étape échoue.
- [Usinages](operations.md) : rainure, feuillure, rainure transversale, poche, rainure
  circulaire, perçage et perçage en ligne, et ce que chacun donne sur la fiche de débit.
- [Répétitions et symétrie](patterns.md) : un trou ou un usinage répété en ligne,
  autour d’un centre ou de l’autre côté.
- [Pièces débitées](stock.md) : un 2x4, un tasseau ou un panneau de contreplaqué à sa
  vraie taille, et le catalogue de débits.
- [Fichiers d’autres logiciels de CAO](import.md) : pièces et assemblages STEP ouverts,
  percés et enregistrés en fichiers woodCAM, fichiers SolidWorks amenés en STEP, et une
  pièce exportée en STEP ou en STL.
- [Paramètres et expressions](parameters.md) : des dimensions qui suivent une valeur
  nommée.
- [Configurations](configurations.md) : une pièce ou un assemblage en plusieurs tailles, depuis une table.
- [Placage de chant](edge-banding.md) : les chants plaqués et la cote de débit.
- [Assemblages](joinery.md) : tourillons, tenon et mortaise, vis en poche, lamelles,
  Dominos, queues d’aronde, et quincaillerie de caisson.
- [Gabarits](templates.md) : un gabarit de défonçage ou de perçage fait d’une esquisse,
  pour une bague de copiage ou une fraise à roulement, et imprimé en vraie grandeur.

## Assemblages de pièces et atelier {#shop}

- [Assembler les pièces](assemblies.md) : placer les pièces, les contraintes, les
  déplacements, la vue éclatée et le contrôle des interférences.
- [Contrôles de menuiserie](checks.md) : le bois massif collé ou vissé à contre-fil, un
  panneau à court de place dans ses rainures, ou une tablette qui fléchira sous sa charge,
  signalés avant le collage.
- [Les sous-ensembles](sub-assemblies.md) : un tiroir de son propre fichier placé tout
  entier dans une commode, déplacé et contraint d’un bloc, et fabriqué deux fois dans les
  documents d’atelier.
- [Le générateur de caissons](cabinet.md) : tout un caisson d’après ses dimensions, avec
  une bibliothèque menée de bout en bout.
- [Documents d’atelier](shop.md) : fiches de débit, plan de débit, plans, DXF et
  nomenclature.
- [CNC : outils et G-code](cnc.md) : la bibliothèque d’outils, les étapes, les trois
  post-processeurs, l’aperçu des parcours, et ce qu’il faut vérifier avant d’usiner.
- [Le guide de perçage](drilling-guide.md) : chaque trou et usinage parcouru un réglage à
  la fois, pour la perceuse et la défonceuse, et le PDF pour l’établi.
- [Simuler un programme](simulation.md) : les programmes passés sur le brut avant
  d’usiner — lecture et défilement, la durée de chaque étape, chaque entaille ou bois laissé.
- [Imbrication pour la CN](nesting.md) : les pièces en panneau de tout un assemblage
  imbriquées sur des panneaux, un programme par panneau, les trous d’abord et les contours
  en dernier.
- [Chiffrage et devis](costing.md) : le travail chiffré ligne par ligne — débit, chants,
  quincaillerie, temps CN, main-d’œuvre — avec la marge, la TVA et le total, et un devis
  en PDF.
- [Ordre de coupe](saw-sequence.md) : le plan de débit coupe par coupe — scie sur rail,
  puis scie sur table, refentes avant tronçonnages — avec les réglages du guide.
- [Étiquettes de pièces](labels.md) : une étiquette pour chaque pièce, avec ses dimensions,
  ses chants, son panneau et un QR code, sur rouleau thermique ou planches Avery.
- [Raccorder le fil](grain-matching.md) : une rangée de tiroirs ou une paire de portes
  débitée côte à côte dans un même panneau ou une même planche, dans l’ordre, encadrée et
  numérotée 1/n sur le plan et les étiquettes.
- [Usiner les deux faces](two-sided.md) : une planche ou un panneau retourné bout pour bout
  sur deux goupilles entre ses étapes.
- [La notice de montage](assembly-guide.md) : les étapes illustrées pour l’établi, et le
  livret à imprimer.
- [Présenter son travail](presentation.md) : la couleur du fond, la mise en situation
  dans une pièce et un rendu photoréaliste à enregistrer en PNG.

## Référence {#reference}

- [Exemples](examples.md) : les pièces d’exemple et le caisson dont sont tirées les images.
- [Dépannage](troubleshooting.md) : que faire quand une fonction échoue, qu’un fichier ne
  s’ouvre pas, ou que woodCAM signale une erreur interne.

## Utiliser ce guide {#using}

Ouvrez le guide à tout moment avec `F1` ou **Aide › Guide de l’utilisateur**. Il est
intégré à l’application et fonctionne sans réseau.

- **Sommaire**, à gauche, liste chaque page et ses sections.
- **Rechercher** trouve un mot dans toutes les pages, avec ou sans accents : `etagere`
  trouve *étagère*.
- **Précédent** et **Suivant** reprennent les pages déjà lues, comme dans un navigateur.
  `Alt ←` et `Alt →` font de même.

![Le guide à côté du modèle : le sommaire à gauche, la page à droite](docs/img/fr/index-guide.png)

Le guide suit la langue de l’interface (**Fichier › Préférences…**). Une page qui n’est
pas encore traduite s’affiche en anglais, avec une note qui le signale.

> Chaque exemple de ce guide est construit par un script à partir du même code que
> l’application : les images montrent ce que dessine votre version.
