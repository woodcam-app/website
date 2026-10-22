---
title: "CNC: tools and G-code"
weight: 25
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The tool library, setups, the three posts, the toolpath preview, and what to check before cutting."
source: "docs/user/en/cnc.md"
---
For a CNC router, the **Shop** tab keeps your tool library, lists the tools a part needs,
plans its toolpaths, shows them over the part and writes the G-code, one program per
setup, for GRBL, Carbide Motion, Onefinity, LinuxCNC or Mach3 — or the program a Homag
or Biesse panel router's own software opens.

## Before you cut {#safety}

> *Check every program before you cut wood.* woodCAM does not know your machine, your
> clamps or the bit in your collet. Open the program in a G-code simulator, or run it in
> the air first with Z zero set well above the stock, and watch every move. Check that
> the tool the program asks for is the one fitted, at the diameter and length the
> program says; that Z zero is where the program says it is (the header states it); that
> no path crosses a clamp; and that through cuts go no deeper than your spoilboard can
> take. Stay at the machine with the emergency stop in reach.

The header of every program says the part, the setup and how to lay the board, the stock
size, the work origin, the safe and retract heights, the tools and what the program does
not cut. Read it at the machine.

## The tool library {#tool-library}

**Tool list** opens the part's needs and, under them, the **Shop library**: the router
bits, drills and saw blades your shop owns. A new install starts with a common set:

| Tool | Kind | For |
|---|---|---|
| 3, 6 and 8 mm upcut spiral | Upcut spiral bit | pockets, small holes |
| 6 and 12 mm straight | Straight bit | grooves, dados, rabbets |
| 6 mm downcut spiral | Downcut spiral bit | clean top edges in veneer |
| 1/4" and 12 mm compression | Compression bit | outlines through plywood |
| 90° V-bit | V-bit | chamfers, lettering |
| 5, 8 and 10 mm brad-point drill | Brad-point drill | shelf pins, dowels |
| 35 mm hinge Forstner | Forstner bit | hinge cups |
| 250 mm saw blade, 3.2 mm kerf | Saw blade | the saw's setups on the cut sheet |

**Add a tool** asks for its name, **Kind** and sizes — **Diameter**, **Cutting length**,
**Shank**, **Flutes** — and its cutting data: **Speed**, **Feed**, **Plunge feed**,
**Step-down** and **Step-over**. **Edit** changes one, and **Remove** asks you to click
again, and says so when the open part uses it. The numbers are checked as you type: a step-down deeper
than the cutting length is refused.

A **Hole saw** is a kind of its own: the drilling guide and the tool list name it for a
hole wider than 50 mm through a board. The router never runs one — a program bores that
hole with a Forstner bit or cuts it as a helix.

The library is yours, not the part's: it is kept in one file in woodCAM's settings folder
(the panel says where) and used by every part. Each tool keeps its number `T3` for life, so
a program never cuts with a different bit because another was deleted.

## What a part needs {#tool-list}

The **Tool list** table gives, for each operation of the part, what it needs — a bit of
the groove's width that reaches its depth, a drill of the hole's size — and the library
tool that does it. A need no tool meets is marked;
add the tool or change the feature. Work done by hand or on another machine (a tenon's
cheeks on the table saw, a fillet with a roundover bit) is counted apart.

## Setups, origin and Z zero {#setups}

**G-code** plans the toolpaths from the part's operations, never from its shape: a
**Groove** is routed as a groove with the bit its width, a **Drill** hole drilled with the
drill of its size.

