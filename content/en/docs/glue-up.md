---
title: "Glue-ups"
weight: 36
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A top glued up from strips — how many, their order and rings, the clamps and cauls — and an assembly's glue-ups split by the glue's open time."
source: "docs/user/en/glue-up.md"
---
A dining top 800 mm wide does not come out of one board. It is glued up from strips:
ripped a little wide, their edges jointed straight, laid side by side with their growth
rings alternating, glued, clamped across with clamps above and below, kept flush with
cauls, then ripped and crosscut to size once dry. And a table base or a carcass is not
glued in one go either: PVA stays workable for about ten minutes, and four mortise and
tenons take longer than that to glue and clamp. **Shop › Glue-up** plans both.

## Glue up a panel from strips {#panel}

Click **Glue-up** on the **Shop** tab, beside **Print labels**, or find it with `Ctrl K`.
The window lists every part made from strips, and every solid-wood part wide enough that
it probably has to be — wider than the widest board of its wood on the
[stock layout](shop.md#stock-layout)'s rack, or wider than 250 mm when the rack has none
— marked *suggested*. Click **Glue up from strips** on one to make it a glued panel. It is
one step that `Ctrl Z` takes back, and it is saved with the part: the part's shape does not
change, only how the shop makes it.

For each glued panel the window says, and draws:

- *The strips.* How many, and how wide to rip them: the panel is glued up 12 mm wider
  than finished and 50 mm longer, divided into strips no wider than **Widest strip**
  (150 mm to start, since a wider flat-sawn strip cups more) nor than the widest board on
  the rack. Each strip is ripped 3.2 mm wider than it is glued, and jointed back to it;
  widths are rounded up to the half millimetre a fence is set to.
- *The order across the panel*, strip by strip — A, B, C… — with which way its growth
  rings face: *heart down* (the rings arc like ∩ on its end) or *heart up* (∪). They
  alternate, so each strip's cup works against its neighbour's. Untick **Alternate the
  growth rings** to lay them all the same way, as some makers prefer for the look.
- *Your sequence.* Move a strip with ↑ and ↓ to put the colour and the figure where you
  want them, give it a note ("dark", "sapwood edge", "the curly one") and **Flip** it
  to turn it over from the alternation. **Save** keeps the order, the notes and the
  settings.
- *The clamps*, at most 250 mm apart and the end ones 50 mm in, *alternately below and
  above the panel* — clamps on one side only bow it — and how far they must open.
- *The cauls*: a pair, above and below, at each end and between at most 600 mm apart,
  each 100 mm longer than the panel is wide, waxed or taped, with a clamp at each end.
- *The time.* Every edge joint takes about a minute, and putting the clamps on three.
  When that is more than the glue's open time, the panel is glued in groups that fit — say
  strips A to E, then F to J — and the groups are joined once they are out of the clamps.

**Strips** sets the count yourself — more for a more stable panel, fewer for wide figure —
and the window warns when that makes a strip wider than your boards. **Glue** is the
panel's own glue. **One piece** makes the part a single board again.

In the assembly window, a part stored in the assembly — every generated table, cabinet,
bed — is changed right there. A part that is a `.wcam` file of its own is opened with
**Open part** and glued up there.

### On the stock layout and the cut sheet {#outputs}

The [stock layout](shop.md#stock-layout) lays a glued panel out *as its strips*: one row,
"Top, strip", as many as the panel takes times the copies, at their rip width and glue-up
length. With [Rough lumber](shop.md#rough-lumber) on, the strips are planned on your rough
boards and the rough stock you listed, and laid out as rough blanks; the jointing comes
from the milling allowances there, not twice. The [cut sheet](shop.md#cut-sheet) says
"glue up the blank from 6 strips first", and the [assembly guide](assembly-guide.md)'s
first page reminds you to glue the panel up before the build.

## Assembly glue-ups {#sessions}

In the assembly window the glue-up window also has the assembly's **Glue** and the
**Minutes per simple joint** you take (2 to start). **Apply** saves them with the assembly
as one step.

| Glue | Open time | In the clamps | Before a load |
|---|---|---|---|
| PVA (yellow) | 10 min | 30 min | 24 h |
| Polyurethane | 20 min | 2 h | 24 h |
| Epoxy (slow) | 30 min | 8 h | 24 h |
| Liquid hide glue | 25 min | 12 h | 24 h |

Each glued step of the guide is timed by its joints: a butt joint, a dado or a rabbet half
a simple joint; dowels, biscuits and Dominos three quarters, and a little more for each
one; a mortise and tenon one; dovetails and box joints one and a half — then three minutes
to clamp up. The steps are put together into *glue-ups*, in the guide's order, as long as
they fit the glue's open time. A sub-assembly built apart — a table's end frame — is never
glued in the same session as the rest, since it has to be out of the clamps before it goes
in; two frames built alike are glued one after the other when both do not fit at once.

The window lists each glue-up with its steps and its minutes. One that does not fit even
alone is marked: use a glue that stays open longer, or glue it in parts. The
[guide](assembly-guide.md) says the same on the steps — "Glue-up 2 of 3: about 7 min…
Start it once glue-up 1 is out of the clamps." — and its clamping note gives the chosen
glue's time ("Clamp for 8 hours" with epoxy).

**Save as PDF** prints the whole sheet: the panels' lines, the glue-ups, then a page per
panel with its drawing from above and from the end.

The reasons for every figure here are in the design notes of the glue-up planner.

## Related pages {#related}

- [Shop output](shop.md#stock-layout): the stock layout the strips are laid out on.
- [Rough lumber](shop.md#rough-lumber): planning strips on the boards you have.
- [The assembly guide](assembly-guide.md): the steps the glue-ups are made of.
- [Matching grain](grain-matching.md): parts cut in sequence from one board.
