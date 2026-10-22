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

## Loft: run a solid through sections {#loft}

**Loft** runs a solid through two or more section sketches in turn: a chair's back leg from
a square foot to a round top, a waisted leg, a sculpted arm.

1. Draw each section as one closed outline, with no holes. Sections drawn on the same
   plane — a foot and a top both on the top plane — are fine: the loft stands each one off
   its plane by its offset.
2. Select the first section in the tree, then Ctrl-click the others in order.
3. **Shape › Loft**. The form lists each section (**Section 1**, **Section 2**…) with its offset along its sketch
   plane's normal, and one empty row to add another. A sketch can be a section twice: the
   same square at a leg's foot (offset 0) and its top (offset 600), with a round waist
   between.
4. Leave **Rail** at none to go straight from section to section, or choose a sketch
   holding one open run of lines, arcs and splines for the loft to follow — the spine of a
   bent arm, drawn on a plane across the sections.
5. The loft is smooth: one surface runs through all the sections. Tick **Ruled** for flat
   faces from each section to the next, the facets of a hand-shaped leg. A loft on a rail
   is always smooth.
6. Click **Loft**. The first loft makes the part's body; a later one joins it.

The sides are named by the first section's lines, so a fillet or a hole placed on them
follows an edit of the sections.

A loft can fail on sections that look fine: outlines that twist past each other, a rail
the sections do not sit on, a surface the geometry kernel cannot fit. The loft is then
marked failed with the reason — which section, and why — and the rest of the part still
builds. Try fewer sections, sections with the same number of corners, or **Ruled**.

In the shop, no fence or jig cuts a loft: the cut sheet and the tool list say it is carved
in 3D, on the CNC (a flat end mill to rough it, a ball nose to finish) or by hand. Select
the loft in the tree — or right-click it — and **Joinery › Print template 1:1** prints a
true-size template of each section, in the loft's order, each titled with where it stands
and crossed through its sketch's origin: draw a centreline down the blank, line every
template's cross up on it, and carve from one to the next.

## Bend: a bent lamination or a kerf bend {#bend}

**Bend** makes a piece bent along a curve: a chair's back rail, a curved apron, a rocker.
It is a named operation, not a sweep, because the shop has to be told how the piece is
bent.

1. Draw the curve in a sketch as one open run of lines, arcs and splines, end to end. Where
   two pieces meet they must be tangent — wood bends round a curve, not a corner — so join
   a line to an arc with a fillet or a tangent constraint.
2. Select the sketch in the tree. **Shape › Bend**.
3. The curve is one face of the piece. **Thickness** is across the bend, **Width** along the
   sketch plane's normal — the width the strips are ripped to. The wood lies on the curve's
   left as it was drawn; tick **Flip** to put it on the other side. Draw the curve you know:
   the inside of a back rail drawn round the seat, the outside of an apron along the
   carcass.
4. **Made by**:
   - **Lamination** glues thin plies over a form. The plies are worked out from the
     tightest bend: a ply bends to about 50 times its thickness, depending on the species,
     so a 150 mm bend takes plies of 3 mm or less. Tick **My own plies** when you have
     veneer of a set thickness, and give its **Ply thickness**.
   - **Kerf bend** saws kerfs across the inside face on the table saw, leaving a thin skin
     of wood, and bends the board until they close. Give the **Kerf** — the blade's width
     — and the **Skin left uncut**. A kerf bend bends one way only.
5. Click **Bend**. The first bend makes the part's body; a later one joins it.

The face drawn is named by the curve's lines and arcs, so a hole placed on it follows an
edit of the curve.

A bend fails, with the reason, when the curve has a corner (the message says where), when
the wood lies inside a bend tighter than it is thick, when the curve is straight or closed,
when a kerf bend's skin is as thick as the board, or when a kerf bend has to bend both ways.
The rest of the part still builds.

In the shop, the cut sheet says how the piece is made before anything else is done to it.
A lamination is given as its plies — how many, how thick, how wide and how long to cut
them, with 25 mm to trim at each end — and the bending form they are glued up in. A kerf
bend is given as its board, the kerfs' width and depth, and each run of kerfs: how many,
how far apart, and where they start and end along the board from the end the curve starts
at. Select the bend in the tree — or right-click it — and **Joinery › Print template 1:1**
prints the form at true size: both halves for a lamination, the inside one for a kerf
bend. Stack 18 mm MDF as wide as the piece plus a margin, bandsaw or rout each layer to
the template and flush-trim it to the first. Each half stands 6 mm off the piece for a
hardboard caul on each face. A lamination's form is drawn a little tighter than the curve
— about one over the plies squared — because a glue-up springs back that much once it
leaves the form.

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

## Edge profiles: run a router bit along an edge {#edge-profiles}

