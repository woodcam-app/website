---
title: "The drilling guide"
weight: 26
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "Every hole and cut walked one setup at a time, for the drill and the router, and the PDF for the bench."
source: "docs/user/en/drilling-guide.md"
---
**Shop › Drilling guide** walks you through every hole and cut of the part, one setup at a
time, for the drill press or the hand drill: which face is up, which bit, where the depth
stop goes, and where each hole is from one marked corner. It is made from the part's
features, never typed, so it follows every change you make.

## Open the guide {#open}

Click **Drilling guide** on the **Shop** tab, or find it with `Ctrl K`. The panel opens
beside the model: the list of steps on its left, the step showing on its right. The model
turns to face the step's face and lights its holes and cuts.

**‹ Previous** and **Next ›**, or `←` and `→`, move between steps; `Home` and `End` go to
the first and the last; a click in the list jumps to a step. A part with no hole or cut on
a face says there is nothing to guide.

## One step, one setup {#steps}

A step is everything you can drill without touching the machine: one face up, one bit in
the chuck, one depth stop. Its title says all three — "Top face — Ø8 mm brad point bit,
depth stop 12 mm — 4 holes". Holes that differ in face, bit, diameter or depth are
different steps.

The steps go face by face, in the order that turns the board least: the top first, then
the bottom, the edges and the ends. On a face, the smallest bit comes first and the depth
only ever increases, through holes last. Inside a step the holes are numbered in a
zigzag from the marked corner, row by row, so the drill moves to its neighbour each time.

A round extruded cut — one whole circle cut into the face — is drilled with the holes, as
the hole it is: with a brad point under 15 mm, a Forstner bit up to 50 mm, and a hole
saw when it goes through and is wider than that. It joins the holes of the same bit,
size and depth in one step. A blind circle wider than 50 mm has no bit that leaves its flat
floor, so it stays a router step (see [below](#tap-cut)). The cut sheet lists these
circles with the holes, and the tool list names their drill.

The tool line names the bit from your tool library (see [CNC: tools and
G-code](cnc.md#tool-library)). A through step tells you to put a backer board under the face, so
the bit does not tear out the far side.

## Reading the positions {#positions}

Every position is measured from the corner marked ▲ on the step's drawing, both
distances, never from the hole before — the way you hook a tape on the corner. The drawing
is the face as you see it from above, never mirrored, and the list under it gives each
hole or cut its two distances, in the order you drill them.

The same corner is the one the [drawing](shop.md#drawing)'s machining sheets measure
from, so the sheet and the guide always agree.

## Turning the board {#flips}

The first step of each face says how to turn the board to it: over on its length, end for
end, or onto the face that goes down, then which face is up, which faces you, and where
the ▲ corner is. A small picture shows the board as it lies, the face up shaded and the
corner ringed.

## Tapping and routing {#tap-cut}

A threaded hole is drilled at its tap-drill size with the face's other holes, then tapped
in a step of its own once the face's drilling is done: "Top face — tap M6×1, 15 mm deep".

A counterbored or countersunk hole is drilled at its pilot size with the face's other
holes, then given its head with the second bit in a step of its own, one per head size,
before any tapping: "Top face — counterbore ⌀10 mm, 6 mm deep — 2 holes" with the Forstner
bit, "Top face — 90° countersink ⌀9 mm — 1 hole" with the countersink bit.

Grooves, rabbets, dados, pockets, circular grooves and extruded cuts too wide or too
oddly shaped to drill come after the face's holes, each
named by what it is and grouped by width and depth, with the router bit the library
chose. Each cut is placed by its near corner or its centre from ▲.

Edge profiles — a roundover, cove, ogee, bead, chamfer or thumbnail — come last, once
every face is drilled and cut, listed under the steps as the router table is set up: the
bit, how many edges and how far in all, in how many passes, how the board lies (the
profiled face down on the table with the bearing on the edge, or on its edge when the
profile is turned over) and the library's bit, or that the library has none.

## Ticking steps off {#ticks}

Tick a step once it is done, in the list or under its drawing, or press `Space`. The ticks
are kept for this part's file on this computer, by the step's setup rather than its
number: adding a hole on another face inserts a step, and your ticks stay where they were.
The guide opens on the first step not ticked.

## Changing the order {#order}

The planned order suits most boards, not every shop. Drag a step up or down the list, or
press `Alt+↑` / `Alt+↓` to move the step showing. In an assembly a step stays on its board;
drag a board by its heading, or press `Alt+Shift+↑` / `Alt+Shift+↓`, to drill it at another
time. The order is saved with the part or the assembly, goes on the undo history, and the
PDF follows it. How to turn the board is said again wherever the order changes face.

Any order is allowed, but a step that cannot be worked where it is put is marked ⚠ and
says why: a counterbore, countersink or tap before its holes are drilled, or a hole drilled
after a larger bit has already bored the same spot. A hole added later takes the place the
planner gives it. **Planned order**, under the list, puts everything back.

## An assembly {#assembly}

In the assembly window the same command walks every part that has holes or cuts, with the
holes its joints drill. Boards drilled alike — the same size and wood, every position the
same from ▲, like a cabinet's two sides — are one run: "Left side, Right side — 720 mm ×
560 mm × 18 mm — drill 2 like this". The list is headed by each board, and its ticks are
kept board by board. Parts with nothing to drill are left out.

## Millimetres or inches {#units}

**mm** and **in** at the top of the guide read it — its words, its drawings and its PDF —
in millimetres or in inches, whatever the part was drawn in; the part keeps its own units.
The choice is kept for that file, so a metric board drilled in an inch shop opens in
inches again; ticks stay where they were.

## Printing {#print}

**Save as PDF** writes the guide to take to the bench: a first page with the boards, the
bits and tools to have to hand and every step in order, then one A4 page per step. The
file is offered as "Side panel drilling guide.pdf". `Ctrl K` finds it too.

## What is not in the guide {#not-guided}

A feature that did not build has nothing to drill: the guide names it, and walks the rest.
A hole drilled at an angle, a line bore and joint work set out from the cut sheet's marks
are listed under the steps as not guided, with the reason; see the
[cut sheet](shop.md#cut-sheet) for those.
