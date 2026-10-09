---
title: "Shop output"
weight: 18
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Cut sheets, stock layout, drawings, DXF and the bill of materials."
source: "docs/user/en/shop.md"
---
The **Shop** tab turns the model into paper and files for the shop: a cut sheet per part,
the pieces nested on your sheets, dimensioned drawings, DXF for other machines, and the
assembly drawing with its bill of materials. The CNC programs have a page of their own:
[CNC: tools and G-code](cnc.md).

## Part window or assembly window {#which-part}

- In the *part window*, the Shop tab works on the part as it is drawn.
- In the *assembly window*, **Cut sheet**, **Drawing**, **G-code** and **Tool list**
  work on the part of the instance you pick, *with the work its joints and hardware do to
  it*: dowel holes, mortises, tenons, hinge cups. The panel's title says "picked part,
  with its joints". Pick a side, and the cut sheet has its dowel holes; pick the shelf,
  and its own.
- **Stock layout**, **Assembly drawing** and **Assembly guide** in the assembly window
  read the whole assembly and need no pick.

A joint's work reaches only the assembly's outputs: the part window shows the part on its
own, since the part you are editing may no longer be the one the joint was cut in.

Each panel opens beside the view; **Expand** gives it most of the window, and the mouse
wheel, `+`, `−` and `0` zoom the drawing.

## Cut sheet {#cut-sheet}

The sheet that goes to the saw, the bander, the drill and the router, in the order the
work is done:

1. *Cut the blank*: the size to saw to, the grain direction, the material and how many.
2. *Band the edges* (when the part is banded): which edges, and how much of the roll.
3. *Mark* one end, one long edge and one face. Every position that follows is measured
   from those marks, as a woodworker sets out with a square and a rule.
4. *Drill*, *Line-bore*, *Rout*: each hole and cut from the marks, with the tool,
   the depth and the fence setting — "router, 6 mm straight bit, 10 mm deep, fence 10 mm
   from the bit". A tapped hole's line ends *then tap M6×1, 12 mm deep*; a threaded
   dowel has its own line, to cut with a die or a thread box.

The panel draws it; **Save as .svg**, **Save as PDF** (one A4 page) and **Save as .txt**
save it. A feature that failed, or one the sheet cannot describe, is named at the top in
red rather than left out.

## Stock layout {#stock-layout}

**Stock layout** nests the pieces on the sheets and boards you have, the way a panel saw
cuts them: every cut runs right across the piece it is made in (a guillotine layout), so
the layout can be followed at a panel saw, a track saw or a table saw.

- The table at the top is your rack: **Add sheet** (2440 × 1220, 2500 × 1250, 3050 × 1525
  or your own size) or **Add board**, each with its material, thickness, size, **Count**
  (empty for as many as needed) and **Grain** along the length. When a part's material and
  thickness has no stock, a button offers to add a sheet of it.
- **Kerf** (3.2 mm to start) is what the blade removes; **Trim** (10 mm) comes off every
  edge of a sheet first, since factory edges are rarely clean.
- Pieces keep their grain along the stock's grain. A piece that fits nowhere is listed
  under **Not placed**, with why.
- Banded pieces are laid out at the size to saw, before banding.

The rack is kept for your next session; it belongs to the shop, not to a drawing.
**Save as .svg**, **Save as PDF** and **Save as DXF** save the layout; in the DXF each
sheet is on layer `SHEET`, the pieces on `PARTS` and their names on `LABELS`.
**Saw sequence** shows the same layout cut by cut, with the fence settings: see
[Saw sequence](saw-sequence.md).

### Stock from the catalog, and what to buy {#buying-list}

The rack can hold stock from your [stock catalog](stock.md): for every part made from an
entry, and every part whose material and thickness an entry has, a button offers that
entry at the size that fits the longest piece — "Add 2x4 × 8 ft". Its row keeps the
entry's section, and its **Size** picks another length or sheet size the entry is sold
in. A part made from a 2x4 is only laid out on 2x4s when the rack has some, and lumber
is trimmed at its ends only, since its edges are already finished.

Under the summary, the **Buying list** says how many of each to buy — "4 × 2x4 × 8 ft —
6 pieces, waste 12.3 %" — with the parts cut from each, and the total. A part drawn to
its own size and matched to catalog stock by its material and thickness is marked
*matched*: check it is the stock you mean. Pieces that fit no stock are listed with why
and are not counted. The list is also on the last page of the PDF and under the sheets in
the .svg; **Save buying list (CSV)** writes it for a spreadsheet, sizes in millimetres.

## Drawings {#drawing}

