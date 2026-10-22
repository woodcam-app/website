---
title: "Woodworking checks"
weight: 16
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Solid wood glued or screwed across its grain, a panel short of room in its grooves, or a shelf that will sag under its load, warned of before the glue goes on."
source: "docs/user/en/checks.md"
---
**Checks**, on the **Assemble** tab, looks over the assembly the way an experienced
woodworker would before the glue goes on, and warns of what the seasons and the years will
do to it: a solid top glued across its grain that will split the first dry winter, a solid
panel with no room to swell in its grooves, a shelf that will sag under its books, a door
that opens into the cabinet round the corner, a chair rail tenoned too short to be sat on.

A check only warns. Nothing is refused or changed, the piece is still cut, drawn and
quoted: you may know better — a top that lives in a cellar, a joint you will pin later.

## Run the checks {#run}

Click **Checks** in the **Inspect** group of the **Assemble** tab, or find it with
`Ctrl K`. The panel opens beside the instance list with one line per warning, or says
there is none and over what range of moisture it looked. Under the warnings, **Shelves**
lists every shelf it found, with its sag and its load ([Shelf sag](#shelf-sag)).

Click a warning to see it: its first part is picked, its parts and the joint are outlined,
the view frames the joint, and the line opens to say what to do about it. Click it again
to let it go. Any edit after a check makes it stale: the list empties and asks you to
check again, rather than point at parts that may have changed.

## Wood movement {#wood-movement}

Solid wood swells across its grain when the air is damp and shrinks when it is dry. Along
the grain it hardly moves at all. How far it moves is its width × its species' coefficient
× the swing in its moisture content:

| Wood, flat-sawn | Across its width, per 1 % of moisture | 800 mm wide, 6 % to 12 % |
|---|---|---|
| Oak | 0.365 % | 17.5 mm |
| Beech | 0.431 % | 20.7 mm |
| Maple | 0.353 % | 16.9 mm |
| Cherry | 0.248 % | 11.9 mm |
| Walnut | 0.274 % | 13.2 mm |
| Pine | 0.212 % | 10.2 mm |

The coefficients are the USDA Wood Handbook's, for each of the solid woods woodCAM knows.
Plywood, MDF, particleboard and the other sheet goods do not move, nor do plastics and
metals: a part made of one never warns.

The check warns where more than 1 mm of movement has nowhere to go:

- *Glued or screwed across its grain.* Two parts glued together — or held by pocket
  screws, wood screws, confirmats or cam locks — are one piece where they touch. Where one
  moves along the joint and the other does not, the joint has to take the difference, over
  the length it holds. A breadboard end glued along the end of a top holds the whole
  top's width still. A solid face frame glued to a plywood carcass is held only over the
  carcass's 18 mm edge, which moves a fraction of a millimetre, and passes. A mortise and
  tenon is held over its tenon, not over the rail's whole end. Whether a joint is glued is
  what the [assembly guide](assembly-guide.md#glue) says: the joint's own choice, or its
  kind — a panel in a groove floats, a hinge is never held. A dry fit counts as glued, since
  it will be.
- *Short of room in its grooves.* A solid panel floating in grooves on both sides —
  a frame-and-panel door's, a solid back — needs as much room at the floors of the grooves
  as it moves. The warning gives both figures: how far it moves, and how much room the
  grooves leave it.

## Flat-sawn and quarter-sawn {#sawing}

A flat-sawn board moves about twice as much across its width as across its thickness; a
quarter-sawn one the other way round, which is why a quartered top or panel stays put.
woodCAM takes every solid part as flat-sawn, as a timber yard sells it unless asked. For a
part you quarter-saw, select nothing in the part window and set **Sawn** to
**Quarter-sawn** in the properties panel, under the grain. It is an edit like the grain:
one undo step, saved with the part.

## The moisture range {#moisture}

The movement is worked out between the driest and the dampest the wood gets where the
piece will live: 6 % to 12 % unless you change it, a heated house in winter to a humid
summer. **File › Preferences…** has a **Wood movement** section with **Driest** and
**Dampest**. Widen the range for a cabin, a conservatory or a piece going to a damper
climate; narrow it for a house kept at one humidity all year.

## What to do about a warning {#fixes}

Each warning says what would let the wood move:

- For a part glued across its grain: glue only the middle and let the rest move — pin a
  breadboard end through slotted holes — or hold a top with buttons or figure-8 fasteners
  in slots, or let it float in a groove.
- For a part screwed across its grain: screw it through slotted holes, or use buttons or
  figure-8 fasteners, so it can slide.
- For a panel glued into its grooves: leave the glue out and let it float.
- For a panel short of room: leave its movement in all, half at the floor of each groove —
  make the panel narrower or the grooves deeper — or use a quarter-sawn panel, or plywood.

## Shelf sag {#shelf-sag}

A shelf bends under what it carries, and keeps bending for years as the wood creeps, until
a row of books sits in a smile. Checks works out how far each shelf sags at its middle,
the way an engineer sizes a beam: `5wL⁴ / 384EI` for a shelf resting at its ends — on
shelf pins, on cleats — where `w` is its load and its own weight per millimetre of span,
`L` the span, `E` how stiff its material is and `I` its section. A shelf housed in dados,
or joined to both sides by dowels, biscuits, Dominos, a tenon or screws, is held at its
ends and sags less: `3wL⁴ / 384EI`, halfway to a beam fixed solid, since a cabinet side
gives a little.

The sag is then multiplied for the years under load: by 1.5 for solid wood and plywood,
by 2 for MDF, particleboard and melamine board, whose glued fibres creep more.

| 18 mm shelf, 300 deep, on pins, under books | Sag once crept | Allowed (1/360) |
|---|---|---|
| Birch plywood, 800 mm span | 1.8 mm | 2.2 mm |
| Birch plywood, 1000 mm span | 4.4 mm | 2.8 mm |
| MDF, 800 mm span | 8.1 mm | 2.2 mm |

It warns when a shelf sags more than 1/360 of its span, and marks the warning in red when
it sags more than 1/200: there the sag shows to anyone who looks along the shelf.

Which parts are shelves? A shelf is found by its shape and what holds it, whether a
cabinet generator made it or you drew it: a level panel 9 to 60 mm thick, with a part
standing beside each end — a side, a partition — that rises above it and below it. Its
span is the clear distance between those parts' faces: in a generated cabinet, the inside
width, whether the shelf is on pins or in dados. A cabinet's top and bottom, flush with
the ends of its sides, are not shelves, nor is a table top standing on legs. A shelf held
on all four edges is checked across its shorter way.

What it is made of. Each material's stiffness is a typical figure: the USDA Wood
Handbook's for the solid woods, the makers' for plywood (birch about 10,000 MPa along its
face grain), MDF (3,000) and particleboard (2,000). A shelf whose grain runs across its
span is far less stiff — a solid one a twentieth as much — so check the grain is along it.

A solid edging counts. A narrow strip glued along the front or back edge of a shelf —
a 19 × 38 mm hardwood lip hanging under a plywood shelf — makes it a much stiffer beam,
and the check counts it with the shelf when it is a part of the assembly touching the
shelf's edge along most of its length. Edge banding does not count: it is a veneer.

## A shelf's load {#shelf-load}

A load is a weight per square metre of shelf, so one choice suits a shallow shelf and a
deep one: books about 100 kg/m², dishes 75, folded clothes 40, light things
20, or a figure you type.

Every shelf carries the shop's load unless it has its own: books, unless you change it
under **File › Preferences…**, in the **Shelf sag** section, with **Shelf load** (and a
custom figure under it). In the Checks panel, each shelf under **Shelves** has a picker:
choose another load for that shelf — dishes for a kitchen wall cabinet, light things for
the top shelf of a bookcase — and the checks run again at once. The choice is saved with
the assembly and is one step for **Undo**. A shelf inside a sub-assembly takes its load
from the sub-assembly: open it to change it.

## What to try for a sagging shelf {#sag-fixes}

Each shelf warning gives fixes worked out the same way as the sag, with the sag each would
leave, in the order a woodworker reaches for them, and only those that would pass:

- a 19 × 38 mm hardwood edging glued along its front edge, flush with the top;
- the next thicker stock that passes — 19, 22, 25 mm and up;
- housing it in dados in the sides instead of resting it on pins;
- a support under its middle, which halves the span.

When even a support in the middle leaves it sagging too far, the warning says so: shorten
the span further, or carry less on it.

## Doors and drawers {#swing}

A kitchen can fit together perfectly shut and still have a door that opens into the
handle of the drawer round the corner, or a drawer that cannot come out past the oven
door. Checks opens every door and pulls out every drawer, one at a time with everything
else shut — the way you would — and warns of everything it passes through, naming both
parts: *Door 1 (return base 3) hits Door 1 (blind corner) as the door opens to 110°.*
Click the warning to see where they meet.

- *A door* opens as far as its hinges do: 110° for the usual cup hinge, the smallest of
  its hinges' angles if they differ. It turns about its front corner at the hinge edge,
  so it stands open in front of its own cabinet side, as a full-overlay door on a cup
  hinge does. Past 90° it swings back towards the wall or the cabinet beside its hinge
  edge: in a corner, that is what it hits.
- *A drawer* comes out its slides' full length: a 450 mm slide, 450 mm.
- What moves with it is everything held to it: a drawer's box and its false front, a
  frame-and-panel door's stiles, rails and panel, a handle you drew and mated on.

What it hits is anything in the assembly that stays put: another cabinet, a filler, a
countertop, a wall you drew as a part, a shut door or drawer, and their handles. One
warning is given for each thing hit — a cabinet once, by the part the door goes furthest
into, not once for its top, its bottom and each shelf.

## Handles {#handles}

Handles are what hits first, and you rarely draw them, so Checks allows for one on every
door and drawer: standing 35 mm out of the front, the projection of a usual bar pull. On a
door it is taken to be 25 to 65 mm in from the edge away from the hinges, its full height,
where a pull goes; on a drawer, 200 mm wide in the middle of its front. A warning says
when it is the handle that hits, or is hit.

Change the projection under **File › Preferences…**, in the **Doors and drawers** section,
with **Handle projection (mm)**: more for a long pull, less for a knob, 0 to leave handles
out. A handle you drew as a part is checked as the part it is.

## What to do when a door or drawer hits {#swing-fixes}

- Hang the door on its other edge, so it opens away from what it hits.
- Put a filler between the two: in a corner, at least the handle's projection and a little
  more on each run.
- Fit a hinge that opens less: a 95° hinge, or a clip on the 110° one that stops it there.
- For a drawer: move what stands in front of it, or fit a shorter slide.
- When a handle hits: a handle that stands out less, or a knob set further in from the
  edge.

## Joint strength {#joint-strength}

A chair is pushed back on its seat thousands of times; a table is shoved along the floor
by someone leaning on it. What gives first is a joint between a rail and a leg, turned in
its own plane until the glue lets go. Checks works out what each such joint must carry
and what a joint of its size and wood takes, and warns when it falls short: *The mortise
and tenon joining Left side rail to Left rear leg must carry 130 N·m — 3 × the 43 N·m of
the chair pushed back at its seat — and takes about 102 N·m: a margin of 0.78.*

The margin is what the joint takes over what it must carry, and under 1 it warns. It is a
margin on published averages, not a promise: real joints come out a third weaker or
stronger than the average, which is what the [safety factor](#safety-factor) is for. A
joint that would not carry its load even once, without the factor, is marked serious.

What a joint takes comes from published furniture-joint tests, scaled by its wood's
strength along the grain:

- *A mortise and tenon*, glued and bent in the plane of its width (Kasal, Eckelman and
  others, 2015): its length counts most, then its width, then the shoulder left beside it.
  Taken with PVA glue.
- *Dowels*: each dowel's pull-out strength from its diameter and how deep it goes, the
  weaker of its two holes (Eckelman, 1969). The rail turns about its edge, so dowels set
  far apart across the rail hold more than dowels close together.
- *A shelf's tenon*: its section, sheared across.

| Wood | Shear strength along the grain |
| --- | --- |
| Maple | 16.1 MPa |
| Beech | 13.9 MPa |
| Ash | 13.2 MPa |
| Oak | 12.3 MPa |
| Cherry | 11.7 MPa |
| Walnut | 9.4 MPa |
| Poplar | 8.2 MPa |
| Pine | 6.2 MPa |

The strengths are the Wood Handbook's for clear wood at 12 % moisture content.

Some joints are not checked, because no published figure fits them: pocket screws,
biscuits, Dominos, dovetails, box joints and bought fittings; any joint in plywood, MDF,
particleboard or another sheet good; a tenon laid flat; and a shelf on dowels.

## The loads {#joint-loads}

Checks finds a frame on legs: three or more parts standing on the floor, each at least
three times taller than it is wide.

- *A chair* — legs within 700 mm of each other, a seat 350 to 550 mm off the floor — is
  pushed at its seat, front to back and side to side, with 1334 N: the light (domestic)
  service level of the American Library Association's chair tests (Eckelman, 1999).
- *Any other frame on legs*, a table or a bench, is pushed sideways at its top with 400 N:
  the horizontal load of the European table standard EN 15372 at its lightest level.
- The legs share the push, and each turns its share about every joint above it, so the
  higher a joint, the more it carries. A joint above the push, in a chair's back, carries
  none of it.
- *A shelf* held by mortises and tenons carries its [load](#shelf-load) and its own
  weight, half at each end.

A cabinet of panels is not pushed: its back and its panels keep it square, not its joints'
bending.

## The safety factor {#safety-factor}

The forces above are what a piece must stand in a test. Checks takes a third of each as
the load in use, and asks every joint to carry that load 3 times over — the test force
itself. Change the factor under **File › Preferences…**, in the **Joint strength** section,
with **Safety factor**, from 1 to 10: a higher factor asks more of every joint, and at 1 a
joint is asked to carry only the load in use.

## What to do about a weak joint {#joint-fixes}

- Make the tenon longer: its length counts most.
- Make it wider, or the rail deeper, to leave a wider shoulder beside it.
- Choose a stronger wood: oak, ash, beech or maple rather than pine or poplar.
- Use larger or deeper dowels, set further apart across the rail, or make it a mortise
  and tenon.
- Add a stretcher low between the legs: it takes much of the push off the rails' joints.