A roundover, a cove, a Roman ogee, a bead, a chamfer or a thumbnail is cut the way the
shop cuts it: a bit with a bearing run along the edge on the router table.

1. Pick the edge in the view.
2. **Shape › Edge profile**, or right-click the edge. Choose the **Bit** — **Roundover**,
   **Chamfer**, **Cove**, **Roman ogee**, **Bead** or **Thumbnail** — and its size as the
   bit is sold: a **Radius** for a roundover, cove, ogee or bead; a **Depth** and an angle
   for a chamfer bit (45 is the square break); a **Width** and a **Depth** for a thumbnail.
3. Click more edges to profile them too; **Edges** counts them. Click one again to leave
   it out.
4. The bearing rides the narrower of the two faces at each edge — a board's edge, not its
   face. Tick **Bearing on the other face (board turned over)** for an ogee, a bead or a
   thumbnail cut the other way up.
5. Click **Edge profile**.

Where two profiled edges meet at an outside corner the corner comes out mitred, as the
bearing leaves it; a round edge, a round table top or a rounded corner is followed all
the way round. Each edge is held by its two faces, as a fillet's is.

The cut sheet sets up the router table — "router table, 6 mm roundover bit, bearing —
4 edges, 1800 mm in all, 1 pass", in passes of about 6 mm for a big bit; the tool list
names the library's bit of that shape and size, or says it is missing; the drawing calls
it out, "R6 roundover"; and the quote prices the router table by the metre, under
File › Preferences › Costing. A profile deeper than the face the bearing rides, or on an
inside corner, fails alone and says why; the board keeps its square edge.

## Tapers and turnings: slim a leg toward its foot {#tapers-and-turnings}

A leg is made slimmer toward the floor in one of two ways, and woodCAM keeps each as the
shop does it, so the cut sheet can say how.

*A taper* is what the taper jig leaves on the table saw: each face taken in by a depth
at the foot and by nothing a length back from it, one pass a face.

1. Pick the leg's foot in the view: the flat end the taper runs out at.
2. **Shape › Taper**, or right-click the foot. The form lists the foot's sides, every one
   ticked. Leave the two inside faces ticked for a Shaker leg, the outside faces plumb;
   all four for a foot centred under the top; one for a splayed stile.
3. Type the jig's two numbers: **Length, back from the end** — where the taper starts,
   usually a little below the apron so the apron's shoulder bears on a square face — and
   **Depth at the end, each face**. A 45 mm leg tapered on its two inside faces to a 30 mm
   foot is 15 mm deep; on all four faces it is 7.5 mm. Both take a parameter or an
   expression.
4. Click **Taper**.

*A turning* is what the lathe leaves of a square blank: round to a profile for a length
from the foot, and square above — the pommel the aprons are tenoned into.

1. Pick the leg's foot in the view.
2. **Shape › Turning**, or right-click the foot. Write the profile as a story stick reads,
   each point a distance from the foot, then `Ø` and the diameter, the points separated by
   `;` — `0 Ø28; 435 Ø36; 500 Ø26; 545 Ø38; 580 Ø38`. Where your keyboard has no `Ø`,
   type `@`. The last point is where the square starts. The form opens on a turned leg
   scaled to the blank.
3. Click **Turning**.

The faces above a taper or a turning keep their names, so a mortise placed on a leg's
inside face still finds it. Click either in the tree to change its sizes or its profile;
a taper keeps the faces it was given — to taper others, delete it and add a new one.

The cut sheet sets them up after the joints are cut — "Taper1: taper jig, 2 faces, 15 mm
over 550 mm from the foot (1.6°)", "Turning1: lathe, turned 580 mm from the foot, Ø26 to
Ø38 mm" — the tool list asks for a table saw and taper jig, or a lathe, and the CNC plan
leaves both to the shop. A taper longer than the leg or so deep it leaves no wood, or a
profile out of order or longer than the blank, fails alone and says why; the leg stays
square.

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

- its row in the tree shows ⚠ and the reason, for example "a radius of 30 mm is too big
  to round this edge; the most that fits is 17.99 mm";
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

- *too big to round this edge; the most that fits is …*: the radius or distance does not
  fit the board. A 30 mm round on an 18 mm board cannot be made; the reason says the
  largest that can, so set the **Radius** to that or less.
- *it is probably wider than a face beside the edge*: the kernel refused even smaller
  sizes, so the size is not the trouble alone; try a smaller **Radius**, or blend the
  edges one at a time.

A size up to a millimetre over what fits — a 3/4" chamfer on a 3/4" board, which takes the
whole face beside the edge — is not a failure: it is cut at the most that fits, a
hundredth of a millimetre under at most, and the row says ⚠ with the size asked and the
size cut.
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
