---
title: "The chair generator"
weight: 23
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A side chair with a trapezoid seat, its side rails tenoned at their angle, rear legs bent back, a solid or slip seat, a back of rails or slats."
source: "docs/user/en/chair.md"
---
**File › New chair…** builds a side chair from one form: four legs, the seat rails, a
seat, and a back between the rear legs, with the mortises and tenons that hold them. The
seat is wider at the front than at the back, as a chair's is, so the side rails meet the
legs at an angle and are tenoned at it. What it makes is an ordinary assembly of ordinary
parts, opened unsaved.

## The New chair dialog {#dialog}

| Field | What it sets | To start |
|---|---|---|
| **Name** | the assembly's name | Chair |
| **Seat height** | from the floor to the top of the seat | 450 mm |
| **Width at the front legs**, **Width at the rear legs** | outside the front legs, and outside the rear legs: the seat's taper | 460, 380 mm |
| **Seat depth** | from the front legs' front faces to the rear legs' back faces | 430 mm |
| **Overall height** | from the floor to the rear legs' tops | 860 mm |
| **Back's lean (degrees)** | how far the rear legs lean back above the seat, from plumb (3° to 20°) | 10 |
| **Wood** | the wood of every part but a slip seat | oak |
| **Leg** | the legs' square section | 45 mm |
| **Seat rail height**, **Seat rail thickness**, **Seat rail set back** | the four seat rails' size, and how far their outside faces stand in from the legs' | 85, 22, 3 mm |
| **Seat** | **Solid, on buttons** or **Slip seat, to upholster** | Solid |
| **Seat thickness**, **Seat overhang** | a solid seat's stock, and how far it reaches past the front and side rails (shown with a solid seat) | 25, 15 mm |
| **Back** | **Slats between a crest rail and a lower rail**, or **Rails** | Slats |
| **Back rails or slats** | how many slats (1 to 9), or rails (1 to 5) | 3 |
| **Back rail height**, **Back rail thickness** | the back's rails | 60, 20 mm |
| **Slat width**, **Slat thickness** | the slats (shown with slats) | 40, 12 mm |

Each field is checked as you type: one out of range is marked in red with the reason — a
back wider than the front, a taper so steep the side rails would leave the legs more than
20° off square, rails too thick or set too far in to leave the leg room for two mortises,
a chair too low for its back's rails, more slats than fit between the rear legs, seat
rails too narrow to hold a slip seat on its cleat — and **Create** waits until every field
is right. The **Cut list** under the fields gives every part's size, tenons included; the
view behind the dialog shows the chair once you stop typing.

## What it builds {#builds}

- *A trapezoid seat.* The front legs stand **Width at the front legs** apart outside and
  the rear legs **Width at the rear legs**, both square to the front. The *front rail* runs
  between the front legs and the *back seat rail* between the rear legs, square to them;
  the *side rails* run from the front legs' back faces to the rear legs' front faces, and
  so meet both at the angle the taper makes: atan(40 / 340), 6.7°, on the default.
- *Four legs*, each a part of its own, left and right, front and rear, as a chair-maker
  marks them: each is mortised on two faces, its inside one for the front or back rail and
  its back or front one for the side rail.
- *The rear legs are bent back*: plumb from the floor to the seat's top, then leaning back
  **Back's lean** to their tops, the leg's section all the way. Each is sawn from a blank
  wide enough for the bend — 118 mm for the default's 45 mm leg.
- *The back* runs between the rear legs, leaning with them, centred in their thickness:
  the back's rails spread from 150 mm above the seat to just under the legs' tops, or a
  crest rail at the top and a lower back rail with the slats tenoned between them. Every
  rail is tenoned into the legs along the lean.
- *A solid seat* lies on the four rails and the front legs' tops, overhanging the front
  and the sides, notched round the rear legs. Its grain runs across the chair, so it moves
  front to back; it is held as a table's top is, by buttons screwed up into it with their
  tongues in a groove along the front and back seat rails ([The table generator](table.md#buttons)),
  and it rests on the rails by contacts never glued.
- *A slip seat* is a 15 mm birch plywood panel, to be upholstered, dropped inside the
  rails onto a cleat glued and screwed along the front and the back seat rail, its top
  flush with the rails', its corners notched round the legs and 3 mm left all round for
  the fabric. It is never glued: it lifts out to be re-covered.

There are no stretchers: the seat rails' mortises and tenons carry the chair. That is
why the rails are 85 mm deep: a 45 mm leg has room for tenons only 23 mm long before
the two rails' mortises meet inside it, so a joint's strength comes from the rail's
depth — a wider tenon, and more shoulder beside it. As generated, the chair passes
**Checks**' joint strength test at its factor of 3 in every solid wood the form offers;
make the rails shallower, or the legs thinner, and it may warn
([Woodworking checks](checks.md)).

## Angled mortise and tenon {#angled}

The side rails are drawn as they are cut: their ends sawn on the slant, parallel to the
leg faces they meet, so seen from above each rail is a parallelogram, and the left and
right rails lean opposite ways — a handed pair. Each tenon stands square out of its
slanted shoulder, so *the legs are mortised square*, exactly as for the front rail, and
the angle is all in the rail: its shoulders, and its tenons' cheeks, are cut at it. The
tenon leaves the rail's length at the angle; past 20° its grain would run out too short
to hold, and the joint refuses with the angle it found
([Joinery](joinery.md#mortise-tenon)).

## In the shop {#shop}

The cut sheets name every operation, and say the angles a jig is set to:

- *A side rail's* sheet cuts the blank to the parallelogram's length, then each tenon
  "angled 6.7°": saw both ends at that angle across the rail's thickness, parallel to
  each other, then cut the shoulders and cheeks with the tenoning jig, or the rail on a
  wedge, set to the same angle. The angle is the rail's own, so one setting does every
  shoulder of both rails, the pair turned end for end.
- *A rear leg's* sheet cuts the blank wide enough for the bend; the back's mortises are
  chopped "leaning 10°": along the bent part, set out with a sliding bevel.
- The front legs, front rail, back seat rail, back rails and slats have ordinary mortises
  and tenons; the seat's sheet drills the buttons' pilot holes, the cleats' the screws.

The assembly guide glues up the *back frame* — rear legs, back seat rail and the back —
first, then the *front frame*, then the *side rails* joining them, then the seat:
turned over onto a solid seat and its buttons screwed up into it, or a slip seat dropped
in. Its tool list asks for clamping cauls cut to the side rails' angle, so the clamps
pull square to their shoulders. **Checks** finds no wood
movement fault: the seat is free to move, and every tenon is no wider than the species
lets move across the leg ([Woodworking checks](checks.md)).

## Related pages {#related}

- [The table generator](table.md): the same dialog for a top on four legs.
- [Joinery](joinery.md): mortises and tenons on their own.
