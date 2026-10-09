---
title: "Nesting for the CNC"
weight: 22
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A whole assembly's sheet parts nested on sheets, a program per sheet, holes first and outlines last."
source: "docs/user/en/nesting.md"
---
**Shop › Nest for CNC** lays every sheet-good part of an assembly out on whole sheets, the
way a CNC router cuts a job: the parts' holes, grooves and outlines all machined from the
sheet, one program per sheet. Use it when the router, not the saw, breaks the sheets down.
For a panel saw, use the [stock layout](shop.md) instead: its cuts run edge to edge.

## Open the nest {#open}

Open the assembly, then click **Nest for CNC** on the **Shop** tab, beside **G-code**, or
find it with `Ctrl K`. It works on the whole assembly: nothing needs to be picked. Every
part in a sheet good — plywood, MDF, particleboard, melamine, OSB, HPL — is nested, one copy
per instance. A part in solid wood is listed under *Not nested*: it is cut at the saw.

![The Nest for CNC panel on a generated base cabinet: each sheet with its parts by letter](docs/img/en/nesting-sheets.png)

The panel shows one picture per sheet, as the sheet lies on the machine: its front-left
corner, where X and Y are zeroed, at the bottom left, marked *X0 Y0*. Each part carries
its *letter*, the one the [assembly guide](assembly-guide.md) gives it, and its name; a
part turned a quarter to fit is marked ⟲. The heading of each sheet gives its material,
its size, the time it takes on your machine with its tool changes, and the share of it
that is waste.

## The sheet and the grain {#sheet}

Type the sheet's **Length** and **Width** in millimetres: 2440 × 1220 by default. Every
material and thickness the parts are in gets sheets of that size, as many as needed.

A part lies with its grain along the sheet's — the face veneer of plywood runs the long
way — and is turned only when its own grain runs across it. MDF and the other fibre boards
have no grain, so their parts turn freely to fit. Tick **Ignore the grain** for a painted
job, where no figure shows: every part may then turn.

The parts stand apart by the cutting bit's diameter plus 2 mm, and never less than 10 mm,
so a web of wood stays between two cuts; 10 mm is left all round each sheet, where factory
edges are rarely clean. The summary above the sheets says the spacing and the bit.

## The order of the cuts {#order}

Each sheet's program cuts in this order:

1. *Holes*, every part's, one drill at a time.
2. *Grooves, dados, rabbets and pockets*, one bit at a time.
3. *Inside profiles*: openings cut through a part.
4. *Outlines*, the smallest part first, down to an *onion skin* of 0.3 mm above the
   spoilboard, so every part stays joined to the sheet while the others are cut.
5. *The skin pass*: each outline once more, smallest first, through into the spoilboard.

A part smaller than 0.1 m² keeps *four tabs*, one in the middle of each side long enough
for one, through both passes: the vacuum cannot hold so small a piece once the skin is cut.
Snap the tabs and sand them flush after the sheet comes off. Every ramp into the wood is at
most 3°.

## Setting up the machine {#machine}

The post (GRBL, LinuxCNC or Mach3), the heights, the tab sizes and the spindle dwell are the
[G-code panel's](cnc.md#settings): set them there once. The program's header says how to
lay the sheet:

- **X and Y**: the sheet's front-left corner, its length along X.
- *Z0*: the *top of the spoilboard*, not the top of the sheet, so the sheet's thickness
  need not be touched off. The program goes 0.3 mm into the spoilboard on the skin pass.

Work on a part's *other face* — a hole drilled from below — is cut with the sheet turned
over: a first setup with the sheet's underside up cuts it, after drilling two pins on the
sheet's centre line, and the sheet is turned end for end onto them for the rest (see
[Machining both faces](two-sided.md#sheets)). When the centre line has no room for the
pins, or turning over is switched off, the header and the panel list that work under
*Not in the programs*, by part: machine it once the part is cut free and turned over. So
is work the router cannot do at all, such as a dowel hole in an edge.

## Save the programs {#save}

Click **Save programs…** and name one file. A single sheet is saved under that name;
several are saved beside it as `name_sheet1.nc`, `name_sheet2.nc`… in the order they are
cut. A sheet turned over has a program per setup: `name_sheet2_setup1.nc` and
`name_sheet2_setup2.nc`. Each program names its sheet in its first lines, so the right one goes on the
machine.

Before cutting the first sheet, run its program in the air above the spoilboard, as for any
program (see [Before you cut](cnc.md#safety)).

## Related pages {#related}

- [CNC: tools and G-code](cnc.md): the tool library, the settings and the three posts.
- [Simulating a program](simulation.md): a part's programs run over its blank.
- [Shop output](shop.md): the stock layout for the panel saw.
- [The cabinet generator](cabinet.md): a whole carcass to nest.
