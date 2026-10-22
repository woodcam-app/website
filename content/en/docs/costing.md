---
title: "Costing and quotes"
weight: 29
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The job priced line by line — stock, banding, hardware, CNC time, labour — with margin, VAT and total, and a quote as PDF."
source: "docs/user/en/costing.md"
---
**Shop › Cost** prices what is on screen — the part, or the whole assembly — line by
line: the sheets and boards it is cut from, the edge banding, the hardware, the CNC
router's time and the time at the bench, then your margin, VAT and the total in your
currency. **Save quote…** prints the same figures as a quote for your customer, as a PDF.

Every price is yours: the panel never invents one. A line it has no price for is marked
*not priced*, kept out of the total, and carries a field to type the price in, so the
total is never short without saying so.

## Open the Cost panel {#open}

Click **Cost** on the **Shop** tab, in the **Costing** group, or find it with `Ctrl K`. In
the part window it prices the part on its own; in the assembly window it prices every
part the assembly places, one copy per instance, with the hardware its joints and fittings
take. Nothing needs to be picked. The panel follows every edit: change the cabinet's width
and the sheets, banding and total change with it.

## What each line is {#lines}

The lines come in five sections, each with its subtotal:

- *Stock*: the parts are laid out on the stock catalog's sheets and boards, as the
  [stock layout](shop.md#stock-layout) would start them — the entry a part was made from,
  or the one of its material and thickness, at the smallest size its longest piece fits.
  Each sheet or board the layout starts is bought: *1 sheet*, *3 boards*. A piece no
  catalog entry can be cut from — a part in a wood the catalog does not sell — is listed
  as not priced; add that stock to the [stock catalog](stock.md#catalog) to price it.
  The layout takes the edge trim of **File › Preferences › Stock layout** off every edge
  first, 10 mm to start: a part a whole sheet wide is priced only with the trim at 0.
- *Edge banding*: every banded edge of every copy, per material and thickness, plus 10 %
  for trimming, at its price per metre.
- *Hardware*: the bill of materials' dowels, hinges, slides, cam locks and screws, at
  their price each. Drawer slides are bought, and priced, by the pair.
- *CNC machining*: each part's cycle time on your router, every copy, at the CNC rate.
  The time is the [simulation's](simulation.md) own, from the [G-code
  panel's](cnc.md#settings) settings and the machine in the Preferences.
- *Labour*: assembly and finishing, at the labour rate. Until you type the hours, they
  are *estimated*: 10 minutes for each part placed, 5 for each hinge, slide, cam lock or
  hanger, half a minute for each dowel, screw or pin, and 20 minutes for each square metre
  of every face of every part for finishing. Type **Assembly (h)** or **Finishing (h)**
  above the lines to charge your own hours; empty the field to go back to the estimate.
  The minutes are in the Preferences too.

Under the lines: the **Subtotal**, the *Margin* added on it, the **Total before VAT**,
the *VAT*, and the **Total incl. VAT**. Each line is rounded to the cent and the totals
are the lines added up, so the quote adds up on paper exactly as it does on screen.

## Type a price {#prices}

Every stock, banding and hardware line has a **Price** field. Type the price and press
`Enter`: the line is priced, the total follows, and the price is kept for every later
job.

- *Stock* is priced on its catalog entry, in the unit you buy it in: a sheet
  **per sheet** or **per m²**, lumber **per board-foot**, **per m³** or **per metre**. A
  sheet priced per sheet is that price for its first size; another size the entry lists is
  priced by its area. Billed by the board-foot, a board's volume is its actual size as
  sold: a 2x4 × 8 ft is 1½ × 3½ × 96 in, 3.5 board-feet.
- *Banding* is priced **per metre**, by its material name and thickness: the same name
  and thickness on another job is the same roll.
- *Hardware* is priced **each**, or **per pair** for slides, by the very item: a 110°
  hinge and a 165° one are two prices. A [catalogue part](joinery.md#hardware-catalogue)
  is priced as the part: its line names it — "4 × 35 mm cup hinge, 110°, screw-on, Blum
  71B3550; with Blum 173L6100 …" — and a price for the generic hinge does not price it.
  Price the part with what its line says is bought with it, the plate or the locking
  device.

Empty the field and press `Enter` to take a price away: the line is *not priced* again.
A price of 0 is a price — an offcut you already own — and is kept as one.

## The shop's rates {#rates}

**File › Preferences…** has a **Costing** section:

- **Currency**: euro, US dollar or Canadian dollar. Prices are typed in it; nothing is
  converted.
- **Sheets**: **Billed whole**, every sheet started bought outright, or
  **Billed by area × waste factor**, for a shop that keeps its offcuts: the pieces' area
  times the **Sheet waste factor** (1.15 unless you change it) at the sheet's price per
  square metre.
- **CNC rate (per hour)**, 60 unless you change it, and **Labour rate (per hour)**, 45.
- **Margin (%)**, 30, added on the subtotal, and **VAT (%)**, 20, on the total before VAT.
- **Banding waste (%)**, and the estimate's minutes: **Assembly per part (min)**,
  **Per hinge, slide or cam (min)**, **Per dowel, screw or pin (min)** and
  **Finishing per m² (min)**.

## Save a quote {#quote}

Under the totals, type who the quote is for in **Customer** — a name and an address, a
line each — and its **Reference** and **Date** (today's unless you change it). Click
**Save quote…** and choose where: the PDF is the panel's figures for the job as it stands,
in the language the shop documents are in, under the title *Quote*: each section with its
lines and subtotal, then the subtotal, margin, total before VAT, VAT and total. A quote
with a line not priced says in red how many are missing from its total. A long job runs on
to more pages, numbered, its totals together on the last.

The customer and reference are remembered for the next quote; they are not saved in the
part or assembly.
