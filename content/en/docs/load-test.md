---
title: "Load test"
weight: 17
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Weights in kg or lb put on faces, and where the piece bends, what each support carries and where it would break."
source: "docs/user/en/load-test.md"
---
**Load test** puts weights on a part or an assembly and shows what they do to it: where it
bends, how far, what each foot or support carries, how hard each joint is worked, and where
the wood would break. It is in the **Inspect** group — on the **Shape** tab of a part, on
the **Assemble** tab of an assembly — and `Ctrl K` finds it.

A load test is a check, not a promise. It works the piece out as wood behaves the day the
weight goes on, with a safety factor on top; it does not know about a knot, a glue line
starved of glue, years of creep, or a leg kicked sideways. Read it as an experienced
woodworker's eye would read the piece — and where it says *close*, build it stronger.

## Put weights on it {#weights}

Click **Place weight**, then click the face the weight sits on: the weight is centred where
you clicked. Its mass and shape are the fields under the buttons — a rectangle
(width along the part, depth across) or a circle — set before you click, or after: click
a weight in the list to load its values into the fields, change them, and **Apply** puts
them back on it. The × beside a weight removes it.

Type the mass as you would say it: `20`, `20 kg`, `500 g`, `45 lb`, `45#`. A bare number
is kilograms in a metric document and pounds in an imperial one; a unit typed with it
always wins. Sizes are in the document's units.

A weight always pulls straight down, whichever way its face looks: one on the side of a
rail hangs from it, as a coat does from a hook.

The weights are saved with the document, and every change is an undo step. A weight
follows its face through edits: a shelf made deeper keeps its weight where it was put, and
one left hanging off a face made smaller lands on the face's nearest point.

## Supports {#supports}

What touches the lowest level of the piece **stands on the floor** there: the floor
pushes up and never holds down, so a leg that would lift does lift. It grips sideways, so
the piece does not slide away. Untick **Stands on the floor** to test a piece held some
other way.

**Hold a face**, then a click on a face, holds that face still, as if it were screwed to a
wall: a wall cabinet hangs from its back that way, a shelf bracket from its upright.

## How parts hold each other {#joints}

In an assembly, two parts that touch are tied across the faces that touch:

- a joint — dowels, mortise and tenon, biscuits, Dominos, dovetails, box joints — or a
  **weld** holds them together outright; pocket screws are counted as screwed;
- parts with **no joint** between them follow **Parts with no joint**: *held together*
  (the default — most assemblies are drawn with mates and no joint features, and are built
  to hold together), or *only resting*: they push on each other but never pull, and slide
  freely. Choose *only resting* to see what a shelf lying on its pins, or a top sitting on
  its frame, does on its own.

A dowelled or mortised joint that the [joint strength check](checks.md#joint-strength) can
put a figure on is measured against that capacity too.

## Run the test {#run}

Click **Run test**. A cabinet takes a few seconds; **Stop** cancels. **Detail** sets how
finely the parts are cut into cells: *Coarse* is quickest and enough to see where the piece
bends and what carries the weight; *Fine* sharpens the stress at joints and corners and
takes several times longer. **Count the parts’ own weight** adds what the wood itself
weighs.

Any change to the model after a run takes the answer off: run the test again.

## Read the answer {#answer}

The verdict says how hard the hardest-worked place in the piece is worked, *as a share
of its strength with the safety factor applied* (the joint strength check's factor, 3 by
default, set in File › Preferences):

- **Holds**: under 70 % of its strength used;
- **Holds, just**: 70 % to 100 % — it would not fail, but there is less margin than the
  factor asks for;
- **Would break**: past 100 % — the stress, times the safety factor, is more than the wood
  takes there. The list says by how many times.

Every part is coloured by the strength it uses: green at nothing, yellow at half, red
where it breaks, dark crimson past twice over. **Colour by**: **movement** shows instead how far
each place moves, blue to red. **Deformed shape** bends the model into the shape it takes
under the weights, exaggerated so it can be seen — the panel says how many times.

The lists under the verdict, each line clickable to frame its place in the view:

- **Hardest-worked places**: each with how the wood would fail there — bending or pulling
  along the grain (the board snaps), splitting along the grain, denting across it, pulling
  apart through a sheet's thickness, or shearing;
- **What each support carries**: the mass each part standing on the floor, or each held
  face, takes — this is where the weight goes;
- **Joints and contacts**: the force through the faces where two parts meet — pulling
  apart, pressing together, sliding, bending — and, for a joint with a capacity, the share
  of it used. A resting contact that lifts off in places says so.

In the view the weights are drawn in blue with an arrow down, held faces in orange, the
supports' pushes as green arrows, the worst places ringed and each joint a dot in its
colour.

## What is worked out, and from what {#method}

The parts are cut into small bricks on a grid fitted to each part, a few millimetres to a
couple of centimetres across depending on **Detail** and the size of the piece, and the
bricks are worked out as linear-elastic finite elements — the method engineering software
uses — with the wood stiff along its grain and soft across it. A thin panel bends
correctly even one cell thick.

The figures are the USDA Wood Handbook's for solid woods (modulus of elasticity, modulus
of rupture, tension and compression across the grain, shear along it, at 12 % moisture),
makers' and EN figures for plywood, MDF, particleboard and OSB, and data-sheet figures for
plastics and metals. Bending and pulling along the grain is measured against the modulus
of rupture, which is what a tested shelf breaks at.

What it leaves out: buckling (a long thin leg bending sideways under its own load), creep
over the years ([Shelf sag](checks.md#shelf-sag) counts that), fasteners and glue lines
beyond what the joint strength check knows, and friction between parts that only rest. A
curved part is stair-stepped on the grid, and its corners read a little high; a stress at
a sharp inside corner keeps rising as the detail gets finer, as it does in the real piece.