**Drawing** draws the part in three views, dimensioned, with a title block: the material,
the scale and the projection. **1st angle** puts the top view below the front (ISO,
Europe), **3rd angle** above it (North America); your choice is remembered. The drawing
is dimensioned in the units the part is saved in: millimetres for a metric part, inches
and fractions for an imperial one, in feet and inches from two feet up (`8' 0"`,
`2' 3 1/2"`). Picked in an assembly, a part is still drawn in its own units, whatever the
assembly's. **mm** and **in** show this part's drawing in the other system without
changing the part's units, to send a metric part to an imperial shop; the pick is not
remembered, and the next part opens in its own units again. Holes are
dimensioned and called out; what the drawing does not dimension is named in red under the
views, and the cut sheet sets it out. **Save as .svg** and **Save as PDF** (printed at the
stated scale) save it.

A part with holes or cuts has more than one sheet: after the views comes a machining sheet
for each face the part is drilled or cut into — top, bottom, an edge or an end. Each shows
that face alone, seen from where the tool goes in, at the largest scale it fits, so an end
only a board thick is drawn big enough to read. Every hole's centre, and every cut's near
corner or centre, is dimensioned from the corner marked ▲, the same corner the views and
the cut sheet measure from. Beside the view, each hole and cut is called out with what it
is, its size and its depth: a hole's diameter, a groove, rabbet or dado's width and length,
a pocket's or an extruded cut's size or diameter, a circular groove's radius and width. An
extruded cut of any other shape is placed by the box around it and called "shape as
modelled". Pick the sheet in the **Sheet** list next to the units; it is not there for a
part with neither. **Save as .svg** saves the sheet showing; **Save as PDF** prints every
sheet, one to a page.

A tapped hole is called out with its thread and its tap drill — *M6×1, 12 mm deep, tap
drill ⌀ 5 mm, 15 mm deep* — and drawn the usual way: thin dashed lines at the thread's
size where a view sees it side on, three quarters of a thin circle where a view looks down
it. A threaded dowel's thread is drawn the same way and named under the views, *die or
thread box*.

### Section views {#sections}

A section shows what the outside cannot: the profile of a dado, how deep a groove runs, a
back sitting in its rabbet. In the drawing, **Sections** opens a strip under the header.
Pick the plane — **Across X, seen from the right**, **Across Y, seen from the front** or
**Across Z, seen from above** — type where it crosses its axis, from the part's origin in
the part's units, or leave it empty to cut through the middle, and click **Add section**.
**Look the other way** keeps the other side of the cut. Each section is an undo step and is
saved with the part.

Each section prints a sheet of its own after the machining sheets, *Section A–A* in the
**Sheet** list, letters skipping I and O so they cannot be read as figures. The cut faces
are hatched for what the part is made of: solid wood cut across its grain in crossed
diagonals, along its grain in lines running with it; plywood in lines between its plies;
MDF, HDF, particleboard and other sheets in a stipple of dots; metal and plastic in a single
45° hatch. Behind the cut, the edges you would see are drawn; hidden ones are left out. The
sheet is at the views' scale when it fits on A4, and its title block says the scale.

On the views, the cutting line runs across the view that sees the plane edge-on — the front
for a cut across X or Z, the top for one across Y: a thin chain line, thick at its ends, an
arrow at each end pointing the way the section looks, and its letter beside each arrow.
Take a section off with the × beside it in the strip; the others keep their letters.

### The tool table {#tool-table}

