---
title: "Sketching"
weight: 3
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "The drawing tools, snapping, dimensions and editing."
source: "docs/user/en/sketching.md"
---
Every board starts as a sketch: a flat outline drawn on a plane or on a face of the part,
which a feature then turns into wood. This page covers starting a sketch, every drawing
tool, snapping, dimensions and the tools that edit what you drew.

## Start or reopen a sketch {#start}

- **New sketch** (`S`, on the **Sketch** and **Shape** tabs) asks where to draw: on the
  **Top (XY)**, **Front (XZ)** or **Side (YZ)** plane, or on the flat face you picked in the
  view. Top is a board lying flat. A sketch on a face follows that face when the steps
  before it change.
- **Edit sketch** reopens a sketch already drawn: the one selected in the tree, or the one
  behind a picked face — right-click a board's face and **Edit sketch** finds the sketch it
  was made from. Double-clicking a sketch in the tree does the same.
- **Finish sketch** (pinned at the right) closes it and takes you back to the tab you came
  from. `Esc` does too, once no tool is picked.

While a sketch is open only the sketch's tools run; the others say "Finish the sketch
first".

The view opens square to the sketch's plane. The left button belongs to the tools, so
drag with the middle button to turn the view and look round the part, and with the right
button, or `Shift` and the middle button, to slide it. The view buttons at the bottom left,
or `0` to `6`, turn it to a standard view, and `Z` turns it square to the plane again and
frames it.

![A sketch open for editing: the drawing tools on the Sketch tab, Dimension picked](docs/img/en/sketching-open.png)

## Drawing tools {#draw}

Pick a tool, then click on the sketch plane. A tool stays picked after it draws, since you
usually draw several of the same; `Esc` puts it down. Clicks land on whole millimetres (or
on sixteenths of an inch in a part shown in inches), so a shape drawn by eye still has
sizes you can cut.

