---
title: "The assembly guide"
weight: 28
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The illustrated steps for the bench, and the printable booklet."
source: "docs/user/en/assembly-guide.md"
---
**Shop › Assembly guide**, in the assembly window, turns the assembly into the kind of
manual a flat-pack piece comes with: what is in the box, then one picture per step, the
new part drawn bold with an arrow, the glue and the fasteners shown where they go. It is
written from the mates and joints, never typed, so it follows every change to the piece.

## Open the guide {#open}

Click **Assembly guide** on the **Shop** tab. A large assembly takes a moment to draw; you
can close the panel and come back. The pages are:

1. the **Inventory**, on one A4 sheet or more;
2. one page per step, in the order of the **Assembly steps** list.

**‹ Previous** and **Next ›**, or `←` and `→`, turn the pages; the list of pages jumps to
one. Drag to pan the page, the wheel or `+` and `−` to zoom, `0` to fit, and click a round
detail to enlarge it.

## The inventory {#inventory}

Every part by its letter — A, B, C, as the bill of materials letters them — with a
picture, how many and its finished size, in the units the part is saved in; every piece of hardware drawn at full size with
its count; and the tools the steps need, glue and clamps included. Check you have it all
before step 1.

## The steps {#steps}

Each step says what to add and how it is held: "Step 2: Fit Top to Left side by dowels
(2 dowels Ø8×30 mm “Left side to top”)". Under the sentence:

- how to lay the work ("Lay it on its left side"), and **Two people for this step** when
  what goes in weighs 25 kg or more or is 1.8 m or longer;
- where to glue and how long to clamp, or "no glue";
- the problems: a joint that failed is named on its step, and the rest of the guide still
  comes out.

A step that checks rather than adds — "Check it is square: measure both diagonals" —
comes once the carcass is closed, while the glue can still be adjusted.

A part that no mate holds but that is grounded where it sits — a shelf on its pins — goes
in by the last step, once what it rests on stands.

**Show the step as**: **Picture**, the step drawn as a printed manual draws it, or
**Live 3D**, the assembly in the view as it stands after the step, the new part picked,
to turn and zoom with the mouse (`3`).

## Change the order, merge steps {#order}

The steps come in the order woodCAM plans, but the order is yours to change. What you
change is saved with the assembly, and the drawing, the guide and its booklet all follow
it.

- To move a step, drag it to its new place in the steps list beside the view, or in the
  guide's list of pages. **Move up** and **Move down** are on its right-click menu too.
- To merge steps, pick several with `Ctrl`-click (or `Shift`-click for a run) in either
  list, then right-click one and choose **Merge steps** (also in command search,
  `Ctrl K`). The merged step takes the place of the first one, places all its parts in
  one picture with one tick box, and names every part — "(×10)" when it is the same part
  ten times, as when one file was imported ten times over.
- **Unmerge**, on a merged step's right-click menu, splits it back.
- **Reset to automatic order** puts every step back where woodCAM planned it and undoes
  every merge.

Each change is one **Undo**.

A step always comes after what it is fitted to. While you drag, the places a step cannot
go are greyed, and the tooltip says why: "Needs step 3: Left side" when it would come
before the part it goes onto, "Step 5: Shelf needs it first" when a later step goes onto
it. Steps that fit one into the other cannot be merged either. A sub-assembly's steps —
a drawer box built on its own — move among themselves only.

If you later change a mate so that a saved order no longer works, the steps concerned go
back to the planned order and a note under the steps says which and why; the rest of
your order stays.

## Glue or dry fit {#glue}

Whether a step says to glue follows, strongest first:

1. a knock-down fitting — a hinge, a slide, a cam lock, a confirmat, a shelf pin — means
   no glue: it has to come apart, or move;
2. the joint's **Glue at assembly** ([Joinery](joinery.md#glue)): **Never glue**, then
   **Dry fit, no glue**, then **Glue**;
3. otherwise every joint is glued, except a panel in a groove, which floats so it can
   move with the seasons.

Only faces that touch are glued, and the step says how long to clamp: 30 minutes in the
clamps, 24 hours before the joint takes a load (yellow PVA).

## At the bench {#bench}

Tick **Done** (`Space`) as you finish each step; the guide counts "3 of 6 done". The ticks
are kept for that assembly file, so you can close woodCAM and carry on tomorrow.

## Print it {#booklet}

- **Save as PDF** writes the booklet: a cover with the finished piece, the inventory, two
  steps to an A4 page, every page numbered. Print it for the bench or send it with a kit.
- **Save steps as SVG** writes one file per step into a folder you choose, named so they
  sort in order: for a web page, or your own layout.

## Worked example: the bookcase {#example}

The bookcase from [The cabinet generator](cabinet.md#example): **Shop › Assembly guide**.
Its inventory is the six parts A to F, the eight dowels and the tools:

![The bookcase's inventory: parts A to F with their sizes, eight dowels, glue, clamps, a mallet and a tape](docs/img/en/assembly-guide-inventory.svg)

Step 1 lays down the left side. Then the top and the bottom are glued and doweled to it,
the right side goes on, the carcass is checked for square, and the back slides into its
grooves without glue. The two shelves come last: shelves on pins have no mate, only their
weight holds them, so the guide sets them on their pins once both sides stand.
The first steps of the default cabinet are drawn in [Examples](examples.md#steps).

## Related pages {#related}

- [Assemblies](assemblies.md#steps): the mates the steps are written from.
- [Joinery](joinery.md): joints, glue and hardware.
- [Shop output](shop.md#assembly-drawing): the assembly drawing with the same letters.