Every sheet carries a table of the tools its work needs, beside the title block, taken
from your [tool library](cnc.md#tool-library) as it is when the sheet is drawn:

- The views' sheet lists every tool the part needs: the bit that cuts its outline, a drill
  for each hole size, a bit for each groove, rabbet, dado and pocket, and, drawn from the
  assembly window, the work the assembly's joints do to the part.
- A machining sheet lists only the tools for its face: the drills for the holes drilled
  from it and the bits for the cuts made into it. A face with only 5 mm holes lists the
  5 mm drill, not the 8 mm one another face needs.
- Each row is one tool, with its number and name as the library has them, its diameter,
  and what it does on that sheet: *2× hole, 10 mm deep*, *groove 12 mm, 6 mm deep*.
- A tool the library has nothing for is in red, *not in the library*, with the size that
  would do. Add one to the library and the next drawing names it.
- Work no machine does is under *Hand tools*: the chisel for a pocket's or a mortise's
  square corners, the saw for a tenon, the pocket-hole jig, the plate joiner, the Domino,
  the tap for a tapped hole, the die or thread box for a threaded dowel.

The views shrink to the next scale down only if the table, taller than the title block,
leaves them no room; nothing on the sheet is ever drawn over it.

## DXF for other machines {#dxf}

**Save as DXF** on the Drawing panel writes the face the cut sheet marks, square on, for a
laser, a router's own CAM software or a panel saw's optimiser. The file is AutoCAD R12, in
millimetres, and every operation is on a layer that names the operation, the tool and the
depth — the convention CAM programs assign toolpaths by:

| Layer | Holds |
|---|---|
| `OUTLINE` | the outline to cut: a banded panel at its size to saw, short of its bands, as the cut sheet and the CNC profile have it |
| `FINISHED` | a banded panel's finished outline, for reference only: assign it no toolpath |
| `DRILL_8` / `DRILL_5_D12` | holes 8 mm through / 5 mm, 12 mm deep |
| `GROOVE_6_D10`, `RABBET_10_D9`, `DADO_18_D6` | channels: width, then depth |
| `POCKET_12_D6` / `POCKET_D6` | a pocket whose corners a 12 mm bit leaves / square corners |
| `MORTISE_10_D30`, `TENON_10_L28` | a joint's mortise (thickness, depth) and tenon (thickness, length) |

The layer names are the same in every language. What a DXF of one face cannot hold — a
cut on an edge or on the other face, a tenon's cheeks — is named when you save and written
into the file as a comment, never silently dropped.

## Assembly drawing and bill of materials {#assembly-drawing}

In the assembly window, **Assembly drawing** draws the whole piece in one view,
**Assembled** or **Exploded**, hidden lines removed, a lettered balloon on each part, and
under it the bill of materials:

- one row per part, not per instance: two shelves cut from one part are one row, *Qty* 2;
  a left and a right side are two rows, because the shop cuts them as two;
- the finished sizes and the material, as the cut sheets have them, and each part's
  banding. Each part's sizes are in the units it is saved in, so a side drawn in inches
  is listed in inches in a metric bill. When every part agrees, the unit is said once, in
  the column heading; when they do not, each size says its own and the title block says
  *Sizes in millimetres and inches*;
- *Hardware*: the dowels, hinges and screws to buy;
- *Edge banding*: each roll's length, the bander's waste included;
- beside the title block, the [tool table](#tool-table): the jigs the joints are made with
  (the pocket-hole jig, the plate joiner, the Domino), then what to have on the bench —
  glue and clamps, a mallet, the driver for the screws and fittings, a tape to check the
  diagonals.

The letters are the ones the [assembly guide](assembly-guide.md) uses. **Save as .svg**
and **Save as PDF** save it; the PDF prints at the scale in the title block.

**Sections** adds [section views](#sections) to the assembly drawing as it does to a part's:
the plane cuts every part where it stands assembled, each hatched for its own material, two
neighbours hatched alike leaning opposite ways, and the plane's outline across the
assembly is drawn on the isometric view with its arrows and letters (not on the exploded
one, whose parts are not where they are cut). Each section is a sheet after the drawing,
picked in the **Sheet** list; **Save as .svg** saves the sheet showing and **Save as PDF**
prints them all. The sections are saved with the assembly.

## Save image {#save-image}

**File › Save image…**, in either window, saves the view as a PNG: the view's own size or
a preset up to 4K, on a **White** or **Transparent** background.

## Worked example: the bookcase {#example}

The bookcase from [The cabinet generator](cabinet.md#example), in the assembly window.

1. Pick the left side, “Left side”, in the view, then **Shop › Cut sheet**. It is sawn 900 × 299,
   banded on the front to 300, drilled for four dowels, line-bored for the shelf pins and
   grooved for the back:

![The bookcase's left side: blank, dowel holes and back groove, set out from the marks](docs/img/en/shop-cut-sheet.svg)

2. **Drawing** gives its three views:

![The left side in three views, its dowel holes dimensioned](docs/img/en/shop-drawing.svg)

3. **Stock layout**, with an 18 mm and a 6 mm birch plywood sheet in the rack, puts the
   carcass on one 2440 × 1220 sheet and the back on another:

![The bookcase laid out on two sheets, with the kerf and the trim allowed for](docs/img/en/shop-stock-layout.svg)

4. **Assembly drawing** gives the bill of materials (see
   [The cabinet generator](cabinet.md#example)).

## Related pages {#related}

- [CNC: tools and G-code](cnc.md): the programs for a CNC router.
- [Edge banding](edge-banding.md): the size to saw a banded panel.
- [Joinery](joinery.md): the work joints add to each part's output.
- [The assembly guide](assembly-guide.md): the instructions for the bench.
