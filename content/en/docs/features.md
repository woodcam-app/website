---
title: "Features"
weight: 4
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "Extrude, cut, revolve, fillet and chamfer, and what to do when a step fails."
source: "docs/user/en/features.md"
---
A feature is one step in the part's history: a sketch pushed into a board, a cut, a
rounded edge. The **Features** list on the left holds them in order, and woodCAM builds the
part by running them from the top. This page covers the general shaping features on the
**Shape** tab; the named woodworking cuts are on [Woodworking operations](operations.md).

## Extrude: make a board {#extrude}

1. Select a sketch in the tree (it needs a closed outline).
2. **Shape › Extrude** (`E`).
3. Set **Depth** — the board's thickness — and tick **Reverse direction** to grow it the
   other way from the sketch's plane. The preview shows the result as you type.
4. Click **Extrude**.

## Extruded cut: remove material {#cut}

**Extruded cut** (`X`) pushes a sketch drawn on a face into the part, removing wood.
**Through all** is ticked to start, for an outline cut clean out of the board; untick it
and set **Depth** for a recess.

An extruded cut has no woodworking name, so the cut sheet cannot say which tool makes it:
it lists it as work to do from the model. When the cut is a groove, a rabbet, a dado, a
pocket or a hole, use that command instead (see [Woodworking operations](operations.md)),
and the shop output will name the machine and its setting.

## Revolve: turn a profile {#revolve}

**Revolve** (`V`) turns a sketch about an axis, as a lathe does: a knob, a leg, a finial.
Draw half the profile against a line, then choose the **Axis** — a line of the sketch
(a construction centreline is offered first) or one of the part's axes lying in the
sketch's plane. **Angle** is 360 for a whole turn.

Turned work is not on the cut sheet yet: it is listed there as work to do from the model.

## Fillet and chamfer: round or break an edge {#edges}

1. Pick the edge in the view.
2. **Shape › Fillet** (`F`) rounds it to a **Radius**, as a roundover bit does.
   **Shape › Chamfer** (`C`) breaks it flat, set back a **Distance** across each face; tick
   **Two distances** for an uneven chamfer, the second measured **Across the second face**.
3. While the form is open, click more edges in the view to round or break them too; they
   light up blue, and **Edges** counts them. Click one again to leave it out.
4. Click **Fillet** or **Chamfer**.

To change the edges later, select the fillet or chamfer in the tree: click an edge to add
it, or click one of its rounds (or flats) to take that edge out, then **Apply**. **Revert**
puts the edges back as they were. The last edge cannot be taken out.

Each edge is held by the two faces it lies between, so it is still the same edge when an
earlier step changes the board's size. An edge that runs beside a face made by the fillet
itself, or by a step after it, cannot be added: it is not there yet where the fillet is
made.

![A shelf with its front edge rounded 6 mm and its back edge chamfered 3 mm](docs/img/en/features-edges.svg)

A fillet or a chamfer can fail on a perfectly good board: the radius may be wider than a
face beside the edge — a 30 mm round on an 18 mm board — and the geometry kernel cannot
make it. That is an expected outcome, handled as below.

## Change a feature {#edit}

Click a feature in the tree: its values fill the panel on the right, and its faces light
up in the view. Change them and click **Apply**; **Revert** puts back what it had. Apply
rebuilds that feature and everything after it, and nothing before it.

- **Suppress** on a row skips that feature on rebuild, without deleting it; **Restore**
  brings it back.
- Drag a row up or down to change the order, or select it and press `Alt ↑` / `Alt ↓`.
  A feature moved above one it needs is marked failed, saying why; moving it back mends it.
- `Ctrl Z` undoes any of these.

## When a feature fails {#failed}

A feature that cannot be built does not break the part. It is kept, marked failed, and
everything else is built without it:

- its row in the tree shows ⚠ and the reason, for example "OpenCascade could not round
  this edge with a radius of 30 mm; it is probably wider than a face beside the edge, so
  try a smaller one";
- the status bar says how many features failed, and which;
- the cut sheet and the drawing open with a warning naming it, so nobody cuts a board
  missing a step.

![A cut sheet opening with a warning: the fillet did not build](docs/img/en/features-failed-cut-sheet.svg)

To fix it, select the failed feature and change what the reason points at — here a
smaller radius — then **Apply**. If a step it depends on failed, fix that one first. A
feature you cannot fix yet can be suppressed while you work on the rest.

## Worked example: round a shelf's front edge {#example}

1. Draw a 400 × 250 rectangle on the Top plane and extrude it `18` (as in
   [Your first part](first-part.md)).
2. Pick the long top edge at the front. **Fillet**, **Radius** `6`, **Fillet**.
3. Pick the long top edge at the back. **Chamfer**, **Distance** `3`, **Chamfer**.
4. Try a **Radius** of `30` on the front edge instead: the fillet fails, the shelf stays,
   and the cut sheet warns. Set it back to `6` and **Apply**.

## Troubleshooting {#troubleshooting}

### A fillet or chamfer fails {#fillet-failed}

The geometry kernel cannot always round or break an edge, even on a sound board. The
row's reason says which case it is:

- *it is probably wider than a face beside the edge*: the radius or distance does not fit
  the board. A 30 mm round on an 18 mm board cannot be made; try a smaller **Radius**.
- *the two faces no longer meet at an edge*: an earlier change moved the faces the edge
  was picked between. Pick the edge again and make a new fillet, then delete the old one.
- *no edges*: the fillet came from an older file or lost its edge; pick one.

Two blends that meet at a corner can fail together where either alone would build: make
the larger one first, or make them a little smaller.

### An extrude or a cut fails {#extrude-failed}

- *the profile is open*, *crosses itself* or *encloses no area*: the sketch is the problem,
  not the extrude. See [A profile that is not closed](sketching.md#profile-open).
- *this cut does not reach the part*: the cut's sketch is off the board, or it is pushed
  the wrong way. Tick or untick **Reverse direction**, or move the sketch.
- *this cut removes the whole part*: the outline covers the board and the depth goes
  through it. Check the sketch and the **Depth**.

### A feature lost what it refers to {#reference-lost}

A feature holds on to the faces and features it was made from. When an earlier change
deletes one, moves it below, splits a face in two or cuts it away, the reason says so:

- *uses one that no longer exists* or *comes after it in the tree*: put back what was
  deleted (`Ctrl Z`), or drag the feature below the one it uses.
- *uses one that failed to build*: fix that one first; this one follows.
- *a later feature removed this face* or *split this face*: edit the feature and pick its
  face again.

## Related pages {#related}

- [Sketching](sketching.md): the outlines features are made from.
- [Woodworking operations](operations.md): grooves, rabbets, dados, pockets and holes.
- [Patterns and mirror](patterns.md): repeating a hole or a cut.
