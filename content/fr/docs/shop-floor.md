---
title: "L’atelier sur téléphone"
weight: 34
group: "Assemblages de pièces et atelier"
group_anchor: "shop"
group_weight: 3
description: "Le travail partagé avec les téléphones de l’atelier — le code QR de chaque étiquette ouvre la page de sa pièce — et chaque exemplaire coché étape par étape."
source: "docs/user/fr/shop-floor.md"
---
**Atelier › Suivi atelier** partage le travail avec les téléphones de votre atelier.
Scannez le code QR sur l’étiquette d’une pièce et le téléphone l’ouvre : son dessin, ses
dimensions, son matériau et son fil, ses opérations dans les mots de la fiche de débit,
ses étapes de perçage, le panneau ou la planche d’où elle est tirée et les étapes de
montage où elle entre. Sur la même page, l’établi coche chaque exemplaire débité, usiné,
plaqué, fini et monté, et le bureau voit où en est le travail.

Rien ne sort de l’atelier : les téléphones parlent à woodCAM sur votre ordinateur par le
réseau de l’atelier, sans compte et sans internet. Rien n’est partagé tant que vous ne
l’activez pas.

## L’activer {#share}

1. Ouvrez le travail — l’assemblage, ou une pièce seule — et cliquez sur **Suivi atelier**
   dans l’onglet **Atelier** (ou cherchez-le avec `Ctrl K`).
2. Cliquez sur **Partager sur le réseau de l’atelier**. woodCAM prépare les pages, ce qui
   prend un moment sur un grand travail, et la barre passe au vert : *ACTIVÉ*, avec le
   lien du travail et son code QR.
3. Scannez le code QR avec un téléphone du même réseau (le Wi-Fi de l’atelier), ou tapez
   le lien. Le téléphone affiche le travail et toutes ses pièces.

Tant que le partage est activé, le bouton **Suivi atelier** du ruban reste enfoncé, dans
les deux fenêtres : on voit qu’il est activé même la fenêtre fermée.

Les pages sont une copie du projet tel qu’il était au partage ; chaque page dit quand elle
a été faite et, quand le travail est livré à l’atelier, quelle version
([modifications](shop.md#revisions)). Après une modification, cliquez sur **Mettre à jour
les pages** : les coches sont gardées.

## Des étiquettes qui s’ouvrent sur un téléphone {#labels}

[Imprimez les étiquettes](labels.md) *pendant le partage* et le code QR de chaque étiquette
ouvre la page de son exemplaire, encadré. Imprimés sans partage, les codes gardent le lien
`woodcam://` qui ouvre le fichier sur un ordinateur.

Le lien reste le même d’un jour à l’autre, même après un redémarrage de woodCAM ou de
l’ordinateur : des étiquettes imprimées le lundi s’ouvrent encore le mercredi — tant que le
partage est activé et que l’ordinateur garde son adresse sur le réseau. Demandez à qui
gère le réseau de donner une adresse fixe à l’ordinateur de l’atelier.

## Cocher le travail {#progress}

Sur la page d’une pièce, chaque exemplaire a une rangée de boutons : *Débité*,
*Usiné*, *Plaqué* (seulement pour une pièce avec des chants), *Poncé / fini* et
*Monté*. Touchez-en un pour le cocher, encore une fois pour décocher.

Sur l’ordinateur, le tableau **Avancement** de la fenêtre Suivi atelier liste chaque pièce,
chaque étape comptée sur ses exemplaires (`1/2` : un exemplaire sur deux), avec le total
du travail au-dessus. Cliquez sur une pièce pour voir ses exemplaires et les cocher depuis
le bureau. Le tableau suit les téléphones tant que la fenêtre est ouverte.

Les coches sont gardées dans un fichier à côté de celui du travail,
`Cuisine.wcasm.progress.json` à côté de `Cuisine.wcasm` : elles suivent le travail quand
vous copiez son dossier. Enregistrez un nouveau travail avant de cocher : sans fichier, les
coches ne durent que jusqu’à la fermeture de woodCAM. Si ce fichier est un jour abîmé, le
travail s’ouvre et se partage comme d’habitude, sans coches, et le fichier abîmé est gardé
à côté sous le nom `….progress.json.damaged`.

## L’arrêter {#stop}

- **Arrêter le partage** coupe la connexion tout de suite : plus aucune page ne répond. Les
  coches sont gardées ; partagez de nouveau plus tard et le même lien fonctionne.
- **Nouveau lien…** crée un nouveau lien secret. Tous les codes QR imprimés jusque-là et
  tous les liens gardés par un téléphone cessent de fonctionner — à utiliser quand un lien
  est allé là où il ne devait pas. Réimprimez ensuite les étiquettes.

Fermer woodCAM arrête aussi le partage.

## Sécurité {#safety}

- Seuls les téléphones du même réseau atteignent les pages, et seulement avec le lien : il
  porte un long secret aléatoire, et une demande sans lui est refusée.
- Les pages montrent le travail et rien d’autre ; aucun fichier de l’ordinateur ne peut
  être ouvert par elles. La seule chose qu’un téléphone peut changer, c’est une coche.
- woodCAM écoute seulement sur l’adresse de l’ordinateur dans le réseau de l’atelier (une
  adresse `192.168.…`, `10.…` ou `172.16–31.…`). Un ordinateur qui n’est pas sur un tel
  réseau en est averti et rien n’est partagé.

## Pages liées {#related}

- [Étiquettes de pièces](labels.md) : les étiquettes dont les codes ouvrent les pages.
- [Plan de débit](stock.md) : le panneau ou la planche d’où vient chaque exemplaire.
- [Le guide de perçage](drilling-guide.md) et [la notice de montage](assembly-guide.md) :
  les étapes que montrent les pages.
