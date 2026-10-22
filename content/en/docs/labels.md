---
title: "Part labels"
weight: 31
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A label for every piece, with its size, bands, sheet and a QR code, on a thermal roll or Avery sheets."
source: "docs/user/en/labels.md"
---
**Shop › Print labels** prints a sticker for every piece you cut: what it is, its size and
material, which way its grain runs, which edges are banded, the sheet it comes from and
where it goes next, with a QR code back to the part. Stuck on each piece as it comes off the
saw or the router, the labels keep a cart of look-alike rectangles sorted until assembly.

## Print the labels {#print}

Click **Print labels** on the **Shop** tab, beside **Stock layout**, or find it with
`Ctrl K`. In the part window it prints the part's one label; in the assembly it prints one
label for *every piece* the assembly places — two sides that are one part are two labels,
"1 of 2" and "2 of 2" — and nothing needs to be picked.

woodCAM asks which labels are in the printer, then where to save the PDF:

- **Thermal roll, 100 × 50 mm**: one label a page, each page exactly the label's size, for
  a label printer.
- **Avery L7160, A4 (21 a sheet)**: 63.5 × 38.1 mm labels, three across and seven down,
  placed on Avery's die cuts. The last sheet is left partly blank, ready to go back in the
  tray.

Print the PDF at *100 %* (actual size), never *fit to page*: a printer that shrinks the
sheet walks every label off its die cut. The stock you pick is offered first next time.

## What a label says {#label}

![A label on the thermal roll: the bookcase's left side](docs/img/en/labels-roll.svg)

On the left, largest first:

- the part's *letter* and name — the letter the [assembly guide](assembly-guide.md) and the
  bill of materials give it;
- its *finished size*, length × width × thickness, as the cut list gives it: the size once
  its edge bands are on;
- its *material*;
- the *sheet* it is nested on, *Sheet 2/3*, and which piece of how many;
- *Machine first*: the station it goes to once it is cut — the *edge bander* for a banded
  piece, since its holes are measured from the banded edges; otherwise the first of the
  table saw, the router, the dovetails, the drill, biscuits or Domino and the pocket-hole
  jig its work calls for; *assembly* when nothing is left to do. A piece nested for the CNC
  had its holes and grooves cut on the router, so only its bands send it anywhere;
- the job: the assembly's or the part's name.

On the right, the *QR code*, and under it the part drawn small, its length across and its
front edge at the bottom as the [cut sheet](shop.md#cut-sheet) marks it: banded edges are
drawn thick, with the band's material and thickness under them (*ABS 1 mm*), and the grain
arrow runs inside it.

## Sheet numbers and the nest {#sheet}

In the assembly, each piece cut from a sheet says which sheet: the labels nest the job
exactly as [Nest for CNC](nesting.md) nests it, with that panel's sheet size and the
G-code panel's machine, so *Sheet 2/3* is the second sheet the panel draws and the second
program it saves. A piece in solid wood, which is not nested, has no sheet on its label.

Stick the labels *before* the sheet is cut: on the **Nest for CNC** panel each part has a
blue box the size of its label, inside the part and clear of every hole, groove and pocket
the router cuts in it. Stuck there, the label comes off the machine on the right piece and
is never drilled through. A part smaller than its label has a dashed box: label it once it
is loose. The boxes are drawn for the stock you printed on last.

## The QR code {#qr}

The code reads as a link, `woodcam://` then the file's name and the part:
`woodcam://Bookcase.wcasm#3`. A phone shows which job and which part a piece is; the
number after `#` is the part's own, the same whatever the assembly calls it. A part
printed from its own window links to its file alone.

Printed while the job is [shared on the shop network](shop-floor.md#labels), the code is
instead the link to the piece's own page, which any phone on the shop's network opens.

## Related pages {#related}

- [Nesting for the CNC](nesting.md): the sheets the labels' numbers point to.
- [Shop output](shop.md): the cut sheets and the bill of materials the sizes come from.
- [Edge banding](edge-banding.md): the bands a label draws.
