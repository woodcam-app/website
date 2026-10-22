---
title: "Edge banding"
weight: 12
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "Banded edges and the size to saw."
source: "docs/user/en/edge-banding.md"
---
A plywood or MDF panel is usually banded on its show edges. The band adds its thickness
to the panel, so the panel has to be sawn smaller by that much for the finished piece to
come out at the size drawn. woodCAM does that sum for you.

## Band a panel's edges {#band}

1. Optionally pick one of the panel's edges in the view, so it starts ticked.
2. **Joinery › Edge banding** (on the **Panel** group).
3. Tick the edges to band: **Front edge**, **Back edge**, **Left end**, **Right end**. The
   front edge is the long edge the cut sheet marks, the left end the end it marks.
4. Choose the **Material** — oak, walnut, maple, birch or cherry veneer, white or black
   PVC, grey ABS — and its **Thickness**.
5. Tick **Roll width** and give the band's **Width** if you want the rolls totalled by
   width.
6. Click **Band**.

Draw the panel at its finished size, band included. Untick every edge and **Band** again
to remove the bands.

## What the cut sheet says {#cut-sheet}

The panel is printed at the size to saw it to — its finished size less each band on the
edges across it — with the finished size beside it, then the bands: which edge, what, how
thick, and how much of the roll it takes, the bander's waste allowed for.

![A shelf's cut sheet: 800 × 300 finished, sawn to 800 × 299 before its 1 mm front band](docs/img/en/edge-banding-cut-sheet.svg)

Hole positions stay measured from the marks on the banded panel, which is the one you
drill, so band before you drill. On a CNC router it is the other way round: the program
cuts the outline at the sawn size and sets every hole out from the finished edges, so the
panel comes off the machine ready to band (see [CNC: tools and G-code](cnc.md#setups)).

## Worked example: a banded shelf {#example}

1. An 800 × 300 × 18 board on the Top plane.
2. **Edge banding**: tick **Front edge**, **Material** oak veneer, **Thickness** `1`,
   **Roll width** ticked with **Width** `22`. **Band**.
3. **Shop › Cut sheet**: saw it to 800 × 299 mm, band the front, and it comes out at
   800 × 300.

## Related pages {#related}

- [Woodworking operations](operations.md): the holes you drill after banding.
- [The cabinet generator](cabinet.md): a carcass whose parts come banded.
- [Shop output](shop.md#stock-layout): banded pieces laid out at the size to saw.
