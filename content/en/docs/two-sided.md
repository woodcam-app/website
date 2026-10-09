---
title: "Machining both faces"
weight: 27
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A board or a sheet turned over end for end onto two dowel pins between its setups."
source: "docs/user/en/two-sided.md"
---
A part with work on both broad faces — a shelf with pin holes on top and a groove
underneath, a door with hinge cups inside and a pull pocket outside — is cut in two
setups. The board is turned over between them onto two dowel pins, so the second face's
work lands exactly where the model has it, without measuring or zeroing again.

## When the board is turned over {#when}

The **G-code** panel turns the board over by itself when both faces have work: the face
with less work is cut first, the other last, and the outline is always cut in the last
setup, so the part stays held in the board for everything else. The first face can take
holes, pockets, grooves, dados and rabbets; never the outline.

Under **Turning over** in the settings, **Turn the board over** chooses:

| Choice | Means |
|---|---|
| **When both faces have work** | the default |
| **Always** | two setups even when only one face has work, the first only drilling the pins |
| **Never** | one setup: the other face's work is listed under *Not in the programs*, for after the part is cut free |

## The pins {#pins}

Two Ø8 mm dowel pins hold the board for the second setup. The first setup drills their
holes before anything else, through the waste and 10 mm on into the spoilboard:

- on the line the board turns about, halfway along its length (X);
- one past the front edge and one past the back edge, clear of the outline's cut by 3 mm.

The board must therefore be bigger than the part. **Waste round the part (mm)**, 30 mm to
start, says how far your board reaches past the part on every side; with a 12 mm outline
bit the pins need 26 mm. Both setups' lines and both programs' headers give the pins' X and
Y, the same numbers in both.

## Turn the board over {#turn}

![The board seen from above: the part inside its waste, its left end shaded, the axis it turns about dashed across it with a pin in the waste at each end, and an arrow taking the left end over to the right](docs/img/two-sided-flip.svg)

Between the setups, at the machine:

1. Run setup 1. It drills the two pin holes first, then cuts the first face's work. Do
   not move the origin afterwards.
2. Lift the board and turn it over *end for end*, about Y: the left end goes to the right,
   the front edge stays toward you. The G-code panel shows the same picture on the
   setup after the turn.
3. Set a Ø8 dowel pin in each pin hole of the spoilboard. Cut them no longer than the
   board's thickness and 10 mm, so they stay below the top.
4. Press the board down over both pins and clamp it.
5. Run setup 2, with the same origin and Z0. Its work and the outline land where the
   model has them.

Each setup is a program of its own: **Save G-code…** writes `name_setup1.nc` and
`name_setup2.nc`.

## When it is refused {#refused}

The board is not turned over, and the first face's work is listed under *Not in the
programs* with why, when:

- the waste is too small for the pins: the reason gives the millimetres they need — make
  the board bigger and raise **Waste round the part**;
- the tool library has no 8 mm drill, nor an end mill to cut the hole as a helix, deep
  enough for the board and the spoilboard: add one in the [tool list](cnc.md#tool-library).

## Nested sheets {#sheets}

[Nest for CNC](nesting.md) turns a whole sheet over the same way when a part on it has
work on its other face. Setup 1 has the sheet's underside up and cuts every part's
other-face work, after drilling two pins on the sheet's centre line, at least 200 mm
apart, in waste clear of every part. The sheet is turned end for end onto the pins, and
setup 2 cuts the rest and the outlines. The sheet's programs are saved as
`name_setup1.nc` and `name_setup2.nc` (`name_sheet2_setup1.nc`… with several sheets).
When the centre line has no room for the pins — a part across it — or **Turn the board
over** is **Never**, the other face's work is listed for after the parts are cut free.

## Related pages {#related}

- [CNC: tools and G-code](cnc.md): setups, the origin, the settings and the programs.
- [Simulating a program](simulation.md): both setups run over the blank, the second from
  below.
- [Nesting for the CNC](nesting.md): parts nested on sheets, a program per sheet.
