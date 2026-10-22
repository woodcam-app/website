---
title: "The cabinet generator"
weight: 19
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A whole carcass from its sizes, with a bookcase worked end to end."
source: "docs/user/en/cabinet.md"
---
**File › New cabinet…** builds a whole carcass from a few sizes: two sides, a bottom and a
top, a back, shelves, the joints between them and the edge banding on the fronts. What it
makes is an ordinary assembly of ordinary parts — every groove is a **Groove**, every
shelf-pin row a **Line bore** — so the cut sheets, the drawings and the G-code come out as
they do for parts you draw yourself. **File › New bookcase…** opens the same dialog on a
bookcase ([Bookcases](#bookcase)).

## The New cabinet dialog {#dialog}

![New cabinet over the assembly window: the sizes on the right, the cut list below them](docs/img/en/cabinet-dialog.png)

| Field | What it sets | To start |
|---|---|---|
| **Cabinet** | **Base**, **Wall**, **Tall** or **Bookcase**: picking one loads its sizes into every field ([Wall and tall cabinets](#kinds), [Bookcases](#bookcase)) | Base |
| **Name** | the assembly's name | Base cabinet |
| **Width**, **Height**, **Depth** | the outside sizes | 600, 720, 560 mm |
| **Stock**, **Material** | the sides, bottom, top and shelves | 18 mm birch plywood |
| **Back stock**, **Back material** | the back panel | 6 mm birch plywood |
| **Back in a** | **Groove** (hidden) or **Rabbet** (flush with the back edges) | Groove |
| **Its depth**, **Back inset** | how deep the groove or rabbet is, and for a groove how far in from the back edge (**Back inset** is hidden for a rabbet) | 10 mm, 10 mm |
| **Fixed shelves** | shelves housed in dados across both sides | 0 |
| **Adjustable** | shelves on shelf pins, in line-bored rows | 1 |
| **Dado depth** | how deep the fixed shelves' dados go (shown when there are any) | 6 mm |
| **Joinery** | **Dowels**, **Dominos** or **Biscuits** at the four corners | Dowels |
| **Band fronts** | a 1 mm band on every front edge | ticked |
| **Toe kick** | the bottom raised off the floor over a kick board set back between the sides (not on a wall cabinet) | not ticked |
| **Kick height**, **Kick set back** | how high the kick is, 50 to 200 mm, and how far its board stands back from the front edges, 0 (a flush plinth) to 100 mm (shown with a toe kick) | 75 mm, 50 mm |
| **Wall anchor** | an anti-tip anchor at each end of the top's back edge, to screw to the wall (not on a wall cabinet) | not ticked |
| **Sheet length** | a tall cabinet's sheets: a one-piece side is at most this less 40 mm of trim | 2440 mm |
| **Two stacked carcasses** | a tall cabinet built as two carcasses, one on the other | not ticked |
| **Drawers** | how many drawers fill the cabinet in place of shelves; 0 for none ([Drawers](#drawers)) | 0 |
| **Doors** | how many doors hang on the face, 0, 1 or 2 ([Doors](#doors)) | 0 |
| **Door**, **Overlay**, **Hinged on** | how the doors are made, how they sit on the face, and a single door's hinge side (shown when there are doors) | Slab, Full, Left |
| **Panel** | a frame-and-panel door's panel, flat or raised (shown for a frame-and-panel door) | Flat, 6 mm plywood |
| **Hinge make** | the hinges' make and series from the [hardware catalogue](joinery.md#hardware-catalogue), each door taking the version for its overlay (shown when there are doors) | Generic |
| **Fronts**, **Slides**, **Corners** | how the drawers' fronts share the height, what they run on, how their boxes are joined (shown when there are drawers) | Equal, Side-mount, Rabbet |
| **Slide make** | the slides' make and series from the [hardware catalogue](joinery.md#hardware-catalogue), each box taking the runner of its length; it must be one for the mount chosen (shown when there are drawers) | Generic |
| **Face frame** | a frame of solid stiles and rails on the front, the doors and drawers sized from its openings ([Face frames](#face-frames)) | not ticked |
| **Frame joints**, **Frame wood**, **Frame stock** | how the frame's rails are joined, its wood and its thickness (shown with a face frame) | Pocket screws, pine, 19 mm |
| **Top rail**, **Bottom rail**, **Rails between drawers**, **Mid stile** | the members' widths (a rail between drawers shown with two drawers or more, the mid stile with a pair of doors) | 38, 32, 38, 50 mm |
| **Proud of the sides inside**, **Scribe stile** | how far the stiles stand in past the sides' inside faces — a stile is as wide as the side and this, flush with the side outside — and which stile is 12 mm wider to scribe to a wall | 3 mm, None |

Lengths are typed in the assembly's units, as any length field takes them: `800`, `800 mm`,
`31 1/2"`. Each field is
checked as you type; one out of range is marked in red with the reason, and **Create**
waits until every field is right. The **Cut list** under the fields gives every panel's
finished size, and the view behind the dialog shows the cabinet once you stop typing.

**Create** opens the cabinet as a new, unsaved assembly. If the assembly on screen has
unsaved work, you are asked first.

## What it builds {#builds}

- *Two sides*, full height and depth, as a left and a right part: mirror images, since
  every cut is on the inside face. The cut list has them as a handed pair.
- *A bottom and a top* between the sides, full depth, held by the joint at each end.
- *The back* in a groove (or a rabbet) cut into the sides, the bottom and the top.
- *Fixed shelves* in dados, spaced so the gaps between them are equal. *Adjustable
  shelves* on shelf pins: rows of 5 mm holes, 32 mm apart, 37 mm in from the front and the
  back (System 32), in every compartment, at the same heights on both sides. A shelf on pins
  is 1 mm short at each end.
- *Mates and joints*: the left side is grounded and the carcass is mated to it; the
  joints ride on the mates. Shelves on pins are grounded where they sit, since gravity
  holds them and no mate says so. The assembly is fully constrained and **Check
  interference** finds nothing.
- *Banding* on the front edge of every part but the back, so each part's cut sheet saws
  it 1 mm narrower (see [Edge banding](edge-banding.md)).

## Wall and tall cabinets {#kinds}

**Cabinet** at the top of the dialog picks what the carcass is for. The construction is
the same for all three; what changes is where it starts:

| | Base | Wall | Tall |
|---|---|---|---|
| Width × height × depth | 600 × 720 × 560 | 600 × 720 × 320 | 600 × 2100 × 580 |
| Back | 6 mm, 10 mm in | 8 mm, 20 mm in | 6 mm, 10 mm in |
| Shelves | 1 adjustable | 1 adjustable | 1 fixed at mid height, 4 adjustable |

*A wall cabinet* hangs on a steel rail screwed to the wall. Its back is set 20 mm in
from the back edges, and the rail runs in that space. A concealed, adjustable *wall
hanger* is fitted in each side's top back corner, screwed into the strip of side behind
the back, with its hook over the rail. The bill of materials orders the two hangers. Cut
the rail on site to the length of the run. A wall cabinet whose back is less than 16 mm
in, or in a rabbet, has no room for the rail and is refused.

*A tall cabinet* has a fixed shelf at mid height to keep its two-metre sides straight,
and its sides are one piece. A one-piece side comes out of a sheet less 40 mm of trim:
2400 mm from a 2440 sheet, 2760 from a 2800. Above that, the dialog says so. Either set
**Sheet length** to the longer sheets you buy, or tick **Two stacked carcasses**. The
cabinet is then built as two carcasses, each half the height. The upper one stands on
the lower, and four screws go up through the lower top into the upper bottom, driven from
inside the lower carcass. The two tops in the middle take the place of the fixed mid
shelf. Each part is named *(lower)* or *(upper)* on the cut list.

## Bookcases {#bookcase}

**File › New bookcase…**, or **Bookcase** in the **Cabinet** field, starts on a bookcase:
the same carcass, built and checked the same way, with the choices a bookcase needs.

| | Bookcase |
|---|---|
| Width × height × depth | 800 × 1800 × 300 |
| Back | 6 mm, in a 10 mm rabbet |
| Shelves | 1 fixed, 4 adjustable on 5 mm pins, 32 mm apart |
| Toe kick | 75 mm high, set back 50 mm |
| Wall anchor | ticked |

Every one of these is yours to change; two of them follow the height until you do:

- *A fixed shelf* is put in once the bookcase is taller than 1200 mm, housed in dados
  halfway up what is left above the kick. It keeps the long sides straight and the case
  square. Set **Fixed shelves** yourself and the height no longer changes it.
- *The wall anchor* is ticked once the bookcase is taller than 900 mm. A tall case full
  of books tips forward when a child climbs it or a drawer below is pulled on; an angle
  bracket at each end of the top, screwed down into it 10 mm in from its back edge and
  into the wall, stops that. The bill of materials orders the pair "with wall plugs and
  screws": choose the plugs for your wall. Untick **Wall anchor** to leave them off.

*The toe kick* raises the bottom off the floor, so the bottom shelf is easier to reach
and a vacuum gets under the front. The sides still stand on the floor, full height; a
kick board of the carcass stock, as long as the inside and as tall as the kick, stands
under the bottom between the sides, set back so your toes go under the bottom shelf, and
is doweled to each side. Set back 0, it is a flush plinth. With a face frame, the frame
stands on the kick: its bottom rail covers the raised bottom's front edge. Doors and
drawer fronts hang above the kick, a full-overlay front covering the raised bottom's
edge. Base and tall cabinets offer the toe kick and the wall anchor too; a wall cabinet
hangs on its rail and takes neither.

**Checks**, on the **Assemble** tab, checks every shelf of a bookcase for sag under
books ([Woodworking checks](checks.md#run)): the fixed shelf, the adjustable ones, and the bottom raised on the
kick. The preset's 762 mm shelves of 18 mm birch plywood pass; much wider, and those on
pins are flagged with what would make them pass.

## Drawers {#drawers}

Set **Drawers** to a number and the cabinet is a bank of drawers. The shelf fields go,
since a cabinet of drawers has none.

- *The fronts* cover the cabinet's face, full overlay: 1.5 mm in from its edges and 3 mm
  apart. **Equal** makes them all the same height. **Graduated** makes each a quarter
  taller than the one above it, the deepest drawer at the bottom.
- *Each box* runs in the space behind its front. Its height is the tallest of the stock
  drawer-side heights (86, 118, 150 … mm, every 32) that leaves 25 mm above it to lift it
  onto its slides. Its depth is the longest stock slide that fits (250 to 550 mm, every
  50). The sides, front and back are 15 mm birch plywood, and the 6 mm bottom runs in a
  groove all round.
- **Slides**: **Side-mount** ball-bearing slides take 12.7 mm each side of the box, so the
  box is the opening less 25.4. **Undermount** runners (Blum Tandem type) take 5 mm each
  side. They run under the box, so its bottom is recessed 13 mm, and each hooks into a
  6 mm hole in the box's back. Every slide is drilled in the cabinet side and the box,
  and the bill of materials orders them in pairs.
- **Corners**: in a **Rabbet**, the front and back sit in rabbets across the sides' ends.
  With **Dowels**, they butt between the sides, with two dowels a corner. With
  **Half-blind dovetails** (cut on the CNC), the sides are dovetailed into the front,
  which shows no end grain, and through the back.
- *The false front* is a part of its own, banded all round when the fronts are banded,
  and screwed on from inside the box.

A front that leaves too little room for the lowest box is refused, saying which drawer.
For example, four graduated drawers in a 720 mm cabinet leave the top one too low.

## Doors {#doors}

Set **Doors** to 1 or 2. A frameless cabinet has no partition between doors to hang a
third on. A single door hangs on the side **Hinged on** says; a pair hangs on the left
and the right.

- **Overlay**: **Full** doors cover the face, 1.5 mm in from its edges and 3 mm apart,
  the same reveals as a drawer bank. **Half** doors cover half the sides less 1.5 mm, so
  two cabinets sharing a partition leave 3 mm between their doors. **Inset** doors sit
  inside the carcass, flush with its front, 2 mm off the opening and each other. The
  adjustable shelves then stand back behind them. A fixed shelf cannot stand back in its
  dado, so inset doors take none.
- **Door**: a **Slab** is one panel, banded all round when the fronts are banded. A
  **Frame and panel** door has stiles and rails 60 mm wide, 20 mm solid oak, grooved
  6 × 10 mm along their inside edges. Its 6 mm plywood panel floats 3 mm short of the
  grooves' floors. The rails are cut with their stub tenons, which fill the stiles'
  grooves. *Cope and stick* and *stub tenon* differ in how the shop cuts the joint
  (a matched router set, or the table saw); the cut list is the same.
- **Panel**: **Flat, 6 mm plywood** is the panel above. **Raised, 15 mm solid wood** is
  a panel of the frame's oak, the same size, its front raised all round: a 6 mm tongue
  that fits the groove runs flat 10 mm in from the edge, then a straight bevel of about
  13° rises to the flat field 48 mm in. The panel's tree has a *Panel raise* feature,
  and its cut sheet sets up a vertical panel-raising bit on the router table, the panel
  on edge with its back to a tall fence, end-grain edges first. The back is flat, so the
  field stands 2 mm proud of the frame. A solid panel moves with the seasons: it floats
  3 mm short of each groove's floor, and **Checks** warns when a wide one needs more
  room ([Wood movement](checks.md#wood-movement)).
- *Hinges*: 35 mm cup hinges, 2 on a door up to 900 mm tall, 3 up to 1600, 4 up to
  2000, 5 above. The outer two are 100 mm from the door's ends, and the rest are spread
  between. A hinge whose mounting plate would land on a fixed shelf's dado moves just
  clear of it. Each cup is bored 4 mm from the door's edge, in the hinge stile of a
  frame-and-panel door, and each plate is screwed to the carcass side.

A cabinet has doors or drawers, not both.

## Face frames {#face-frames}

Tick **Face frame** and the cabinet gets a frame of solid wood on its front, the way a
face-frame shop builds it. The frame hides the sheet's edges, stiffens the box, and is
what the doors and the drawer fronts are sized from.

- *Stiles*, full height, 19 mm thick, flush with the side's outside. Each stands 3 mm
  in past the side's inside face (**Proud of the sides inside**), so a drawer box or a
  door's edge clears the stile, not the side. A stile is therefore as wide as the side is
  thick and that lip — 21 mm on 18 mm sides — and has no width of its own to type: the
  frame is exactly as wide as the carcass, so cabinets stand side by side and a finished
  end shows no step. **Scribe stile** makes the left or the right stile 12 mm wider, past
  the side, the wood you plane to a wall that is not straight.
- *A top rail* of 38 mm, its top flush with the carcass's top, and *a bottom rail* of
  32 mm, flush with its foot, both between the stiles.
- *A rail between each two drawers*, 38 mm, and *a mid stile* of 50 mm between a pair of
  doors: one opening for each door or drawer. Drawer openings share the height between
  the rails equally, or graduated.
- **Frame joints**: each rail end, and each end of the mid stile, is held by two
  **Pocket screws** of 32 mm drilled from the frame's back, where they do not show — or
  by two **Dowels**, or a **Mortise and tenon** (a tenon on the rail's end, 20 mm or as
  long as the stile leaves 4 mm of wood behind its mortise — 15 mm in a 21 mm stile — so
  the cut list gives the rail two tenons longer than it shows). They are real joints: the cut
  sheets mark the pocket holes, the drilling guide and the bill of materials list them,
  and the quote prices the screws.
- *On the carcass*, the stiles are glued and aligned with #10 biscuits into the sides'
  front edges. The edges the frame covers are not banded.

The doors and drawer fronts lap the frame round their opening:

- **Full** overlay covers the frame less 1.5 mm at its outer edges, and half a mid stile
  or a rail between drawers less 1.5 mm, so a pair of doors or two drawer fronts are
  3 mm apart.
- **Half** overlay laps half of each stile and rail less 1.5 mm: the frame shows round
  the door.
- **Inset** doors sit in the opening, 2 mm off each edge, their face flush with the
  frame's.

Drawer fronts are full overlay. Each drawer box runs in its opening, 5 mm off the rail
below it and with its lift room under the rail above, and comes forward through the
frame so its front closes on the frame's face. Its slides stay on the carcass sides, the
drawer member set back on the box by the frame's thickness.

The frame is pine to start with. Choose its wood in **Frame wood**, and add the boards
you buy — 19 mm thick, wide enough for each member — to the stock catalog so the quote
can price them ([Stock](stock.md)).

## Worked example: a bookcase {#example}

A bookcase 800 mm wide, 900 mm high and 300 mm deep, with two adjustable shelves.

1. **File › New cabinet…**.
2. **Name** `Bookcase`, **Width** `800`, **Height** `900`, **Depth** `300`,
   **Adjustable** `2`. Leave the rest as it is.
3. The cut list reads: 2 sides 900 × 300, a bottom and a top 764 × 300, a back
   884 × 784 × 6, two shelves 762 × 284, all 18 mm but the back. Click **Create**.
4. **File › Save assembly**.

**Shop › Assembly drawing**, **Exploded**, draws it with its bill of materials — one
letter per part, the eight dowels and the banding to have on the roll:

![The bookcase exploded, its parts lettered A to F, with the bill of materials](docs/img/en/cabinet-assembly-drawing.svg)

[Shop output](shop.md#example) prints its cut sheets and lays it out on sheets,
[CNC: tools and G-code](cnc.md#example) machines its left side, and [The assembly
guide](assembly-guide.md#example) puts it together.

## Changing the sizes {#change}

The generator drives the outside sizes: to make the bookcase wider, make a new cabinet
with the new width, and every groove, bore, joint and mate is worked out again for it.
Once created, the cabinet is yours to change like any assembly — add a part, a joint, a
hinge — but those changes belong to that assembly and a new cabinet starts from the
dialog again.

## Not generated yet {#not-yet}

The generator makes the carcass, base, wall, tall or bookcase, with its drawers or doors,
its face frame, a toe kick and wall anchors; a whole kitchen of them is
[the kitchen run](kitchen.md)'s. Add other fittings with **Add hardware**
([Joinery](joinery.md#hardware)).

## Related pages {#related}

- [Assemblies](assemblies.md): mates, moving parts, the exploded view, interference.
- [Joinery](joinery.md): the joints the generator uses, and the others.
- [Examples](examples.md#cabinet): the default cabinet the guide's pictures use.