- *The stock is the finished blank*: the part's length, width and thickness, cut to
  size on the saw first (see the [cut sheet](shop.md#cut-sheet)). Every hole is set out
  from its finished edges. An edge with a [band](edge-banding.md) is cut short by the
  band's thickness, as the cut sheet saws it, so the outline cuts the panel 1 mm narrower
  for a 1 mm band and the band brings it back.
- *One setup per face that has work.* Work on one broad face is one setup; on both,
  two, and the board is turned over end for end, about Y, between them, onto two dowel
  pins the first setup drills in the waste (see [Machining both faces](two-sided.md)).
  The outline is cut last, in the last setup, so the part stays held in the sheet for
  everything else.
- *X0 Y0 is the stock's front-left corner* as it lies on the machine, X along its
  length, Y away from you. `Z0` is **On the stock's top** or **On the bed (stock's
  bottom)**. Each setup's line says which face is up, which long edge is toward you —
  the front or the back, as the cut sheet marks them — which end is on the left, and
  where the origin is.
- The panel sums each setup: the time it takes and the metres of travel. The time is
  your machine's, as **File › Preferences…** describes it under **CNC router**: its rapid
  rate, how fast it speeds up and slows down (so short moves and sharp corners cost what
  they do on the machine), and how long a tool change takes — each setup starts with one,
  and every new bit is another. Turning the board over is not counted.

## Settings {#settings}

The settings describe your machine, so they are kept in the window, not in the part.
**Defaults** puts them back.

| Setting | To start | Means |
|---|---|---|
| **Post** | GRBL | the controller the program is written for |
| `Z0` | On the stock's top | where Z zero is |
| **Spindle dwell (s)** | 2 | the wait after starting the spindle |
| **Safe Z (mm)** | 15 | height of the moves between operations: above your clamps |
| **Retract Z (mm)** | 3 | height between passes of one operation |
| **Into spoilboard (mm)** | 0.3 | how far a through cut goes past the stock's bottom |
| **Finish allowance (mm)** | 0.3 | left on a pocket's walls for the finishing pass |
| **Ramp angle (°)** | 10 | router bits ramp into the wood, never plunge |
| **Direction** | Climb | **Climb** or **Conventional** milling |
| **Leave tabs** | ticked | tabs hold the part in the sheet on the outline |
| **Tab width**, **Tab height**, **Tab spacing** | 8, 3, 300 mm | the wood each tab leaves, above the stock's bottom, one per 300 mm of side |
| **Turn the board over** | When both faces have work | or **Always**, or **Never**: see [Machining both faces](two-sided.md#when) |
| **Waste round the part (mm)** | 30 | how far the board reaches past the part: the pins are drilled there |

Untick **Leave tabs** for a part screwed or vacuumed down.

## The posts {#posts}

| Post | Saves | Tool change |
|---|---|---|
| GRBL | `.nc` | no tool changer: the spindle stops at `M0` and a comment names the tool to fit; press cycle start |
| Carbide Motion | `.nc` | `M6 T..`: Carbide Motion asks for the tool and, with a BitSetter, measures it; without one, zero Z on the new tool. No `G43`, which it ignores |
| Onefinity / Buildbotics | `.nc` | `T.. M6` runs the controller's tool-change setting (as shipped, a pause asking for the tool): set Z again on the new tool. No `G43`, no `G40` or `G94`, which its firmware leaves out |
| LinuxCNC | `.ngc` | `T.. M6`, with the tool table's length offset (`G43 H..`) |
| Mach3 | `.tap` | `T.. M6` and `G43 H..`; tools 1 to 254; leave "G04 Dwell param in Milliseconds" unticked. Mach4 with its Mach3-compatible settings takes the same program |
| Homag woodWOP (MPR) | `.mpr` | not G-code: see [Panel machines](#panel-machines) |
| Biesse bSolid (CIX) | `.cix` | not G-code: see [Panel machines](#panel-machines) |

The Onefinity post is for the controller Onefinity built on Buildbotics (Woodworker,
Machinist, Journeyman). The Elite series runs a Masso controller: try the GRBL or Mach3
post there, and check the program in the air first.

Every program is in millimetres, absolute, with arcs as `G2`/`G3`. Comments are in the
interface's language, without accents, so no controller is sent a byte it cannot read.

**Save G-code…** asks for one file name. A part with one setup is saved under it; with
two, as `name_setup1.nc` and `name_setup2.nc`, which sort in the order they are run.

## Panel machines: Homag and Biesse {#panel-machines}

> *Not verified on a machine.* Nobody has yet run these two formats on a Homag or a
> Biesse. They are written from what is published about the formats, and the picker, the
> panel and the first comment of every file say so. Open each program in woodWOP or
> bSolid and check every operation before you cut; if it runs, tell us, and the warning
> goes.

A panel router is not sent G-code. Its office software takes the *work* — a bore of this
diameter and depth here, this path routed with that tool — and writes the machine's code
itself, picking the drill from the boring head and the speeds from its tool data. So these
posts write the work:

| Post | Each bore | Each routed path |
|---|---|---|
| Homag woodWOP (MPR) | a vertical bore (`BohrVert`) with its diameter and depth, drilled right through when it reaches the underside | a contour of lines and arcs and a contour milling (`Konturfraesen`) along it, with the tool's number and feed |
| Biesse bSolid (CIX) | a vertical bore (`BV`) with its diameter and depth | a routing (`ROUT`) with the tool's diameter, and its path of lines and arcs |

- A path is the tool centre's, with no compensation for the machine to add: woodCAM has
  already offset it. Ramps, helical holes and passes stay as planned; the plunge at the
  start and the rise at the end are left to the machine.
- The tools are yours to match. A woodWOP contour names woodCAM's tool number, a bSolid
  path only its diameter: give each the machine's own tool before running. The header
  lists every tool with its diameter and speed.
- The frame is the machine's. Both start from the stock's front-left corner. woodWOP
  measures Z up from the board's underside; bSolid measures depths down from the top, from
  reference corner 1 — check it is the front-left one on your machine. `Z0` and
  **Spindle dwell (s)** do not apply.
- Each setup is its own file, as for a router: the board is turned over between them.

## See the toolpaths {#preview}

In the part window, tick **Show toolpaths in the view** in the G-code panel: the cuts are
drawn over the part in each tool's colour, the rapids dashed. With two setups, a box per
setup shows or hides each. The assembly window's G-code panel draws no preview: read its
setups and tools in the panel.

![The G-code panel beside the sample board, its toolpaths drawn over it](docs/img/en/cnc-gcode.png)

## What is not machined, and why {#not-machined}

A program cuts only what a 3-axis router can reach from above the face that is up. The
rest is listed under **Not in the programs**, with the reason, and under **No tool for**
when the library lacks the tool:

- holes and channels in an *edge or an end*: the drill press, a doweling jig, the router
  table;
- a pocket whose outline has curves or inside corners, and a part whose outline is not
  a rectangle: the blank is cut and the shape is left to you;
- fillets, chamfers, revolved shapes and extruded cuts: hand work or another machine;
- square inside corners: the bit leaves its radius, to be chiselled square, as the cut
  sheet says.

## Joints in the programs {#joints}

Asked from the assembly window, a part's programs include its joints' work: dowel holes in
a broad face are drilled, a mortise in a broad face is routed (its round corners listed to
chop square), and a tenon is listed for the table saw or a tenoning jig. A hole in an edge
is listed for the doweling jig.

## Worked example: the bookcase side {#example}

The bookcase from [The cabinet generator](cabinet.md#example), in the assembly window.

1. Pick the left side, “Left side”, then **Shop › G-code**. The panel says one setup, about
   8 minutes: the 5 mm brad-point drill for the 48 shelf-pin holes, the 8 mm drill for
   the four dowel holes, the 6 mm straight bit for the back groove and the 12 mm
   compression bit for the outline, with tabs.
2. **Post**: GRBL, the other settings as they start. **Save G-code…** and name the file
   `left side.nc`.
3. The program begins with its header and the first tool change, and ends with the outline:

```
(woodCAM - GRBL program)
(Part: Left side)
(its back edge toward you and its left end on the left [the cut sheet)
(Stock: 900.000 x 300.000 x 18.000 mm [X x Y x Z])
(Safe Z 15.000, retract Z 3.000)
(T10 5 mm brad-point drill, D5.000 - Shelf pins x48)
G21 G90 G17
G94
G0 Z15.000
(Tool change: fit T10 5 mm brad-point drill, D5.000, then cycle start)
M0
M3 S3000
G4 P2.0
(Shelf pins - hole, T10)
G0 X818.000 Y263.000
…
(Back groove - groove, T2)
…
(Board - outside profile, T8)
…
M5
M30
```

The side lies inside face up, its bottom end on the left (the first dowel holes are at
X 9) and its back edge toward you, as the setup line says: the back groove runs along
Y 13. The header lists each tool once with what it cuts, the 48 shelf-pin holes as
`Shelf pins x48`. The outline cuts the side 299 mm wide, as the cut sheet saws it: its
front edge, 1 mm in from Y 300, takes the band. Lay the board as the program has it —
the preview in the part window shows it — then air-cut it before cutting wood.

## Related pages {#related}

- [Shop output](shop.md): the cut sheet, the stock layout, drawings and DXF.
- [Woodworking operations](operations.md): the operations the programs cut.
- [Joinery](joinery.md): the joints whose holes and mortises the programs include.
- [Simulating a program](simulation.md): the programs run over the blank, with each
  setup's time and every gouge or wood left, before you cut.
- [Nesting for the CNC](nesting.md): a whole assembly's parts nested on sheets, a
  program per sheet.
- [Machining both faces](two-sided.md): turning the board over onto two pins between
  setups.
