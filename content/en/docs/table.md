---
title: "The table generator"
weight: 20
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A top on four legs and aprons from its sizes, square, tapered or turned legs, and buttons that let the top move."
source: "docs/user/en/table.md"
---
**File › New table…** builds a whole table from its sizes: a top, four legs, the aprons
between them and stretchers lower down if you want them, with the joints that hold them and
the buttons that hold the top. What it makes is an ordinary assembly of ordinary parts — a
tapered leg carries a **Taper**, a turned one a **Turning**, the aprons' groove is a
**Groove** — so the cut sheets say "taper jig" and "lathe" as the shop does.

## The New table dialog {#dialog}

| Field | What it sets | To start |
|---|---|---|
| **Name** | the assembly's name | Table |
| **Length**, **Width**, **Height** | the top's length and width, and the height from the floor to the top's upper face | 1400, 800, 750 mm |
| **Top thickness**, **Top overhang** | the top's stock, and how far it reaches past the legs on every side | 25 mm, 40 mm |
| **Top**, **Legs and aprons** | the woods | oak, oak |
| **Leg** | the leg's square section at its top | 45 mm |
| **Legs** | **Square**, **Tapered, two inside faces**, **Tapered, four faces** or **Turned** ([Legs](#legs)) | Square |
| **Foot** | a tapered leg's section at the foot, or a turned leg's diameter there (shown for a shaped leg) | 28 mm |
| **Apron height**, **Apron thickness**, **Apron set back** | the aprons' size, and how far their outside faces stand in from the legs' | 100, 22, 6 mm |
| **Apron joint** | **Haunched mortise and tenon**, **Dowels** or **Pocket screws** ([Joints](#joints)) | Haunched mortise and tenon |
| **Stretchers** | a second box of rails low down between square legs | not ticked |
| **Stretchers off the floor**, **Stretcher height**, **Stretcher thickness** | where they sit and their size (shown with stretchers) | 150, 50, 22 mm |

Each field is checked as you type: one out of range is marked in red with the reason —
an apron too thick for the leg to take its mortise, a foot no smaller than the leg, too
little room under the aprons — and **Create** waits until every field is right. The **Cut
list** under the fields gives every part's size, tenons included, and the buttons; the view
behind the dialog shows the table once you stop typing. **Create** opens it as a new,
unsaved assembly, asking first if the assembly on screen has unsaved work.

## What it builds {#builds}

- *The top*, one part with its grain along the length, resting on the legs and the aprons.
- *Four legs*, one part made four times: every leg is turned so its two inside faces are
  the same faces of the part, so the shop makes four identical legs.
- *Long and end aprons*, two of each, drawn the length that shows between the legs; the
  joint adds the tenon to each end. Their outside faces stand in from the legs' by **Apron
  set back** and their top edges are flush with the legs' tops.
- *Stretchers*, if ticked: a second box of rails, centred on the legs' thickness.
- *Buttons* holding the top ([The top moves](#buttons)).

Every piece is grounded where it is placed. The contacts that carry something are mated:
each apron's ends against its legs, holding the joint, the top on the aprons, and each
button on the top.

## Legs {#legs}

- **Square**: straight from the floor to the top.
- **Tapered, two inside faces**: the outside faces stay plumb and the inside ones come in
  to the **Foot** — the leg reads straight from outside and light from inside.
- **Tapered, four faces**: every face comes in, the foot centred under the top.
- **Turned**: round below a square pommel, a long swell from the foot, a neck and a ring at
  the pommel's shoulder.

A taper or a turning starts 25 mm below the aprons, so each apron's shoulder bears on a
flat face and its mortise is in full stock. The cut sheet has the legs mortised first,
while they are still square, then tapered on the table saw with the taper jig ("taper jig,
2 faces, 17 mm over 600 mm from the foot") or turned on the lathe ("lathe, turned 600 mm
from the foot"). A tapered or turned leg takes no stretcher: it has no flat, square face at
the stretcher's height.

## Joints {#joints}

- **Haunched mortise and tenon**: a tenon a third of the apron's thickness, centred, in a
  mortise in the leg, and a haunch — a short stub of the tenon in the top shoulder, in a
  shallow groove open at the leg's top, hidden by the table top — that keeps the apron from
  twisting. The tenon is as long as the leg's corner allows before it meets the other
  apron's mortise, and no wider than the wood lets it move with the apron.
- **Dowels**: two an end, as deep into the leg as the corner allows.
- **Pocket screws**: two an end, drilled in the apron's inside face.

Stretchers take the same joint, without the haunch.

## The top moves {#buttons}

A solid top swells and shrinks across its grain with the seasons — an 800 mm oak top by
some 17 mm — and the aprons do not, so the top is never glued or screwed to them. Each
apron has a groove along its inside face, stopped short of its ends, and *buttons* hold the
top: small blocks with a tongue left between two rabbets, screwed up into the top, the
tongue in the groove with 4 mm of room at its tip and at its shoulder. They are spread no
more than 300 mm apart. **Checks** then finds no wood movement to warn of
([Woodworking checks](checks.md)); glue the top down and it would.

## In the shop {#shop}

The cut sheets name every operation: the mortises and the haunch grooves in the legs, the
tenons and haunches sawn from the aprons' ends, the button groove routed between stops, the
two rabbets on each button, then the taper jig or the lathe. The assembly guide builds the
end frames first, joins them with the long aprons, then puts the top on upside down with
all its buttons in one step ([A generated table](assembly-guide.md#table)). The quote prices the taper jig per face and the lathe per piece turned, from
**Taper jig per face (min)** and **Lathe per piece turned (min)** under File ›
Preferences ([Costing](costing.md)).

## Related pages {#related}

- [The cabinet generator](cabinet.md): the same dialog for carcasses.
- [Joinery](joinery.md): mortises and tenons, dowels and pocket holes on their own.
- [Woodworking checks](checks.md): wood movement.
