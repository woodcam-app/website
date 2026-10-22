---
title: "Parts from stock"
weight: 7
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "A 2x4, a batten or a plywood panel at its real size, and the stock catalog."
source: "docs/user/en/stock.md"
---
Most parts start as something bought: a 2x4, a batten, a sheet of plywood. woodCAM keeps
a catalog of that stock by the name you buy it under and the size it really is, and makes
a part from an entry in two clicks. A 2x4 is modelled at its actual 38.1 × 88.9 mm
(1 1/2" × 3 1/2"), not at two inches by four, so a dado cut for it fits.

## A new part from stock {#new-part}

**File › New part from stock…**, or **New part from stock…** on the welcome screen,
opens the stock picker.

1. Type in the search box to narrow the list: `2x4`, `ply 18`, `chevron`, `spruce`.
   Every word must match the name, the family, the material or the size. Lumber is
   listed first, then sheets; the stock of your region (from the units in the
   Preferences) comes first, and the other region's after it.
2. Click an entry. Lumber asks for a **Length**, offering the lengths it is sold in; a
   sheet asks for a **Width** and a **Length**. Type any length the part needs, in the
   units of the Preferences, or an expression.
3. **Create** puts the part on screen in place of the one there, asking first if that one
   has unsaved changes.

The part is an ordinary part: a rectangle on the Top plane extruded upwards. It is named
after its stock ("2x4 × 1200 mm"), made of the entry's material, with its grain along the
length. Its three sizes are parameters — `length`, `width` and `thickness` — so the
[Parameters](parameters.md) panel lengthens the board like any other part.

## Add stock to an assembly {#add}

In the assembly window, **Assemble › Add stock part…** opens the same picker. **Add**
places a part cut from the entry beside what is already there, stored in the assembly,
as **Add open part** does. Sizes are typed in the assembly's units.

## Change a part's stock {#switch}

With nothing selected, the Properties panel of a part made from stock shows its
**Stock**. Pick another entry to cut the part from it instead: a 2x4 becomes a 2x6 in one
undo step. The thickness and, for lumber, the width follow the new section; the length
stays. Holes, grooves and cuts placed on its faces follow the faces they were placed on.
A part still carrying the name its stock gave it is renamed with it. Lumber switches
among lumber, sheets among sheets.

## Keep the catalog {#catalog}

The catalog ships with two regions, always both available:

- North America: boards 1x2 to 1x12 and dimensional lumber 2x2 to 2x12 and 4x4 at
  their dressed sizes (the American Softwood Lumber Standard), in 8, 10, 12 and 16 ft
  lengths; plywood 1/8" to 3/4" at the thickness actually sold (3/4" is 23/32") on 4 × 8 ft
  sheets.
- Metric: planed tasseaux, chevrons, bastaings and madriers in their stocked lengths;
  plywood, birch plywood, MDF, particleboard, melamine board and OSB in their common
  thicknesses on 2440 × 1220, 2500 × 1220, 2500 × 1250, 2800 × 2070 and 3050 × 1525 sheets.
- Rough lumber, in its own group: 4/4, 5/4 and 8/4 hardwoods and the sawmills' 27, 34
  and 54 mm. It is milled into parts by the stock layout's
  [Rough lumber](shop.md#rough-lumber) mode, never modelled: **Create** refuses it, and
  its thicknesses are not offered as a part's.

It is yours to keep. In the picker, with an entry picked:

- **Hide** takes it out of the list; **Show hidden** lists it again, with **Show** to
  bring it back.
- **Edit…** changes its name, kind, section or material. An edited standard entry is
  marked, and **Restore** puts it back as shipped.
- **New entry…** adds one of your own; **Delete** removes one you added.
- **Restore defaults** puts every standard entry back as shipped and shown. Your own
  entries stay.

The catalog is kept in your settings folder, not in a document, so it is the same for
every part. If the file is damaged, woodCAM starts from the standard catalog, says so,
and keeps the damaged file beside it when you next change the catalog.

## Thicknesses you can buy {#thickness}

Where a thickness is typed, the catalog's thicknesses are offered under the field: the
extrude's **Depth**, and the cabinet dialog's carcass and back thicknesses, which offer
the sheets'. Pick one, or type past them.
