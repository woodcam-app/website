---
title: "Finishing schedules"
weight: 37
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "What goes on each part, outside and inside, from its measured faces; litres to buy, bench and drying time, before or after assembly."
source: "docs/user/en/finishing.md"
---
A cabinet is not done when it is glued. Its panels are sanded and given three coats of
varnish, each left to dry before the next; its face frame is flushed, sanded and oiled
once it is on; and somebody has to buy the varnish. **Shop › Finishing** works all of it
out from the model: what goes on each part, how much of each product to buy, the time at
the bench and the days on the drying rack, and which parts are finished before assembly
and which after.

## Open the schedule {#open}

Click **Finishing** on the **Shop** tab, beside **Cost**, or find it with `Ctrl K`. It
opens in the part window and in the assembly window. The top line says the finished
surface, the bench time and the calendar time; then each part, the schedule and, folded
away, the shop's finish library. **Save as PDF** prints the schedule for the bench.

## Areas from the model, not the box {#areas}

Every area is measured on the part as it is modelled, face by face, with its joints cut:

- *Every face counts*: both faces and all four edges of a panel, the walls of a mortise,
  a turned leg's real surface.
- *Hole walls do not*: nobody finishes inside a dowel or shelf-pin hole.
- *Faces another part covers are masked*: where a shelf end meets a side, a tenon's cheek
  sits in its mortise or a back sits in its groove, that area is taken off — glued or not,
  no finish goes there. A part finished before assembly is *masked* there, since glue
  does not hold on a finish; the schedule says how many square metres to tape.

In an assembly each remaining face is *outside* or *inside*. A face that looks at another
part — a carcass side's inner face, a shelf, the back of a door — or sits walled in by
other parts, like the front of a cabinet's back, is inside. The rest is outside.

## What goes on each part {#choices}

Each part has an **Outside** and, in an assembly, an **Inside**:

- **Default for its material** — the shop's default (below);
- **Unfinished** — a hidden face, or a part bought finished;
- or any finish of the library.

**Inside** can also be **Same as outside**. A change is one step `Ctrl Z` takes back, saved
with the part. A part that is a file of its own is opened to change it.

The defaults: a painted part (its **Finish** set to a paint colour) is painted; oak, ash,
beech, birch, cherry, maple, walnut, teak and poplar take hardwax oil; pine, spruce,
Douglas fir and cedar, and plywood and OSB, take water-based polyurethane; MDF, HDF and
particleboard are painted; melamine and HPL are left as they came.

A thin sheet back — 9 mm or less — has its wall side left bare unless you choose
otherwise: the model has no wall, so it is the one hidden face woodCAM guesses.

## Before or after assembly {#when}

**When** is **Auto**, **Before assembly** or **After assembly**. Auto finishes before
assembly every sheet-good part and every flat solid panel (30 mm thick or less, 100 mm wide
or more): tops, shelves, doors and the floating panels of frame-and-panel doors, which must
be finished before they go into their grooves or a bare edge shows when they shrink. It
finishes after assembly solid frame members — legs, rails, stiles, aprons, a face frame —
whose joints are sanded flush once glued, which would cut through a finish put on before.

## The schedule {#schedule}

For each batch — before assembly, after — and each finish in it, the schedule lists the
parts, the area, and the steps with their bench time and the wait after each:

- *Sand through* the grits before the first coat (120, 150, 180 for most finishes);
- each *coat*, denibbed with the finer grit before every coat but the first, then left to
  dry;
- *let it cure* after the last coat.

The *calendar time* of a finish is every coat's drying, then its cure: three coats of
water-based polyurethane at 2 hours each and 72 hours' cure is 78 hours. Finishes on
different parts dry side by side. Parts finished before assembly are assembled once dry;
the job is done when the last after-assembly finish has cured, or the before-assembly cure
has run out, whichever is later.

**To buy** gives each product's litres (quarts in an imperial document): the area × the
coats ÷ the coverage, plus the waste. The same litres are in the
[stock layout](shop.md#stock-layout)'s buying list and its CSV, as rows of kind
*finish, litres*.

## Cost and quote {#cost}

The [Cost panel](costing.md) and the quote price each product in a **Finish** section, its
litres at its price per litre, and take the schedule's bench time as the finishing labour
estimate, unless you type the hours.

## The guide and the shop floor {#guide}

The [assembly guide](assembly-guide.md) opens with *Before the build: sand and finish …*
naming the parts to finish first, and its last step ends with what to finish once it is
together. On the [shop floor](shop-floor.md), a part with nothing to finish has no
*Sanded / finished* tick, and one finished after assembly ticks it after *Assembled*.

## The finish library {#library}

**Finish library** lists the shop's finishes: oil, hardwax oil, water-based polyurethane,
oil-based varnish, shellac, lacquer, paint (primer and two coats) and stain under
water-based polyurethane. For each product you can change the coats, the coverage per coat
in m² per litre, the drying hours before the next coat, the curing hours after the last,
and the price per litre; and the waste, 15 % to start. **Save library** keeps them for every
job, in `finishes.json` in woodCAM's settings folder.
