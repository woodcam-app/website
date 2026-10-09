---
title: "Files from other CAD programs"
weight: 8
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "STEP parts and assemblies opened, drilled and saved as woodCAM files, SolidWorks files brought in as STEP, and a part exported as STEP or STL."
source: "docs/user/en/import.md"
---
A hinge from a manufacturer's catalogue, a cabinet drawn in another program, a part a
client sent: woodCAM opens them as STEP files (`.step`, `.stp`), the exchange format every
CAD program writes. The exact solid comes in — a hole is a cylinder, not a polygon — so
you can drill it, groove it, sketch on it and mate it like a part you drew yourself.

A flat drawing — a profile from a supplier, a template traced in another program, a
part's outline from a laser cutter's file — comes in as a DXF file, into a sketch, where
you extrude it, cut it or pocket it like anything you drew ([Import a DXF drawing](#dxf)).

## Open a STEP file {#open}

**File › Open part…** opens a STEP file as well as a woodCAM file, and
**File › Import STEP…** shows STEP files alone. **Import STEP…** is on the welcome screen
too, and in the assembly window's **File** menu.

What the file becomes depends on what it holds:

- *One solid* opens as a part, in place of the part on screen. Its first feature is an
  **Imported solid**, the body as the file had it. Everything you add after it builds on
  that body: holes, grooves, rabbets, pockets, a sketch on one of its faces.
- *Several solids* open as an assembly, in place of the assembly on screen: one part for
  each solid the file defines, and an instance at each place the file puts one. Two sides
  of the same size that the file draws as one part placed twice are one part here too, so
  a change to it reaches both. Parts and instances keep the names the file gives them.

woodCAM asks before it replaces a part or an assembly with unsaved changes, and only once
it has read the file and knows which of the two it replaces.

A large file takes a few seconds. A panel says how far the import has got; **Cancel**
stops it, and nothing on screen changes.

The imported part or assembly is not saved anywhere yet. **Save part** or
**Save assembly** asks where, and writes a woodCAM file that keeps the imported solids
inside it: the STEP file is no longer needed.

## Add the parts of a STEP file to an assembly {#add}

In the assembly window, **Assemble › Parts from STEP…** adds every part of a STEP file to
the assembly on screen, each where the file puts it, in one undo step. Use it to bring a
drawer slide or a hinge into a cabinet, then place it with mates.

## Recognise the woodwork in an imported board {#recognise}

A STEP file holds the shape of a part and nothing of how it was made: to woodCAM, a hole in
an imported board is a round face, not a drilling. The cut sheet says so — it lists the
imported solid as work it cannot describe — and the CNC has nothing to cut.
**Shape › Recognise woodwork** (also on the right-click menu of an imported part) reads the
solid back into the operations a woodworker would have used, and shows what it found:

- *The board.* Its length, width and thickness, and the stock in your catalog of that
  thickness. A solid that is not a board — a turned leg, an L-shaped bracket, a hinge —
  is said to be one, with why, and nothing is proposed.
- *Recognised.* Each hole (its diameter, depth or through, and the face it is drilled
  from — a blind hole ending in the cone of a drill point, as most CAD programs draw one,
  is a hole too, its depth to the shoulder where the point starts and the point's angle
  shown beside it; a counterbore or a countersink at its mouth is named too, with its
  size, and accepted as the hole's head), groove, dado, rabbet (width, depth, the fence it is set from, through or stopped)
  and rectangular pocket, with the faces of the solid it accounts for, and each
  **cut-out**: a shape cut right through the board, its walls square to the faces —
  rectangle, circle wider than 50 mm, rounded corners, any outline of lines and arcs.
  Accepted, it becomes a **Cut-out** feature, which the cut sheet tells the shop to cut
  with a router's profile pass or a jigsaw. Inside corners a router bit cannot follow
  are flagged in the dialog and on the cut sheet, never refused: a sharp corner is
  squared with a chisel or cut with a jigsaw, and a tight curve takes a bit no wider
  than twice its radius.
- *Kept as imported geometry.* Anything else — a face at an angle (a cut-out with drafted
  walls among them), a bore of three steps, a notch cut in from the board's edge — listed
  by its faces and why. It is never lost: it
  stays in the solid exactly as it came, and the cut sheet still names it.

Untick what you would rather keep as it is, choose the **Grain** (**Along the length**, the
usual, or **Along the width**), and press **Accept selected**. Each accepted operation
becomes a feature of its own after the **Imported solid** — a **Hole**, a **Groove**, a
**Dado**, a **Rabbet**, a **Pocket** — so it is on the cut sheet, the tool list, the
G-code and the DXF like one you drew, and you can edit it. **Keep as imported** closes the
dialog and changes nothing.

Before anything changes, woodCAM checks that the new features make exactly the solid the
file had. An operation woodCAM's own features cannot reproduce — a groove that runs to the
end of its face where the imported one crosses other work, for instance — stays imported
geometry, and the dialog says which and why. Accepting is one step: **Undo** puts the
imported solid back as it came.

Recognise woodwork works on an imported part before anything is added to it: once the
part has features of its own, their faces are theirs to name, and the dialog says so.
Only a board square to the part's axes is read, because the shop output measures along
them.

## What comes in, and what does not {#what}

- *Units.* The file says which unit it is drawn in, and woodCAM converts it: a board
  drawn in inches comes in at its size in millimetres. The status bar says when a file was
  not in millimetres, and when a part is far larger or smaller than furniture, which
  usually means the file declares the wrong unit.
- *Surfaces.* Only closed solids become parts. Surfaces that never close into a solid
  have no volume to cut, so they are left out, and the status bar says how many.
- *Damaged files.* A file with a damaged entity is refused with the entity's number, so
  whoever sent it can export it again. woodCAM never half-reads such a file.
- *Material.* Every imported part is made of the wood the Preferences give new parts;
  change it in the Properties panel.
- *Shop output.* An imported solid is the blank: the cut list measures it and the cut
  sheet lists what you cut into it, but it has no outline for a CNC profile. Holes and
  channels the file drew are named once you [recognise them](#recognise); until then the
  cut sheet warns that the solid holds work it cannot describe.

If the imported solid of a saved part is missing or damaged, the part still opens: the
**Imported solid** is marked failed and says why, and everything else stays.

## Import a DXF drawing into a sketch {#dxf}

**File › Import DXF…**, or **Import DXF** on the **Sketch** tab, brings a DXF drawing into
a sketch: its lines, arcs, circles, polylines (their rounded corners too), ellipses,
splines and points, with blocks exploded where the drawing places them. Pick the file,
and a form asks four things before anything comes in:

- *Where it goes.* With a sketch open, into that sketch. Otherwise into a new sketch on the
  **Plane** you choose — or on the face picked in the view, offered first when there is
  one, as **New sketch** offers it.
- *The unit.* A DXF file says which unit it was drawn in, and woodCAM converts it: a
  drawing in inches comes in at its size in millimetres. A file that does not say asks
  **Drawn in**, millimetres first; choose the unit it was drawn in, since a guess would
  make the part 25.4 times too big or too small.
- *Where it lands.* **On the sketch origin** puts the drawing's own origin there, or its
  lower-left corner, or its centre: a drawing made far from its origin, in a building's
  coordinates, comes in on the part with either of the last two. **Then move X** and
  **Then move Y** shift it from there, in the document's units or by a parameter's name.
- *Its layers.* Each layer with something on it is listed with how many entities it
  holds, set to **Import**. Choose **As construction** for centre lines and guides, which
  you can snap and dimension to but which never become part of a profile, or **Skip** for
  what you do not want at all.

The form also says what the file holds that a sketch cannot: text, dimensions, hatching
and other annotations are left out and counted by their DXF name, and so is anything
drawn in paper space — a sheet's border, its title block.

**Import** adds everything in one undo step and opens the sketch, so you see what came in.

### Ends that do not quite meet {#dxf-gaps}

Drawings rarely close exactly: a file written with six decimals, or traced, leaves two
lines meant to share a corner a few thousandths of a millimetre apart, and a profile that
is not closed cannot be extruded. So the import heals the drawing as it comes in:

- Ends within 0.01 mm of each other are joined. A line or a spline moves its end; an arc
  is made again through its new ends and its middle; an arc of an ellipse keeps its end,
  and the others move onto it.
- A line left with no length, and a shape drawn twice on the same spot, are left out.
- An arc that goes almost all the way round is taken as the circle it was meant to be, and
  a spline that comes back to its start as a closed one.

A gap wider than 0.01 mm is never closed for you — it may be meant. The status bar says
how many are left and where the widest is, and each open end is ringed in red in the
sketch. Close a gap with **Extend**, or by dragging one end onto the other; its ring goes
as soon as it is closed.

An entity the file describes badly — a radius that is not a number, a spline whose knots
do not add up — is left out, named with why, and the rest of the drawing comes in. A
spline given only by its control points is rebuilt through points on it, and the status
bar says how closely it follows the original. A binary DXF cannot be read: save it from
the program that made it as an ASCII DXF.

## Export a part as STEP or STL {#export}

In the part window, **File › Export STEP…** writes the part as a STEP file (AP214, in
millimetres) for another CAD program, under the part's name. **File › Export STL…** writes
it as a fine mesh for a 3D-printing slicer; the status bar says how many triangles went
into it. Both ask where to save, and a failed export leaves an earlier file of the same
name as it was.

Both write the solid as the viewport shows it: a thread set to
[Model the thread](operations.md#thread) goes in cut, the others as their plain bore or
dowel. A part with no solid yet — an empty part, or one whose first feature failed — has
nothing to export, and the status bar says so.

## Bringing in SolidWorks and other CAD files {#solidworks}

woodCAM cannot open SolidWorks files (`.sldprt`, `.sldasm`, `.slddrw`) directly.
SolidWorks keeps them in its own closed format, which no program but SolidWorks reads.
Bring them in as STEP instead: nothing is lost, since STEP carries the exact solid.

If you open or drop a SolidWorks file anyway, woodCAM recognises it — by its name, or by
its first bytes when it has been renamed — and says how to export it. Its
**Open a STEP file…** button opens the file dialog on the same folder, showing STEP files,
for when the export is done.

To export from SolidWorks:

1. Open the part or the assembly in SolidWorks.
2. Choose *File › Save As*, and set the type to *STEP AP214 (\*.step)* or *STEP AP242*.
3. For an assembly, save the whole assembly as one STEP file, not each part on its own:
   the parts, their names and where each sits come across, and woodCAM opens it as an
   assembly.
4. Open the STEP file in woodCAM ([Open a STEP file](#open)).

A SolidWorks drawing (`.slddrw`) holds views of a part, not the part: open the part or
assembly it draws, and export that.

Without SolidWorks, ask whoever sent the file for a STEP export; hardware makers usually
publish STEP beside their SolidWorks downloads. The free eDrawings Viewer shows SolidWorks
files but cannot save them as STEP.

Other CAD programs write STEP the same way:

- *Fusion*: *File › Export…*, type *STEP*.
- *Onshape*: right-click the Part Studio or Assembly tab, *Export…*, format *STEP*.
- *FreeCAD*: select the bodies, *File › Export…*, type *STEP*.
- *Inventor*: *File › Export › CAD Format*, type *STEP*.

A file saved in another program's own format — Inventor and Solid Edge write files like
SolidWorks' older ones — is answered the same way: export it as STEP from that program.
