---
title: "Patterns and mirror"
weight: 6
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "A hole or a cut repeated in a row, round a centre or on the other side."
source: "docs/user/en/patterns.md"
---
A row of coat hooks, a ring of holes for a lazy Susan, a groove on both faces of a
divider: draw the hole or the cut once, then repeat it. Each copy is cut again by its own
operation, so the cut sheet lists every copy as a hole, a groove or a pocket, measured from
the marks like the original.

What can be repeated is a **Hole**, a named cut — **Groove**, **Dado**, **Rabbet**,
**Pocket**, **Circular groove**, **Line bore** — an **Extrude**, an **Extruded cut**, a
**Revolve**, a **Fillet** or a **Chamfer**, or the whole body. Select it in the tree first
(or right-click it there); the commands are on **Shape › Pattern**, and on
**Joinery › Pattern** too.

## Duplicate…: choose how {#duplicate}

**Duplicate…** — on the right-click menu of a feature in the tree, on **Shape › Pattern**,
or found with Ctrl+K — asks how the copies are set out, then opens that form with the
feature ticked:

| How | Opens | For |
|---|---|---|
| **In a row** | Linear pattern | coat hooks, shelf-pin holes |
| **In a grid (rows and columns)** | Linear pattern with **Grid** on | a peg board, a field of holes |
| **Round an axis (circular, polar)** | Circular pattern | the holes of a round table's apron |
| **Mirrored across a plane** | Mirror | the other door's hinge holes, the other half of a part |
| **Along a path (curve or edge)** | Path pattern | holes along an arched rail |
| **At the points of a sketch** | Point pattern | hinge cups where the hinges are marked |

Each form copies the feature selected and any other ticked at its top. A copy of a hole is
drilled again, a copy of a block is extruded again and joined on, a copy of a fillet rounds
the same edge of the copied block: so the cut sheet and the G-code list every copy as the
operation it is.

## Linear pattern: copies in a row {#linear}

1. Select the hole or cut in the tree. To repeat several together, tick the others at the
   top of the form: a **Copy Hole2** box for each.
2. **Joinery › Linear pattern**.
3. **Direction**: along one of the part's axes, or along an edge picked in the view before
   opening the form. **Other way** runs the row the other way.
4. **Count, with the original**: `5` gives the original and four copies.
5. **Set out by**: **Spacing from one to the next**, or **Overall, first to last** to spread
   them over a length. Then the **Spacing** or the **Overall length**.
6. Click **Pattern**.

**Direction** also offers each line of every sketch — the row runs along it, at whatever
angle it is drawn — and **From one sketch point towards another**, with **From** and
**Towards** to choose the two points.

## Grid: rows and columns {#grid}

Tick **Grid: repeat the row in a second direction** in the Linear pattern form (Duplicate…
**In a grid** ticks it for you). **Rows run** along another axis or a sketch line,
**Rows, with the first** counts them and **Spacing between rows** sets them apart. Copy
`i` along the row and `j` across is numbered `i + j × count`, which is how **Leave out copies**
names it. A grid makes at most 500 copies in all.

![A peg board: one 8 mm hole set out six by three](docs/img/en/patterns-grid.svg)

## Circular pattern: copies round a centre {#circular}

**Joinery › Circular pattern** turns the copies about an axis: square to a sketch through
one of its points (**Turn about** lists each sketch point and circle centre), or one of
the part's axes through its origin. **Count, with the original** and **Angle** — `360`
spreads them evenly round, a smaller angle over an arc. **Other way round** reverses it.

It can also turn about the axis of a hole's bore, or a straight edge, picked in the view
before opening the form: the bore of a centre hole is the natural axis for holes round it.

![A lazy Susan's base: eight holes round its centre](docs/img/en/patterns-round.svg)

## Mirror: the same cut on the other side {#mirror}

**Joinery › Mirror** cuts the selected hole or cut again as its mirror image,
**Across** the middle of the part (square to X, Y or Z) or a flat face picked before
opening the form. A hole drilled from the top is drilled from the bottom when mirrored face
to face, as it would be at the bench.

**Across** also offers a plane square to X, Y or Z at an **Offset from the origin** you
type, and the plane through any sketch line, square to its sketch.

Tick **Copy the whole body as well** to mirror everything above the mirror: model half of a
symmetric part, then mirror it across its end. The two halves are one solid, and every
hole, groove and cut of the half is listed again for the mirrored half.

![Half a shelf with three holes, mirrored whole across its end](docs/img/en/patterns-half.svg)

## Along a path {#along-a-path}

**Shape › Path pattern** sets the copies along a sketch's lines and arcs, end to end in the
order drawn, or along a straight or round edge picked in the view. The copies start from
the point of the feature nearest the path and are spaced as a tape measures along it.
Tick **Turn each copy with the path** for a slot that should stay square to a curve; leave
it off for round holes. A copy that would land past the end of the path fails on its own;
a whole circle goes round again.

![An arched rail: five holes along the arc](docs/img/en/patterns-along.svg)

## At sketch points {#at-points}

**Shape › Point pattern** copies the feature to every point of a sketch: mark where the
hinges go, drill one, and copy it to the others. The copies slide from the feature's own
point — a hole's centre — to each mark; a mark on the original is not copied onto. Delete a
mark and its copy goes with it.

![A cabinet door: one hinge hole copied to the other marks](docs/img/en/patterns-points.svg)

## Leaving copies out {#skip}

**Leave out copies** takes the copy numbers to skip — `2, 5` — or click a copy in the view
while the form is open: it is left out, and a second click puts it back. The line under
the form says which are out. The original is copy 0 and is always cut. A copy left out is
not a failure: it is simply not cut, and the cut sheet does not list it.

## Worked example: a coat rack board {#example}

1. A 600 × 300 × 18 board on the Top plane.
2. A **Groove** on the top face, fence against the back edge (facing +Y): **From the fence**
   `12`, **Width** `6`, **Depth** `8`.
3. A sketch on the top face with one **Point** at `x 100`, `y 150`; **Drill** it `8` mm,
   **Through**.
4. Select the hole, **Linear pattern**: along the part's X axis, **Count** `5`, **Spacing**
   `100`. Five holes, 100 mm apart.
5. Select the groove, **Mirror**, **Across** the middle of the part square to Y: the same
   groove along the front.

![The coat rack board: five 8 mm holes 100 mm apart, and a groove near each long edge](docs/img/en/patterns-coat-rack.svg)

## When a copy does not fit {#copy-failed}

A copy that falls off the part, or cannot be cut where it lands, fails on its own. The
pattern still builds with the other copies, and its row in the tree says how many copies
failed and why — so you do not cut a board a hole short without knowing. Change the count
or the spacing and **Apply**.

## Related pages {#related}

- [Woodworking operations](operations.md): the holes and cuts a pattern repeats.
- [Parameters](parameters.md): a count or a spacing that follows a named value.
