---
title: "woodCAM user guide"
weight: 0
source: "docs/user/en/index.md"
---
woodCAM designs wooden furniture the way a shop builds it: panels are cut, grooved,
rabbeted and drilled by named operations, and every one of them reaches the cut list, the
drawings and the machine as the operation it is.

## Start here {#start}

- [Getting started](getting-started.md): the window, units, preferences, saving and
  getting your work back after a crash.
- [Your first part](first-part.md): a side panel, from a sketch to a groove for the back.

## Modelling {#modelling}

- [Sketching](sketching.md): the drawing tools, snapping, dimensions and editing.
- [Features](features.md): extrude, cut, revolve, fillet and chamfer, and what to do when
  a step fails.
- [Woodworking operations](operations.md): groove, rabbet, dado, pocket, circular groove,
  drill and line bore, and what each prints on the cut sheet.
- [Patterns and mirror](patterns.md): a hole or a cut repeated in a row, round a centre
  or on the other side.
- [Parts from stock](stock.md): a 2x4, a batten or a plywood panel at its real size, and
  the stock catalog.
- [Files from other CAD programs](import.md): STEP parts and assemblies opened, drilled
  and saved as woodCAM files, SolidWorks files brought in as STEP, and a part exported as
  STEP, STL or 3MF.
- [Parameters and expressions](parameters.md): sizes that follow a named value.
- [Configurations](configurations.md): one part or assembly in several sizes, from a table.
- [Scripts](scripting.md): a part or a generator's assembly built by a short program, run
  as one step to undo.
- [Edge banding](edge-banding.md): banded edges and the size to saw.
- [Joinery](joinery.md): dowels, mortise and tenon, pocket screws, biscuits, Dominos,
  dovetails, box joints, and carcass hardware.
- [Templates](templates.md): a routing or drilling template made from a sketch, for a
  copy ring or a bearing bit, and printed full size.

## Assemblies and the shop {#shop}

- [Assemblies](assemblies.md): placing parts, mates, moving parts, the exploded view and
  the interference check.
- [Woodworking checks](checks.md): solid wood glued or screwed across its grain, a panel
  short of room in its grooves, or a shelf that will sag under its load, warned of before
  the glue goes on.
- [Load test](load-test.md): weights in kg or lb put on faces, and where the piece bends,
  what each support carries and where it would break.
- [Sub-assemblies](sub-assemblies.md): a drawer of its own file placed whole in a chest,
  moved and mated as one, and built twice in the shop output.
- [The cabinet generator](cabinet.md): a whole carcass from its sizes, with a bookcase
  worked end to end.
- [The table generator](table.md): a top on four legs and aprons from its sizes, square,
  tapered or turned legs, and buttons that let the top move.
- [The kitchen run](kitchen.md): base and wall cabinets along a wall from one form,
  fillers, toe kick and countertop, and an L corner with a blind-corner cabinet.
- [The bed generator](bed.md): a bed around an EU or US mattress, side rails on brackets
  or bed bolts, slats or a platform, and a headboard.
- [The chair generator](chair.md): a side chair with a trapezoid seat, its side rails
  tenoned at their angle, rear legs bent back, a solid or slip seat, a back of rails or slats.
- [Shop output](shop.md): cut sheets, stock layout, drawings, DXF and the bill of
  materials.
- [CNC: tools and G-code](cnc.md): the tool library, setups, the three posts, the
  toolpath preview, and what to check before cutting.
- [The drilling guide](drilling-guide.md): every hole and cut walked one setup at a
  time, for the drill and the router, and the PDF for the bench.
- [Simulating a program](simulation.md): the programs run over the blank before you
  cut — play and scrub, each setup's time, and every gouge or wood left.
- [Nesting for the CNC](nesting.md): a whole assembly's sheet parts nested on sheets, a
  program per sheet, holes first and outlines last.
- [Costing and quotes](costing.md): the job priced line by line — stock, banding,
  hardware, CNC time, labour — with margin, VAT and total, and a quote as PDF.
- [Saw sequence](saw-sequence.md): the stock layout cut by cut — track saw, then table
  saw, rips before crosscuts — with the fence list.
- [Part labels](labels.md): a label for every piece, with its size, bands, sheet and a
  QR code, on a thermal roll or Avery sheets.
- [Matching grain](grain-matching.md): a drawer bank or a door pair cut side by side from
  one sheet or board, in order, bracketed and numbered 1/n on the layout and the labels.
- [Board photos](board-photos.md): a real board photographed and calibrated by its
  corners, its defects marked on the picture, and parts placed on its figure for the
  layout to cut there and the 3D view to show.
- [Shop floor on a phone](shop-floor.md): the job shared with the shop's phones — each
  label's QR code opens its part's page — and every piece ticked off stage by stage.
- [Client presentation](client-share.md): one offline web page to e-mail to the client —
  the design in 3D, the quote, your terms — and their approval read back and kept.
- [Glue-ups](glue-up.md): a top glued up from strips — how many, their order and rings,
  the clamps and cauls — and an assembly's glue-ups split by the glue's open time.
- [Finishing schedules](finishing.md): what goes on each part, outside and inside, from
  its measured faces; litres to buy, bench and drying time, before or after assembly.
- [Machining both faces](two-sided.md): a board or a sheet turned over end for end onto
  two dowel pins between its setups.
- [The assembly guide](assembly-guide.md): the illustrated steps for the bench, and the
  printable booklet.
- [Showing your work](presentation.md): the backdrop colour, the room preview and a
  rendered still to save as PNG.

## Reference {#reference}

- [Examples](examples.md): the example parts and the cabinet the pictures are made from.
- [Troubleshooting](troubleshooting.md): what to do when a feature fails, a file will not
  open, or woodCAM reports an internal error.

## Using this guide {#using}

Open the guide at any time with `F1` or **Help › User guide**. It is built into the app
and works without a network.

- **Contents**, on the left, lists every page and its sections.
- **Search** finds a word on every page, whatever its accents: `etagere` finds
  *étagère*.
- **Back** and **Forward** retrace the pages you have read, as in a browser. `Alt ←` and
  `Alt →` do the same.

![The guide beside the model: the contents on the left, the page on the right](docs/img/en/index-guide.png)

The guide follows the interface's language (**File › Preferences…**). A page that is not
translated yet is shown in English, with a note saying so.

> Every example in this guide is built by a script from the same code as the app, so the
> pictures show what your version draws.
