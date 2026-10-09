---
title: "Simulating a program"
weight: 21
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The programs run over the blank before you cut — play and scrub, each setup's time, and every gouge or wood left."
source: "docs/user/en/simulation.md"
---
**Shop › Simulate** runs the part's CNC programs over the blank before any wood is
clamped: you watch the stock being cut move by move, see how long each setup takes on
your machine, and get a list of every place where the cutters took wood the part keeps or
left wood it does not have. Nothing is sent to the machine.

## Open the simulation {#open}

Click **Simulate** on the **Shop** tab, beside **G-code**, or find it with `Ctrl K`. The
panel opens over the right of the view, and the part is replaced by its blank — the
finished size of the board, as the programs start from it — with the cutter standing
above it.

The run is planned exactly as the G-code panel would write it: the same post, heights,
tabs and spindle dwell, as you last set them there (see [CNC: tools and
G-code](cnc.md#settings)). Change a setting in the G-code panel, then open the simulation
again to see its effect. An edit to the part runs the simulation again from the start.

## Play and scrub {#play}

- **Play** runs the program; **Pause** stops it where it is. Once at the end, **Play**
  starts over.
- The *slider* is the whole run: drag it to any moment, forwards or backwards, and the
  stock shows what is left at that moment.
- The *speed* list plays the run faster than the machine would: ×20 by default, since a
  real program takes minutes.
- The clock under the slider reads "4:12 of 18:40 — setup 2": the moment shown, the
  length of the whole run, and the setup running.

With the panel focused, `Space` plays and pauses, `Home` and `End` go to the start and the
end, and `←` `→` step a hundredth of the run. `Esc` closes the panel and gives the part
back.

The stock is cut from both faces: when the board is turned over for a second setup, the
cuts from below appear on the bottom of the blank. A through hole shows as a hole.

## How long it takes {#time}

Each setup's line gives its time and how many tool changes it has — the first tool of a
setup counts, since the board has just been clamped. The time is your machine's, as
**File › Preferences…** describes it under **CNC router**:

- **Rapid rate** — how fast the machine moves when not cutting; no feed runs faster.
- **Acceleration** — how quickly it speeds up and slows down. Short moves and sharp
  corners never reach their feed, so a pocket full of zig-zags takes longer than its
  length at its feed.
- **Tool change** — how long you take to swap a bit and set its length, or your changer
  takes. The spindle's dwell after each start is added to it.

Turning the board over between setups is your time, not the program's, and is not
counted. The same times are shown in the G-code panel.

## Problems found {#problems}

Under the setups the panel lists what the check found, comparing the simulated stock with
the model column by column, a quarter of a millimetre apart:

- *Gouge* — wood cut away that the part keeps. It names the depth, the size, the
  feature whose toolpath cut it, and where it is in that setup's X and Y, measured from
  the origin the G-code uses. A gouge means the program is wrong: do not run it, and
  report it.
- *Wood left* — wood the part does not have. Most of it is expected: the corners of a
  square pocket a round bit cannot reach, a roundover or a chamfer left for the hand
  plane or the router table, a feature the G-code panel lists as not machined. Each is
  named with its size and place, so you know what to finish by hand.

Gouges come first, the deepest first. Click a problem to frame it in the view: the view
turns to it and draws a red box round it. When nothing is found, the panel says the
programs cut the part as modelled.

A difference narrower than the check's column, or shallower than a tenth of a
millimetre, is not reported; nor is the wood an edge band will replace, since the outline
is cut short by the band's thickness on purpose (see [Edge banding](edge-banding.md)).

## What the simulation does not show {#limits}

The simulation is the programs' geometry. It does not know your clamps, your spoilboard's
flatness, a bit that deflects, or a tab that breaks; it does not cut a part that moved.
Check the clamps against the safe and retract heights, and the first cut by eye, as
[Before you cut](cnc.md#safety) says.

## Related pages {#related}

- [CNC: tools and G-code](cnc.md): the settings the run is planned with, and the
  toolpath preview.
- [The drilling guide](drilling-guide.md): the same holes and cuts, for the drill press
  and the hand router.
