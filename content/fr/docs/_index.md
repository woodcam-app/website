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
  pièce exportée en STEP, en STL ou en 3MF.
- [Paramètres et expressions](parameters.md) : des dimensions qui suivent une valeur
  nommée.
- [Configurations](configurations.md) : une pièce ou un assemblage en plusieurs tailles, depuis une table.
- [Scripts](scripting.md) : une pièce ou l’assemblage d’un générateur construit par un
  court programme, exécuté en une étape d’annulation.
- [Placage de chant](edge-banding.md) : les chants plaqués et la cote de débit.
- [Assemblages](joinery.md) : tourillons, tenon et mortaise, vis en poche, lamelles,
  Dominos, queues d’aronde, queues droites, et quincaillerie de caisson.
- [Gabarits](templates.md) : un gabarit de défonçage ou de perçage fait d’une esquisse,
  pour une bague de copiage ou une fraise à roulement, et imprimé en vraie grandeur.

## Assemblages de pièces et atelier {#shop}

- [Assembler les pièces](assemblies.md) : placer les pièces, les contraintes, les
  déplacements, la vue éclatée et le contrôle des interférences.
- [Contrôles de menuiserie](checks.md) : le bois massif collé ou vissé à contre-fil, un
  panneau à court de place dans ses rainures, ou une tablette qui fléchira sous sa charge,
  signalés avant le collage.
- [Essai de charge](load-test.md) : des poids en kg ou en lb posés sur des faces, et où
  l’ouvrage fléchit, ce que porte chaque appui et où il casserait.
- [Les sous-ensembles](sub-assemblies.md) : un tiroir de son propre fichier placé tout
  entier dans une commode, déplacé et contraint d’un bloc, et fabriqué deux fois dans les
  documents d’atelier.
- [Le générateur de caissons](cabinet.md) : tout un caisson d’après ses dimensions, avec
  une bibliothèque menée de bout en bout.
- [Le générateur de tables](table.md) : un plateau sur quatre pieds et une ceinture d’après
  ses dimensions, des pieds carrés, fuselés ou tournés, et des taquets qui laissent
  travailler le plateau.
- [La cuisine](kitchen.md) : meubles bas et hauts le long d’un mur d’après un seul
  formulaire, fileurs, socle et plan de travail, et un angle en L avec un meuble d’angle.
- [Le générateur de lits](bed.md) : un lit autour d’un matelas européen ou américain,
  des longerons sur ferrures ou boulons de lit, des lattes ou un plateau, et une tête de lit.
- [Le générateur de chaises](chair.md) : une chaise à assise en trapèze, ses traverses de
  côté tenonnées à leur angle, des pieds arrière cintrés, une assise massive ou amovible, un
  dossier à traverses ou à barreaux.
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
- [Photos de planches](board-photos.md) : une vraie planche photographiée et étalonnée
  par ses coins, ses défauts marqués sur l’image, et des pièces placées sur son veinage
  pour que le plan de débit les y débite et que la vue 3D les montre.
- [L’atelier sur téléphone](shop-floor.md) : le travail partagé avec les téléphones de
  l’atelier — le code QR de chaque étiquette ouvre la page de sa pièce — et chaque
  exemplaire coché étape par étape.
- [Présentation client](client-share.md) : une page web hors ligne à envoyer au client —
  le projet en 3D, le devis, vos conditions — et son accord relu et gardé.
- [Collages](glue-up.md) : un plateau collé en lattes — combien, leur ordre et leurs
  cernes, les serre-joints et les cales — et les collages d’un assemblage découpés selon le
  temps ouvert de la colle.
- [Plannings de finition](finishing.md) : ce qui va sur chaque pièce, dehors et dedans,
  d’après ses faces mesurées ; litres à acheter, temps à l’établi et de séchage, avant ou
  après le montage.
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
