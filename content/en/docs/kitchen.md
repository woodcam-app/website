---
title: "The kitchen run"
weight: 21
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Base and wall cabinets along a wall from one form, fillers, toe kick and countertop, and an L corner with a blind-corner cabinet."
source: "docs/user/en/kitchen.md"
---
**File › New kitchen…** lays out a run of kitchen cabinets along a wall from one form:
base cabinets on a toe kick, wall cabinets above them, fillers where the standard widths
do not reach, a countertop, and if you want it an L corner with a blind-corner cabinet.
Every cabinet is the [cabinet generator](cabinet.md)'s, made the width its place takes, so
its grooves, shelf pins, dowels and hinges are the ones New cabinet would give it, and the
whole run is one assembly: one cut list, one stock layout, one quote.

## The New kitchen dialog {#dialog}

| Field | What it sets | To start |
|---|---|---|
| **Name** | the assembly's name | Kitchen |
| **Wall length** | the main wall the run fills | 3000 mm |
| **Left end**, **Right end** | what each end of the run meets: **Against a wall (scribe filler)** or **Open** | against a wall, both |
| **L corner on the left, blind-corner cabinet** | a second run on a return wall at the left end ([The L corner](#corner)) | not ticked |
| **Return wall length**, **Return's far end** | the return wall, measured from the main wall's face, and what its far end meets | 2400 mm, against a wall |
| **Blind-corner cabinet width**, **Corner filler** | the corner cabinet, and the filler between the two runs | 1000 mm, 50 mm |
| **Standard widths** | the widths the cabinets are chosen from, separated by commas | 300 to 900 mm (9 to 36 in by threes in inches) |
| **Narrowest filler** | the least a scribe filler at a wall is made | 25 mm |
| **Carcasses**, **Stock thickness** | the carcasses' sheet and its thickness | birch plywood, 18 mm |
| **Doors and fillers** | the slab doors' and the fillers' stock | birch plywood |
| **Base cabinet height**, **Base cabinet depth** | the base cabinets, kick included | 870 mm, 560 mm |
| **Toe kick**, **Kick height**, **Kick set back** | the kick under every base cabinet | ticked, 150 mm, 50 mm |
| **Wall cabinets**, **Wall cabinet height**, **Wall cabinet depth**, **Wall cabinets off the floor** | the row on the wall and where it hangs | ticked, 720 mm, 320 mm, 1450 mm |
| **Countertop**, **Countertop material**, **Countertop thickness** | the worktop: **Laminate**, **Solid wood** or **Stone** | ticked, laminate, 30 mm |
| **Overhang at the front**, **Overhang at an open end** | how far the countertop reaches past the carcasses' fronts, and past an open end | 40 mm, 20 mm |

Each field is checked as you type, as in New cabinet: a wall too short for any cabinet, a
width that is not a size, a corner cabinet too narrow for its blind part are marked with
the reason, and **Create** waits until every field is right. The **Cut list** under the
fields is the whole run's, the same part of the same size counted together. The view
behind the dialog shows the run a moment after you stop typing — a run takes a few
seconds to build — and **Create** opens it as a new, unsaved assembly.

## How a wall is filled {#filling}

The cabinets are chosen from **Standard widths**: as much of the wall as they can cover,
with the fewest cabinets, widest first from the left. What is left goes to fillers:

- An end *against a wall* always gets a scribe filler at least **Narrowest filler** wide,
  so a door or a drawer clears the wall, and the filler is scribed to it on site. What is
  left over is shared equally between the wall ends.
- An *open* end gets none: the run stops with the cabinet's side, and the countertop
  overhangs it. Only when no end is against a wall does the remainder go to a filler at
  the open end — or the cabinets fill the wall exactly.

So the run always fills the length you typed, to the hundredth. A 3000 mm wall between two
walls takes 900, 800, 800 and 450 mm cabinets and a 25 mm filler at each end. A cabinet up
to 600 mm wide has one door, hinged on the side nearer its end of the run; a wider one has
a pair. The wall cabinets are filled the same way along their own row, so on a straight
wall they line up over the base cabinets.

## What it builds {#builds}

- *Base cabinets*, each a carcass from the cabinet generator with one adjustable shelf, a
  toe kick and slab doors hung above the kick on cup hinges. Each one's left side is
  grounded where the run puts it: in the kitchen they are screwed to each other and to the
  wall, which changes nothing the shop makes.
- *Wall cabinets*, with their back set in for the hanging rail as on New cabinet's wall
  cabinet, hung **Wall cabinets off the floor** with their backs on the wall.
- *Fillers*, boards of the door stock standing at the doors' plane, as tall as the doors'
  run: from the kick's top to the top on the base row. Each base cabinet keeps its own
  kick board, set back; the filler's foot is left open for the kick you cut to length on
  site.
- *The countertop*, one part per wall, lying on the base cabinets' tops: as long as the
  run, past an open end by **Overhang at an open end**, and as deep as the cabinets plus
  **Overhang at the front**. It is named after its material — "Countertop (laminate)" — and
  made of it: beech for solid wood, the particleboard core for laminate, quartz composite
  for stone, which the shop orders from the fabricator rather than cuts.

## The L corner {#corner}

Tick **L corner on the left, blind-corner cabinet** and the main wall's left end meets a
return wall. The return run is laid out along it, its cabinets' backs on that wall.

The main run starts in the corner with a *blind-corner cabinet*. The return run stands in
front of its left end, so that part of its face is blind: a *blind panel* covers it, as
wide as the return's depth, its doors and the corner filler. The cabinet's one door covers
the rest and hangs on the open side, and its shelf runs the whole inside, so what is
stored in the corner is reached past the door. The return run stops at the blind cabinet's
door, a *corner filler* between them so the handles of both runs clear each other.

The main countertop runs into the corner the full depth; the return's butts against its
front edge. Up on the wall the corner is left open: neither row comes closer to the corner
than the other row's depth, its doors and the corner filler, the same gap the base row
keeps.

### Doors beside the corner {#corner-doors}

A door at the corner opens towards the doors round it, and on its 110° hinges it would
reach past the filler into them or their handles. So the cabinet beside the corner — the
return run's last, on both rows, and the main run's first on the wall row — hangs its doors
for the corner:

- *A single door* is hinged on the side away from the corner, whichever end of the run
  is nearer, so it opens away from it. The blind-corner cabinet's door already is.
- *Of a pair*, the leaf by the corner keeps its hinges there, but an *opening angle
  stop* clipped on each of its hinges holds it at about square: on generic hinges a stop
  at 90°, bought by description; on Blum CLIP top hinges Blum's own stop, 70T3553, which
  holds them at 86°. The stops are on the buying list and in the quote with the hinges, the
  cut sheet and the assembly step name them, and the swing check opens that leaf only as
  far as its stop lets it.

With the 50 mm corner filler every door of the kitchen opens clear, and **Checks**, on the
**Assemble** tab, finds nothing to say ([Checks](checks.md)). The filler is there for the
handles: make it narrower than a handle stands out — 25 mm, or none — and the check names
the doors whose handles meet.

## In the shop {#shop}

The run is one job. The cut sheets have one for every part of every cabinet,
the blind panel and the fillers included; the stock layout nests the whole run together,
so the cabinets share sheets; the assembly steps place every part; and the quote prices
the run's stock, hardware and labour at once, the countertop on its own line by its
material ([Shop output](shop.md), [Costing](costing.md)). A long countertop is laid out on
a worktop blank: add one of its length to the stock catalog ([Stock](stock.md)).

## Worked example: an L kitchen {#example}

Tick **L corner on the left, blind-corner cabinet** and leave everything else as it opens:

| | Wall | Fills with |
|---|---|---|
| Main, base | 3000 mm | the 1000 mm blind-corner cabinet, then 900, 600, 450 and a 50 mm scribe filler at the right wall |
| Return, base | 2400 mm | a 72 mm scribe filler at the far wall, 900 and 800, then the 50 mm corner filler and the blind cabinet's door |
| Main, wall | 3000 mm | from 388 mm out of the corner: 900, 900, 450, 300 and a 62 mm filler |
| Return, wall | 2400 mm | a 62 mm filler, 900, 600 and 450, stopping 388 mm short of the main wall |

The blind panel is 628 mm wide less its reveals: the return's 560 mm depth, its 18 mm doors
and the 50 mm corner filler. The wall rows keep the same gap from the corner: the other
row's 320 mm depth, its 18 mm doors and the filler, 388 mm.

At the corner the return's 800 mm base cabinet and the main run's first 900 mm wall
cabinet each hold their corner leaf at 90° with a stop — four stops on the buying list —
and the return's 450 mm wall cabinet hangs its door on its far side.

## Related pages {#related}

- [The cabinet generator](cabinet.md): every cabinet of the run, and its fields one by one.
- [Shop output](shop.md): cut sheets, stock layout and the bill of materials of the run.
- [Costing](costing.md): the quote for the whole kitchen.
