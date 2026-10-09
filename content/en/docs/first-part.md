---
title: "Your first part"
weight: 2
group: "Start here"
group_anchor: "start"
group_weight: 1
description: "A side panel, from a sketch to a groove for the back."
source: "docs/user/en/first-part.md"
---
A cabinet side is the simplest useful part: an 18 mm panel with a groove near its back
edge that the back panel slides into. Building one shows the whole way woodCAM works — a
sketch, a solid, then a named woodworking operation.

## Start a new part {#new-part}

1. Choose **File › New part** (or **New part** on the welcome screen). The part opens in
   the units and wood set in **File › Preferences…**.
2. On the **Sketch** tab, click **New sketch** and choose **Top (XY)**.

## Draw the panel {#sketch}

1. Click **Rectangle** (`R`) and click one corner on the origin, then the opposite corner
   roughly 600 along and 300 up. Clicks land on whole millimetres.
2. Click **Dimension** (`D`), click the bottom line, type `600` and press `Enter`. Click the
   right-hand line, type `300`, `Enter`. A size can also be an expression such as `2*300`
   or a [parameter's](parameters.md) name.
3. Click **Finish sketch**, or press `Esc` until the sketch closes.

The sketch appears in the tree on the left. [Sketching](sketching.md) has every tool.

## Make it a board {#extrude}

1. Select the sketch in the tree.
2. On the **Shape** tab, click **Extrude**, set **Depth** to `18` and click **Extrude**
   at the foot of the form.

You now have a 600 × 300 × 18 mm panel, drawn in the wood from the Preferences.

## Cut the groove for the back {#groove}

A groove is cut by a router against a fence, so woodCAM asks for it the same way.

1. Pick the panel's inside face in the view.
2. On the **Joinery** tab, click **Groove**. Its form opens on the right.
3. Choose the edge to set out from under **Fence against** — the back edge, the face
   listed as facing +Y.
4. Set **From the fence** to `12`, **Width** to `6` (the back panel's thickness) and
   **Depth** to `8`, then click **Groove** at the foot of the form.

![The Groove form on the right, the picked face named at its top](docs/img/en/first-part-groove.png)

The groove is a **Groove** in the tree, not a generic cut: the cut list, the drawings and
the G-code all say "router, 12 mm fence, 6 mm bit, 8 mm deep".

| Setting | Value | At the machine |
|---|---|---|
| From the fence | 12 mm | the fence's distance from the bit |
| Width | 6 mm | the bit's diameter |
| Depth | 8 mm | the plunge |

## What the shop gets {#shop}

On the **Shop** tab, **Drawing** draws the panel in three views, dimensioned, the groove
shown hidden where it runs out of sight:

![The side panel's drawing: three views, overall sizes and the title block](docs/img/en/first-part-drawing.svg)

and **Cut sheet** gives the sheet that goes to the saw and the router with it:

![The side panel's cut sheet](docs/img/en/first-part-cut-sheet.svg)

[Shop output](shop.md) covers the rest of the tab — stock layout, DXF, the bill of
materials — and [CNC: tools and G-code](cnc.md) the programs for a CNC router.

## If something goes wrong {#problems}

If a groove does not fit the face — too wide, or set out past the far edge — it is marked
failed in the tree, with the reason. The rest of the part is kept: select the groove,
change its settings and apply again. [Features](features.md#failed) says more about
failed steps, and [Woodworking operations](operations.md) covers the groove's cousins:
the rabbet, the dado, the pocket and the holes.
