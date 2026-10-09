---
title: "Woodworking checks"
weight: 15
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Solid wood glued or screwed across its grain, a panel short of room in its grooves, or a shelf that will sag under its load, warned of before the glue goes on."
source: "docs/user/en/checks.md"
---
**Checks**, on the **Assemble** tab, looks over the assembly the way an experienced
woodworker would before the glue goes on, and warns of what the seasons and the years will
do to it: a solid top glued across its grain that will split the first dry winter, a solid
panel with no room to swell in its grooves, a shelf that will sag under its books.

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