| Tool | Key | How to draw |
|---|---|---|
| **Line** | `L` | click both ends, or press on one and drag to the other |
| **Multi-line** | | click point after point; click the first point again to close the outline, or `Enter`/`Esc` to leave it open |
| **Rectangle** | `R` | click two opposite corners, or drag from one to the other |
| **Circle** | `C` | click the centre, then a point on the rim, or drag out |
| **Arc** | `A` | click the centre, then where it starts (that sets the radius), then where it stops; it goes the way you move round |
| **Ellipse** | | click the centre, then the end of the long axis (that sets its length and which way it lies), then how wide it is — see [Ellipses and splines](#curves) |
| **Spline** | | click the points the curve runs through; click the first point again to close it into a smooth loop, or `Enter`/`Esc` to leave it open — see [Ellipses and splines](#curves) |
| **Polygon** | | click the centre, then a corner; pick the kind from the arrow on the button (triangle to dodecagon) or press `3` to `9` for the number of sides (six to start). It stays regular: drag a corner and it grows and turns, dimension one side and every side follows |
| **Point** | `P` | click once per point: points mark where holes will be drilled and are never part of the outline |

A closed outline — a rectangle, a circle, a closed multi-line — is what Extrude and the
cuts need. Circles inside an outline become holes through the board.

## Ellipses and splines {#curves}

An **Ellipse** is an oval table top or a mirror frame. Its size is its two radii — half its
long axis and half its short one — and its turn, in degrees from the sketch's `x`. Choose
it with **Select** and the panel on the right shows all of them to type exactly; drag its
centre to move it. To get an arc of an ellipse — a half-oval end on a bench top — draw the
whole ellipse and **Trim** away the part you do not want against a line across it.

A **Spline** is a smooth curve through the points you click: the curved bottom of an
apron, a cabriole leg, a headboard. The points are what the sketch keeps. Drag any of
them and the curve is built through it again; choose the spline and the panel lists every
point to type exactly. A spline started or finished on the end of a line closes the
outline there like any other corner.

To have the curve leave a straight rail or an arc without a kink, choose the spline and
the line (or arc) it runs on from with **Select** (`Shift`+click the second), then
**Tangent** in the **Constrain** group. The spline then always leaves that end along the
line, wherever you drag either of them.

What the other tools do with curves:

- **Trim** cuts an ellipse into an arc of one, and cuts a line or arc exactly where it
  crosses an ellipse or a spline. A spline itself is not trimmed or extended: reshape it by
  its points.
- **Offset** and **Fillet** work on lines, arcs and circles only, and say so when given a
  curve.
- **Dimension** passes over ellipses and splines: an ellipse is sized and placed by its
  centre, radii and turn, typed in the panel, and a spline by its points.
- Extrude, the cuts and Revolve build the true curve. For the router, the G-code and
  the template outputs follow it with arcs that never stray more than 0.01 mm from it.

## Snapping and guides {#snap}

As you move, the cursor sticks to what is already there, and the status bar names it:

- **Corner**, **Midpoint** and **Centre** of what the sketch holds and of the face it is
  drawn on, shown by a ring.
- **On line**, **On circle**, **On edge**: a point of a sketch line or circle, or of an
  edge of the part, when no corner is near.
- *Guides*: touch a corner or a centre, then move away square to the sketch's axes. A
  dashed line shows you are "in line with" it, so a hole lines up with a corner without a
  number typed. Two guides cross where you want the point.

Hold `Alt` to draw freely for that move. How close the cursor must come is **Snap radius**
in **File › Preferences…**, where snapping can also be turned off.

## Dimensions {#dimension}

A drawn size is approximate; a dimension makes it exact and keeps it that way.

1. Pick **Dimension** (`D`).
2. Click a line to set its length, or a circle to set its diameter. A small field opens at
   the pointer with the size it has now.
3. Type the size and press `Enter`. `Esc` leaves it as it was.

The size can be typed in either unit, as a fraction, or as an expression of the part's
[parameters](parameters.md): `thickness * 2`. What is dimensioned is written beside it for
as long as the sketch is open. Clicking a dimensioned line again changes that dimension.

When a shape gets a new size it grows about its middle, and everything joined to it
follows. A size the rest of the sketch cannot agree with — a top of 500 under a bottom
held at 600 — is refused with the reason, naming the dimensions in the way, and the field
stays open so you can type again.

### Between two elements {#dimension-pair}

With Dimension picked, click one element, then a second one: woodCAM sets the distance
between them.

- Two parallel lines: their *spacing*. Two lines that meet: the *angle* between them.
- A point and a line: the distance to the line. Two points, or a point and a circle: the
  distance between them.
- Between two points, or a point and a circle, there are three distances, so after the
  second click the dimension follows the pointer before you place it: above or below the
  two it is the horizontal distance, beside them the vertical one, anywhere else the
  straight one. Click to place it and type its value — the way a hole is set 37 mm in
  from an edge. Hold `H` or `V` to keep it horizontal or vertical wherever the pointer is.
- `Shift`+click picks an element without opening its own size field first. A point has no
  size, so a click on a point always just picks it.

A spacing between two lines holds them parallel from then on, so it stays a spacing.

### From a sketch above {#dimension-reference}

While Dimension is picked, the sketches above this one in the tree are drawn in grey on
its plane. Their lines, points and circles can be either element of a dimension between
two: pick the panel sketch's front edge, then your point, and type 37 to set the point
37 mm from that edge.

woodCAM adds the edge to your sketch as a *reference*, drawn dashed like construction
geometry, and keeps it where the other sketch has it. Make the panel narrower and the edge
moves, and your point moves with it. A reference cannot be sized, dragged or trimmed
here, because it belongs to its own sketch: change it there. A dimension that disagrees
with it is refused.

A line of a sketch on a plane square to this one lands as a line wherever it has a length
on this plane. A circle can only be referenced from a parallel plane. If the referenced
entity is deleted, or its sketch is moved below this one, this sketch fails and says why.
Delete the reference to mend it.

## What holds a sketch together {#constraints}

A sketch keeps the shape you drew. When you add a dimension, ends that meet are held
joined, and lines drawn along an axis stay along it, so a rectangle given a new width is
still a rectangle. Mirrored entities stay mirror images of their originals, and two lines
given a spacing stay parallel.

If a later change makes the dimensions disagree, the sketch keeps its last good shape and
says which dimensions conflict. Change or delete one of them to settle it.

## Select, move and delete {#select}

With no tool picked, the pointer selects (**Select**, on the **Modify** group):

- Click a line, circle, point or dimension to choose it; `Shift`+click adds or takes back.
  Drag a box to choose everything wholly inside it.
- Double-click a dimension to change its value: the field opens on it, as with the
  **Dimension** tool. `Enter` sets it, `Esc` leaves it as it was.
- `Delete` (or **Delete** on the ribbon) removes what is chosen, with the dimensions and
  relations on it.
- Drag what is drawn to move it: a corner, a line end or a centre follows the cursor, a
  line held away from its ends moves whole, a circle's rim sets its radius. Dimensions
  hold while you drag, and the drag stops where one would break. `Esc` puts it back.
- With one line, point or circle chosen, the panel on the right shows where it is — a
  line's ends, a point's `x` and `y`, a circle's centre and diameter. Type exact values
  (or expressions) and apply: the rest follows.

An ellipse is dragged by its centre and a spline by any of its points. Arcs — of a circle
or of an ellipse — cannot be dragged or placed by typing yet.

## Editing tools {#modify}

| Tool | Key | What it does |
|---|---|---|
| **Trim** | `T` | click the stretch of a line, arc or circle to cut away between the entities crossing it — or the whole of it when nothing crosses; click a point to delete it |
| **Extend** | `E` | click near the end of a line or arc to lengthen it to the next entity in its way |
| **Offset** | `O` | click a line, arc or circle, then the side to offset to, type the distance and `Enter`: the whole chain it belongs to is copied — a frame inside a panel, the inside of a box. Ellipses and splines are not offset |
| **Fillet** | `F` | click near a corner where two lines meet, type the radius and `Enter`: the corner is rounded with a tangent arc |
| **Construction** | | click an entity to make it construction geometry — dashed, left out of the outline, still there to snap and dimension to — or back |
| **Mirror** | | click the line to mirror about (usually a construction centreline), click the entities to copy, then `Enter` |

## Worked example: a shelf bracket {#bracket}

1. **New sketch** on the **Front (XZ)** plane.
2. **Multi-line**: click `0,0`, `40,0`, `40,160`, `200,160`, `200,200`, `0,200`, then the
   first point again to close the outline.
3. **Dimension**: click the top line and type `220`. The outline grows about its middle.
4. **Fillet** (on the **Modify** group): click near the inside corner, type `60`, `Enter`.
5. **Finish sketch**, select the sketch in the tree, and **Extrude** it `18` (see
   [Features](features.md#extrude)).

![The shelf bracket's drawing: its outline with the rounded inside corner, 220 × 200 × 18 mm](docs/img/en/sketching-bracket.svg)

## Troubleshooting {#troubleshooting}

### A profile that is not closed {#profile-open}

An extrude, a cut or a pocket needs a closed outline. When it fails on its sketch, the
reason gives the place to look, in the sketch's own coordinates:

- *the profile is open at* a point: two ends there do not meet. Open the sketch and drag
  one end onto the other until it snaps, or draw the missing line.
- *edges meet at* a point: three lines or more meet at one corner. Trim the extra one.
- *the profile crosses itself*, or two outlines cross: trim the crossing lines so each
  outline is one loop.
- *a sketch line or arc has no length*: delete the tiny line left over from a double click.

Construction lines are left out of the outline, so a closed outline drawn partly in
construction lines is open.

### Dimensions that cannot all hold {#sketch-conflict}

*These dimensions cannot all hold at once* names the ones in conflict: two sizes that
disagree, or a dimension on something the others already fix. Delete or change one of
them. When a drag stops short, a dimension is holding what you drag; its name is in the
status bar.

## Related pages {#related}

- [Your first part](first-part.md): a sketch turned into a grooved cabinet side.
- [Features](features.md): what a sketch becomes.
- [Parameters](parameters.md): sizes that follow a named value.
