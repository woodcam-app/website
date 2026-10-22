---
title: "Assemblies"
weight: 15
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Placing parts, mates, moving parts, the exploded view and the interference check."
source: "docs/user/en/assemblies.md"
---
A part is one board. An assembly is the piece of furniture: the boards placed where they
go, held against each other by mates, joined by joints and fitted with hardware. It is its
own window and its own file, and it is where the bill of materials, the assembly drawing
and the assembly guide come from.

## The assembly window {#window}

![The assembly window on the sample carcass: instances and steps on the left, the ribbon above](docs/img/en/assemblies-window.png)

- **Instances**, on the left, lists every part placed. Two shelves cut from one part are
  two instances of it, counted once on the cut list with a quantity of two. Click a row, or
  the part in the view, to pick it.
- **Assembly steps**, under it, is the order the boards go together, worked out from the
  mates (see [Assembly steps](#steps)).
- The ribbon has two tabs: **Assemble** (place, mate, join, fit hardware, inspect) and
  **Shop** (the shop output, see [Shop output](shop.md)).
- **File › Back to the part** returns to the part window as you left it. **File › New part**
  and **File › Open part…** start or open a part there instead, asking first if the part
  it held has unsaved changes; the assembly stays open, ready for **Add part…** once the
  part is saved.

## Place parts {#place}

- From a part, **Assemble › Add to assembly** starts an assembly with that part placed in
  it.
- **File › New assembly** starts an empty one. **File › New cabinet…** builds a whole
  carcass from its sizes: see [The cabinet generator](cabinet.md).
- In the assembly window, **Add part…** (`I`) places a part from a `.wcam` file. The assembly
  keeps a reference to the file, so it follows the part each time you save that file.
- **Add open part** places a copy of the part in the part window, stored inside the
  assembly. The copy is the part as it stood when you added it: later edits in the part
  window do not reach it.
- **Add assembly…** places a whole assembly from a `.wcasm` file, such as a drawer in a
  chest, moved and mated as one: see [Sub-assemblies](sub-assemblies.md).

A part added beside others follows the pointer, and so does a sub-assembly, all its parts
as one. It rests on the face under it — on top
of a shelf, under a top, against a side — or on the floor where there is none, centred on
the pointer to the millimetre. `R`, or `Shift` and the wheel, turns it a quarter turn.
Click to set it down: **Move part** then opens on it for the last millimetres. The view
still turns and zooms while the part follows. `Esc` leaves it beside the assembly, where
it was put.

An instance marked 📌 in the list is *fixed* (grounded): it stays where it is, and the
mates move the others to it. The first part you place is fixed; the ones after it are
*moveable* (▭). Click the mark to switch an instance between fixed and moveable — it is
an edit you can undo, and nothing moves until the next mate or **Solve**. The cabinet
generator fixes its left side. With nothing fixed, the mates hold still the first
instance a mate touches.

## Move a part {#move}

**Move part** (`W`, or a right-click on the part) slides the picked instance along X, Y or Z, or turns it about them. Drag an
arrow to slide, a ring to turn — the pointer need only come near one; of two in reach, the nearer is taken — in 1 mm and 15° steps, `Shift` for free — or type the
amounts and press `Enter`. While you drag, a small tip beside the pointer reads how far
the part has gone, or how many degrees it has turned. `Esc` puts it back. A move goes on the undo history like any
other edit. A fixed instance is not moved: the status bar says so.

Moving by hand is for a first rough placing. Mates are what keep parts where they belong
when a size changes.

## Copy a part {#copy}

Pick an instance and press `Ctrl C`, then `Ctrl V` to place a copy of it; each `Ctrl V`
places another. **Duplicate** (on the Assemble tab beside Move part, or a right-click)
copies the picked instance at once. Four legs are one leg placed four times.

- The copy is the same part, not a new one: the cut list counts it with the original, and
  an edit of the part changes every copy.
- It is set down beside the original along X, turned as the original is, and ghosted if
  the original is. It is picked, ready for **Move part** or a mate.
- Its mates and joints are not copied, and it is moveable even when the original is
  fixed: mate it where it belongs, or paste it with its mates (below).
- Copy and paste work within one assembly. What `Ctrl C` holds is forgotten when another
  assembly is opened, and nothing goes to the system clipboard.

A paste is one edit: one undo takes the copy away.

## Copy with mates {#paste-mates}

A second shelf on its own pair of cleats is mated as the first one is, only to other
cleats. **Copy with mates** places the copy with the original's mates, asking for each
one what the copy is to be mated to. Copy the instance with `Ctrl C` and press
`Ctrl Shift V`, or pick it and choose **Copy with mates** (on the Assemble tab beside
Duplicate, on a right-click, or in `Ctrl K`). `Ctrl V` still pastes without the mates.

A window over the view goes through the original's mates one at a time. Each shows the
mate's name and kind, the side the copy takes over (the same face, edge or corner of the
same part, named as it is on the original, which is picked in the view) and what the
original is mated to. Both sides of the mate shown are lit in the view, as when the mate
is picked in the mates list, so you can see which faces those names are. For each mate:

- Pick what the copy is mated to in the view, as for a new mate: a face, an edge, a
  corner, a hole's axis, or an origin with **Show origins** ticked. A part with a pick on
  it is drawn see-through, so the face behind it can be picked. Pick again to change it.
- **Same as original** keeps the original's other side: two shelves on one cleat.
- **Skip this mate** leaves it behind: the copy has no such mate.

**Back** and **Next** go between the mates; a right-click in the view is **Next**. **Finish**, once every mate has an answer,
places the copy with its mates and solves, so it moves into place; the status line says
what the solve did. **Cancel**, the ✕ or `Esc` leave no copy at all.

- Each mate keeps its kind, distance, faces' direction and glue. Its name is the
  original's with a number, "Shelf on left cleat 2", so the mates list never shows two of
  one name.
- A side that cannot carry the mate's kind, such as a round face for a coincident mate,
  is refused when you finish: the window goes back to that mate to pick it again, and
  nothing is placed.
- Mates that cannot all hold are kept with the copy and named, as when a mate is added:
  nothing moves, and you fix or delete the mate at fault.
- An instance with no mates is pasted at once, as by `Ctrl V`.

The copy, its mates and the solve are one edit: one undo takes them all away.

## Delete a part {#delete}

Pick an instance and press `Delete` or `Backspace`, or choose **Delete** (on the Assemble
tab beside Copy with mates, on a right-click, or in `Ctrl K`).

- Its mates go with it, and the joints those mates carry, and the hardware fitted on it or
  reaching it, such as a hinge between a door and the side it hangs on. The other parts
  stay where they are.
- An instance that takes nothing with it goes at once. One that does asks first, naming
  each mate, joint and fitting that would go; **Cancel** or `Esc` keep everything.
- The last copy of a part takes the part out of the assembly, so the cut list and the
  file no longer carry it. A part file on disk is never deleted.

A delete is one edit: one undo brings back the part with its mates, joints and hardware.

## Edit a part {#edit}

**Open part**, on a part's right-click menu (in the view or on its row), shows the part
that instance copies in the part window, to change it there. **File › Back to the
assembly** returns. Every instance of the part follows the edit; a mate whose face the
edit took away is marked failed on its own row.

- A part from a `.wcam` file opens as that file. **Save part** writes the file, and the
  assembly shows the part as saved.
- A part stored inside the assembly — every part of a generated cabinet, or one placed with
  **Add open part** — has no file. **Save part** writes it back into the assembly, which then
  has unsaved changes: save the assembly to keep them. `Ctrl Z` in the assembly window takes
  the edit back. **Save part as…** writes a file instead and leaves the assembly as it was.

## Mates {#mates}

A mate says how one face of one instance sits against a face of another: a shelf's end on
a side, a back against a rabbet's shoulder.

1. Click **Mates**, or press `A`. The **New mate** window opens over the view; drag it by its title if
   it hides a face you need. `Esc` closes it.
2. Click the **First face** in the view, then the **Second face**. Either can be an edge
   or a corner instead: while the window is open, an edge under the pointer lights up,
   and a click near it takes the edge rather than the face; a corner shows as a dot, and
   near one a click takes the corner before its edges. A part with a pick on it turns
   see-through, and a click passes through it, so a face behind it can be picked; it turns
   solid again when its pick is cleared (✕) or the window closes.
3. Choose the **Kind**. The list offers only the kinds these two can take.
4. **Faces**: **Facing each other** (a shelf end against a side) or **Facing the same
   way** (two fronts flush). It starts as the two faces point now. An edge or a corner has
   no side to face, so this is greyed out when one is picked.
5. For a **Distance** mate, type the gap. It is kept on the side the second face is on
   now — an overall width between two outer faces works either way round; tick **Other
   side** to hold it across the first face instead. Optionally give it a **Name**, then
   click **Add mate**. The window stays open with its picks cleared and the same kind, so
   the next mate is two clicks away; **Close** or `Esc` when you are done.

As soon as the two picks and the kind make a mate, the view shows it done: the moveable
part is drawn where **Add mate** will leave it, and follows each change — another kind,
the other side, the distance as you type it. The window says when the mate could not hold
with the others; the parts then stay where they are. The ✕ beside a pick takes it back,
and the parts return, as they do on **Close** or `Esc`. Nothing is changed until
**Add mate**.

| Kind | For |
|---|---|
| Coincident | two faces touching, or flush: the everyday mate, and the one a joint needs |
| Concentric | a dowel in its hole, two holes in line |
| Parallel, Perpendicular | faces kept square or in line without touching |
| Tangent | a round face against a flat one |
| Distance | two faces a set gap apart |
| Weld | two metal parts welded face to face, for good; **Leg size** is the bead's, 4 mm if left empty |

Weld is offered only between two flat faces of parts made of metal. The window warns when the two metals do not weld together with ordinary filler, steel to aluminium say, and the mate's row says so too; the weld is still made. Every steel, mild, galvanised or stainless, welds to every other.

An edge takes coincident, concentric, parallel and perpendicular mates. A straight edge
counts as its line, and a round one, such as a hole's rim, as its circle's axis. Mated to a
face, coincident lays the edge in the face's plane, or a rim flat on it. Two edges
coincident lie on one line. Concentric puts a rim on a dowel's axis. Distance and tangent
need a face on both sides. An edge a joint cut, such as a mortise's lip, cannot be picked.
Pick the part's own edge next to it.

A corner, where three faces meet, counts as a point. Coincident puts it on another corner,
in a face's plane or on a straight edge's line. Distance holds it a set gap off a flat face.
Concentric puts it on a hole's or a dowel's axis. Parallel, perpendicular and tangent need
a direction, which a point does not have. A corner a joint made, such as a tenon's
shoulder, cannot be picked.

A hole's or a dowel's axis can be a side too. While the window is open, pointing at a round
face draws its axis as a dashed line, which stays until another round face is pointed at;
click the line to take the axis rather than the face. An axis counts as a straight edge:
coincident lays it in a face or in line with an edge or another axis, parallel stands it
square to a face, perpendicular lays it along one.

For a part with no face worth mating, such as a turned leg or an imported fitting, tick
**Show origins** in the window. The part under the pointer, and each part holding a pick,
shows its own origin: the XY, XZ and YZ planes as small tinted squares, the X, Y and Z axes
as lines and the origin as a dot. Click one to use it as a side. A plane counts as a flat
face, an axis as a straight edge and the origin as a corner. An origin belongs to the part,
not to any face, so the mate keeps holding whatever the part is edited into.

The list says how each mate stands: **Holds**, **Conflicts** (it cannot hold with the
others), **Said twice** (another mate already says it; either is safe to delete) or
**Unresolved** (a face it names is gone — the mate is kept, with the reason, until you fix
the part or delete it). Under the list the assembly says what can still move, "Shelf can
still move: 1 slide", or that it is fully constrained.

**See the mates**, on a part's right-click menu, narrows the list to the mates that hold
that part and scrolls it into sight; the menu line says how many there are, and is greyed
out when there are none. **Show all**, over the list, brings back every mate.

A mate clicked in the list lights its two sides in green. A side hidden behind another
part still shows, fainter, so a hole inside a board or a face between two boards can be
seen without ghosting anything. So that a mate is found at once on a big assembly, even
on a small part, each side also gets a green ring of fixed size on screen and its faces are
outlined bold, both drawn over every part. Double-click the mate, or press `F` while
it is lit, to frame its two sides in the view.

Adding a mate solves at once: the moveable part moves until its faces sit as the mate
says — a shelf's underside comes down onto its cleat, a dowel slides into its hole — and
the fixed part stays put. **Undo** takes back the mate and the move together. **Solve**
does it again, after you fixed or freed a part or moved one by hand.

To change a mate, click the ✎ on its row. The **Edit mate** window opens with its two
sides picked and its kind, distance, faces and name filled in. Change any of them, or
clear a side (✕) and pick another face. The view shows the result as you go, as for a
new mate. **Save mate** puts the edited mate in place of the old one and solves. A joint
that rides on the mate stays on it. **Undo** takes back the edit and the move together.
For an **Unresolved** mate, the side whose face is gone opens empty: pick its new face
and save to mend the mate.

A part edited and saved changes the assemblies that use it. An assembly that is open
solves its mates again at once. One opened later solves them as it opens, so a shelf
made longer pushes out the side mated to its end. If anything moved, the assembly opens
modified, and **Undo** puts the parts back where the file had them. A sub-assembly whose
part changed is solved the same way inside its parent, without changing the
sub-assembly's own file. Open the sub-assembly and save it to keep the new places there.

## Assembly steps {#steps}

The steps list is written from the mates, never typed: "Step 2: Fit Shelf to Left side by
a dado (Left side's dado “Shelf housing”)". A part joins once what it goes into is in
place, so a back waits for the grooves it slides into. Each step says what holds it, where
to glue and clamp, and when to check the carcass is square. Change a mate and the steps
follow. The same steps, drawn, make the [assembly guide](assembly-guide.md).
Click the **Assembly steps** heading, or the ▾ before it, to fold the list away; the
**Mates** heading folds the same way. The count under the heading stays, and the panel
remembers what you folded.
Drag a step to change the order, or merge several into one: see
[Change the order, merge steps](assembly-guide.md#order).

## Joints and hardware {#joints}

**Assemble › Join** adds dowels, mortise and tenon, pocket screws, biscuits, Dominos and
dovetails between two parts, and **Add hardware** fits hinges, slides, cam locks, screws
and shelf pins. Each cuts or drills both parts, and the parts' shop output carries that
work. [Joinery](joinery.md) covers them.

## Exploded view {#explode}

**Explode** shows a slider that pulls the parts apart from the middle of the assembly, to
see how they go together. Hardware travels with the part it is fitted to. It is a way of
looking only: nothing is moved, saved or put on the undo history. The **Assembly drawing**
can print the same exploded picture (see [Shop output](shop.md#assembly-drawing)).

## Animation {#animation}

**Animation** shows a panel along the bottom of the view where you record parts moving
and play them back, for a client, a video for the website, or to check that a drawer
clears the door beside it.

1. Click **New** to make an animation. An assembly can hold as many as you like, each
   with its own name (**Rename**, **Delete**).
2. Click **● Record**. **Move part** turns on. Pick a part and drag an arrow or a ring of
   its gizmo, or type the move in the panel. Each move becomes a step on the timeline,
   one second long. The move respects the mates exactly as Move part does: a door turns
   only about its hinges, and the drawer front comes out with its box.
3. Make the next move. Recording starts each move from where the animation left the
   parts, so you can open the door and then pull the drawer out.
4. Click **▶ Play**, or drag the time slider, to see it. Click **■ Stop** to see the
   assembly as it stands.

The assembly itself never moves: recording, playing and scrubbing only change what is
drawn. The animation is saved with the assembly, and every edit to it can be undone.

Click a bar on the timeline to edit its step: how many seconds it lasts,
when it starts (**After the previous** step, or **With the previous** one: the door opens
while the drawer comes out), and how it moves (**Gentle start and stop**, or **Steady**).
**Earlier** and **Later** move it along the timeline. A step plays exactly the motion
you made: a turned door swings round its hinge line, and does not cut across the corner.
A turn typed past 180° goes the long way round, as typed.

**Camera.** With no camera step, the video is seen from wherever the view is. Turn the
view the way you want it and click **+ Camera view**: the camera flies there over the
step, round the piece rather than through it.

**Export video.** Pick a size (720p, 1080p, 4K, or the view's own) and a frame rate, then
where to save the `.mp4`. Every frame is drawn as the view draws it, hinges and handles
moving with their parts. **Stop export** abandons the file. A 1080p frame takes about a
tenth of a second to encode, so a ten-second video at 30 frames a second takes about half
a minute.

A step that moves a part you have since deleted is drawn in red, and says so. The rest of
the animation still plays. Change the assembly after recording (make a part longer, change
a mate) and the steps still play the motion you recorded. Record that step again if it no
longer fits.

## See through a part {#ghost}

**Ghost** (on the Assemble tab beside Explode, `T`, or a right-click) draws the picked
part pale and see-through, so what it hides shows: a dowel in its hole, a bolt through
both boards, the back behind a carcass side. The ghost keeps its edges, hole rims
included, so alignment can be judged through it. A click in the view passes through a
ghost to the part behind it; pick the ghost itself from the instance list. The
[tape](#measure) is the exception: it picks a ghost as it does a solid part. The ◉ beside a
row ghosts it and ◌ makes it solid again; **Unghost all** makes every part solid.

In a sub-assembly, unfold its row: each part inside has its own ◉ and ◌. Ghost the whole
drawer from its row, then make its front solid again to look at the front alone, or ghost
just one part inside it. The choice is saved in this assembly, not in the sub-assembly's
own file, so other assemblies that use the same drawer are not changed. Ghosting or
unghosting the sub-assembly's row resets every part inside it.

Ghosting is saved with the assembly, so the view is as you left it when you open it
again, but it is not an edit: undo leaves it alone, and the cut list, drawings, steps and
interference check are the same either way. The room preview shows every part solid.

## Measure between parts {#measure}

**Tape** (`M`, pinned at the right of the tabs as in the part window, or a right-click)
measures the parts where they stand. Pick a face or an edge of any part to read its area,
its length or a hole's diameter; pick a second, on the same part or another, to read the
distance between them, drawn as a line in the view: the gap under a shelf, or how far a
hinge plate sits from the front edge. Two picks also read ΔX, ΔY and ΔZ in the
assembly's axes, drawn as red, green and blue legs with their lengths on them, and the **Perpendicular** gap when
both are parallel flat faces. Two round picks, holes or dowels, are measured "Centre
to centre", line and tag; hold `Ctrl` to read the "Gap" between their rims instead. A third pick starts a new measurement, and `Esc` or
**Close** puts the tape away.

The tape picks a [ghosted](#ghost) part too: its faces, and its edges, the far ones
included, since they show through it. Its face is taken before what lies behind it; the
edges of a part behind a ghost can still be picked through it.

The **mm** and **in** buttons in the tape's title bar switch what the readings are in,
without changing the assembly's units: check a board against an inch rule while you work
in millimetres. Changing the units at the foot of the window sets the tape back to them.

It reads the assembly together, so opening it closes **Explode**, and it closes when a
mate, joint or hardware form or **Move part** opens. Nothing is changed.

## Check interference {#interference}

**Check interference** compares every pair of instances, joints' work done, and lists
those that share wood, largest first: "Left side and Shelf share 3.2 cm³". Click a row to
see where in the view. An empty list — "No parts overlap." — is what you want before
cutting. The list is a question, not an edit; after a change it says so, and you check
again.

## Save {#save}

**File › Save assembly** writes the assembly to its own `.wcasm` file. Parts added with
**Add part…** stay in their own files; save those too. **File › Save image…** saves a
picture of the view as PNG, at the view's size or a preset up to 4K, on white or
transparent — for a customer or a build log.

## Troubleshooting {#troubleshooting}

### Mates that do not hold {#mate-failed}

- **Conflicts**: two mates ask for different things, often a distance on top of a
  coincident mate on the same faces. Delete one.
- **Unresolved**: a face the mate names is gone from its part. Pick the faces again or
  delete the mate.
- *cannot hold* after adding a mate or **Solve**: nothing moves, and the new mate is kept.
  A window says which mate cannot hold, how far off it stays and which other mates keep
  it there: "`Holes lined up` cannot hold: its axes stay 42 mm apart, held there by
  `Ends flush`". The mates at fault are drawn red in the view, even behind other parts,
  and the parts they hold are named in red in the list. **Delete** in the window removes
  the new mate (Undo brings it back). **Keep it** leaves it, to fix one of the others.

### A part that cannot be found {#part-missing}

An assembly refers to its parts' files. When one was moved, renamed or deleted, the
instance says *the part file is missing* and keeps its place. Put the file back where it
was, or remove the instance and place the part again from where it is now.

## Related pages {#related}

- [The cabinet generator](cabinet.md): a whole carcass from its sizes.
- [Sub-assemblies](sub-assemblies.md): a drawer of its own file placed whole.
- [Joinery](joinery.md): the joints and the carcass hardware.
- [Shop output](shop.md): cut sheets, stock layout, drawings and the bill of materials.
- [The assembly guide](assembly-guide.md): the steps as an illustrated manual.
