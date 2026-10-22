---
title: "Woodworking operations"
weight: 5
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "Groove, rabbet, dado, pocket, circular groove, drill and line bore, and what each prints on the cut sheet."
source: "docs/user/en/operations.md"
---
The **Joinery** tab holds the cuts a shop makes, each under its own name: a groove is a
**Groove**, not a cut that happens to be groove-shaped. That name travels with it to the
cut sheet, the drawing and the G-code, which say which machine makes it and how to set it
up. This page takes them one at a time.

## Groove: a channel along the face {#groove}

For a back panel, a drawer bottom, a panel in a frame.

1. Pick the flat face to cut into.
2. **Joinery › Groove** (`G`).
3. **Fence against**: the edge face the router fence runs on. Each face is listed with the
   way it looks — "facing +Y" is the back edge of a board lying on the Top plane.
4. **From the fence** (the fence's distance to the near wall), **Width** (the bit) and
   **Depth** (the plunge).
5. Tick **Stopped** for a groove that does not run out, and set **Stop short of start**
   and **Stop short of end**.

On the cut sheet: "router, 6 mm straight bit, 8 mm deep, fence 12 mm from the bit, against
the edge opposite the marked one". [Your first part](first-part.md#groove) cuts one step by
step.

## Rabbet: a step along an edge {#rabbet}

For a back set flush into the carcass, or the lip of a lid. Pick the face, then
**Joinery › Rabbet** (`R`), choose the edge under **Along the edge with**, and set
**Width** (into this face from the edge) and **Depth** (down the edge face). It can be
**Stopped** like a groove. It is printed as a router setup, as a groove is.
[Examples](examples.md#rabbet) shows a rabbeted side.

## Dado: a housing across the grain {#dado}

For a fixed shelf let into a side.

1. Pick the flat face.
2. **Joinery › Dado** (`D`).
3. **Fence against**: only the faces that run the dado across the grain are offered — for a
   side, its ends.
4. **From the fence** is where the shelf sits, **Width** is the shelf's thickness,
   **Depth** is how far it is let in.

A dado is printed as a table-saw setup, not a router one:

![A cabinet side's cut sheet: a dado 18 mm wide and 6 mm deep, 300 mm from the marked end, set up on the table saw](docs/img/en/operations-dado-cut-sheet.svg)

## Pocket: a recess to a flat floor {#pocket}

For a hinge plate, an inlay, a finger pull.

1. Draw the outline in a sketch on the face — a rectangle or a circle.
2. Select that sketch in the tree, then **Joinery › Pocket** (`P`).
3. **Depth**, and **Round the corners** with the **Corner radius** the bit leaves (untick it
   for corners you will chop square).

The cut sheet places a rectangular or round pocket from the marks and names the bit: the
one whose radius the corners were given, or a straight bit and a chisel for square
corners.

## V-carve: lettering carved true {#v-carve}

For a sign, a name on a chest, a maker's mark: letters cut with a V-bit, as deep as they are
wide, their walls sloping and their corners sharp as a carver's chisel leaves them.

1. Set the words with the sketch's [Text](sketching.md#text) tool on the face — or draw any
   closed shape.
2. Select that sketch in the tree, then **Joinery › V-carve**.
3. **V-bit angle (degrees)**: 60° and 90° are what lettering is cut with; your tool library
   needs a V-bit of that angle. **Deepest the bit goes**: wider parts of a letter get a flat
   floor at this depth. **Floor-clearing bit, up to**: the widest straight or spiral bit the
   CNC plan may clear those floors with.

The CNC plan runs the V-bit's point down the middle of each stroke, deeper where the stroke
is wider, up to the face at every outside corner and swept round every inside one. Where a
letter is wider than the bit's cone at the deepest, the clearing bit takes out the flat
floor first and the V-bit finishes its walls and the corners the round bit cannot reach.
The G-code goes through the same posts, the tool list names both bits, and
[Simulate](simulation.md) checks the cut against the true carve.

A V-carve leaves the model's solid as it is — the letters are drawn on the face — and the
cut sheet sends it to the CNC. With no V-bit of the angle in the library the plan lists the
carve as unmachinable rather than cutting it with another bit.

## Relief: a picture or a mesh carved {#relief}

For a carved panel, a rose on a box lid, a medallion: a picture or a 3D model carved into
the face as a surface of heights, roughed out and then finished smooth on the CNC.

1. In a sketch on the face, draw where the relief goes — a rectangle in the picture's
   proportions, or any closed shape to frame it (an oval, an arch).
2. Select that sketch in the tree, then **Joinery › Relief**, and choose the source: a
   picture (PNG, JPEG, any picture the window shows) or an STL mesh.
3. **Depth**: the deepest the relief goes. In a picture, white is at the face and black at
   this depth, grays between; tick **Inverted: dark is high** for a picture of something
   dark on a light ground. A mesh is seen from above: its highest point at the face, its
   lowest at the depth, and the floor at the depth wherever the mesh is not.
4. **Roughing bit, up to**: the widest flat end mill (straight or spiral) the plan may rough
   with. **Ball nose, up to**: the widest ball-nose bit it may finish with. **Stepover**:
   how far apart the ball's passes are — a tenth of its width leaves ridges you sand off in
   a minute. **Raster angle**: the passes' direction from the sketch's X; along the grain
   finishes cleanest.

The relief is stretched to the box round the sketch's shapes and carved only inside them.
The CNC plan roughs it first in levels of the end mill's step-down, leaving the plan's
finishing allowance, ramping into each level rather than plunging; then the ball nose runs
its passes over the whole surface, lifting over what it need not cut. Neither bit goes
below the surface anywhere. The G-code goes through every post, the tool list names both
bits, and [Simulate](simulation.md) checks the cut against the heights: the ridges between
the ball's passes, and hollows narrower than the ball can reach into, are not counted as
wood left.

The picture is kept in the part file as its heights, so the part opens without it; the
model's solid is left as it is and the cut sheet sends the relief to the CNC. The tool
library starts with a 3 mm ball nose; with none, the plan lists the relief as unmachinable
rather than finishing it with another bit. To carve another picture, add another relief.

## Circular groove: a ring on a trammel {#circular-groove}

For a turntable, a round inlay, a lazy Susan's track.

1. In a sketch on the face, place a **Point** at the centre (or draw a circle round it).
2. Select the sketch, then **Joinery › Circular groove** (`O`).
3. **Radius** is to the middle of the channel — what a trammel is set to — then **Width**
   and **Depth**. With several points or circles, **About** chooses the centre.
4. Click **Rout**.

![A panel with a routed pocket and a circular groove, in three views](docs/img/en/operations-router.svg)

The cut sheet does not place circular grooves yet: it lists them to rout on a trammel from
the model.

## Drill: a hole at a point {#drill}

1. In a sketch on the face, place a **Point** where each hole goes. To put it exactly,
   choose it with **Select** and type its `x` and `y` in the panel, or dimension it from
   an edge.
2. Select the sketch, then **Joinery › Drill** (`H`).
3. **At**, when the sketch has several points: **Every point** (the default) drills them
   all — the tree gets the hole at the first point and a
   [pattern at points](patterns.md) copying it to the rest, so a point you draw later is
   drilled too and a construction point is not. Or pick one **Point** to drill only that.
4. **Diameter**, **Through** or a **Depth**, and the **Bit**: **Brad point**, **Twist**,
   **Forstner**, **Auger** or **Hole saw**.
5. **Head**, for a screw or bolt head to sit in: **Counterbore** — a **Head diameter** and
   a **Counterbore depth**, measured from the face — or **Countersink** — a **Head
   diameter** and a **Countersink angle**, 90° for metric screws, 82° for imperial. The
   hole's own **Diameter** is then the pilot's, and its **Depth** still runs from the face.
6. **Drill point**, on a blind hole: the cone a twist bit leaves at the bottom, at its
   **Point angle** (118° for a twist drill). The depth is to the shoulder where the point
   starts, as you set a depth stop.

A head is drilled with a second bit after the hole, as at the bench: the pilot drill, then
a Forstner or counterbore bit for a counterbore, a countersink bit for a countersink. The
tool list gives each bit its own line, the [drilling guide](drilling-guide.md) drills every
hole of a face before it gives them their heads, the cut sheet says "then counterbore ⌀10
mm, 6 mm deep" under the hole, and the G-code cuts the head after the hole. Add a
**Countersink bit** to your tool library, with its angle, for the shop to find one.

The cut sheet measures every hole from the marked end and the marked edge, and counts
identical holes together:

![A rail's cut sheet: two 8 mm holes, 32 mm and 568 mm from the marked end, 50 mm from the marked edge](docs/img/en/operations-holes-cut-sheet.svg)

Drilling straight onto a picked face, without a point, is not available yet.

## Line bore: shelf-pin rows {#line-bore}

For adjustable shelves, System 32. Pick the inside face of a side, then
**Joinery › Line bore**. It starts with the usual setting: **Rows** front and back,
**Setback** 37 mm from the **Front edge**, 5 mm holes 12 mm deep every 32 mm (**Pitch**),
the **First hole from start** and the **Last hole from end** 37 mm in. **Rows** can also be
front only, or two or three rows each set; **Rows end** can be **As many as fit** or
**After a number of holes**.

The cut sheet prints it as the jig's setting — "2 rows × 18 holes Ø5×12 mm at 32 mm" —
not as thirty-six holes. [Examples](examples.md#shelf-pins) shows a line-bored side.

## Thread: a tapped hole or a threaded dowel {#thread}

A thread is named, not modelled: the solid keeps its tap-drill bore or its plain dowel, and
the thread is drawn dashed over it, at the major diameter of a tapped hole or the root of a
cut one, the way other CAD programs draw a cosmetic thread.

- *A tapped hole*: in the **Drill** form, tick **Tapped**. **Diameter** is then the tap
  drill: 5 mm for M6×1.
- *A thread on a bore or a dowel*: pick its round face, then **Joinery › Thread**. Whether
  it is tapped or cut is the face's own: a bore is tapped, a dowel is cut with a die or a
  thread box. The form opens on the standard size the face takes.

**Thread** is a standard size, ISO metric coarse M3 to M20 or UNC #6 to 3/4, or **Other
size**, for a wooden screw: type its **Thread diameter** and **Pitch**. **Threaded full
length**, or a **Thread length** from where the thread starts. That is the face the hole is
drilled from, or for a thread feature the top of the face. **Start at the other end** turns
it round. **Hand** is right unless told otherwise.

A thread that does not fit fails alone. That is a size its face is not between the root
and the major diameter of, a pitch too coarse for its diameter, or a thread longer than its
hole or dowel. A pattern of tapped holes is tapped holes.

**Model the thread** cuts the real thread into the solid as well, for a part you will 3D
print or send to another program: the ISO 60° profile, wound the thread's way and stopped
square at its length. The viewport shows it; the drawing, the cut sheet and the shop
output still show the named thread, and picking the thread picks the bore or the dowel it
is on, and [File › Export STEP… or STL…](import.md#export) writes it cut. A modelled thread takes a few seconds to cut each time the part changes, so leave
it off until you need it. One the program cannot model is still a named thread, and its
row in the tree says *the thread could not be modelled* and why.

## Change or repeat an operation {#edit}

Select the operation in the tree to change its values and **Apply**: it is cut again on
the same face, from the same fence. **Linear pattern**, **Circular pattern** and **Mirror**
repeat a hole or any of these cuts, each copy listed on the cut sheet as the operation it
is — see [Patterns and mirror](patterns.md).

A cut that does not fit — too wide for the face, set out past the far edge — is kept and
marked failed with the reason, as any feature is ([When a feature fails](features.md#failed)).

## Troubleshooting {#troubleshooting}

A named operation that cannot be cut is marked failed in the tree, with its reason, and
the rest of the part is built without it. The common reasons:

- *misses the part*: the operation is set out off the board, or on a face the board no
  longer has. Check its face, its fence and its offsets.
- *deeper than the stock*: a blind cut or hole is as deep as the board is thick, or
  deeper. Make it shallower, or make it go through.
- *off the face* or *wider than the face*: the groove, the row or the pocket runs past
  an edge of the face it is cut into. Change the offset, the width or the count.
- *the fence face has to be square*: the face the operation is set out from no longer
  stands square to the face it is cut into. Edit it and choose another fence.
- *is cut between* or *too coarse*: the thread is the wrong size for its hole or dowel.
  Choose the size the face takes, or drill the tap drill the thread asks for.
- *there is no body to drill into yet*: the hole comes before the extrude that makes the
  board. Drag it below the extrude.
- *the thread could not be modelled*: the named thread stands, only its modelled helix is
  missing. *took nothing out* means the bore is already as wide as the thread, so there is
  nothing to cut; drill the tap drill. *turns* means the thread is too long for its pitch
  to model.

To mend it, select the operation, change what the reason names and **Apply**.

## Related pages {#related}

- [Features](features.md): extrude, cut, revolve, fillet and chamfer.
- [Joinery](joinery.md): dowels, mortises, biscuits, dovetails and hardware, cut in both
  parts of a joint.
- [Edge banding](edge-banding.md): banded edges and the size to saw.
- [CNC: tools and G-code](cnc.md#not-machined): which operations the CNC programs cut.
