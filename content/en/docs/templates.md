---
title: "Templates"
weight: 13
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "A routing or drilling template made from a sketch, for a copy ring or a bearing bit, and printed full size."
source: "docs/user/en/templates.md"
---
A template is the jig a router or a drill follows: a plate of MDF with an opening a copy
ring runs round, a shape a bearing bit traces, or a hole at each spot to drill. woodCAM
makes one from a sketch, as a part of its own, and works out where its edge has to be for
the bit to cut the sketch.

A paper template is the quicker kind: the sketch, or a whole face with every hole and
groove in it, printed at true size to glue on the part and saw, chisel or drill to by hand.

## Make a template from a sketch {#make}

1. Draw the shape as a sketch — on the face of the part it is for, so the template knows
   where that part's edges are.
2. Select the sketch in the tree, then **Joinery › Make template** (on the **Router**
   group), or right-click the sketch and choose **Make template**.
3. Under **Material**, keep **Wood** for a jig of its own, or choose **Paper** for a sheet
   to glue on this part — see [A paper template](#paper); the rest of the form is for wood.
4. Choose what the template is for:
   - **Rout the inside away** — an opening, a hinge recess, an inlay pocket.
   - **Rout the outside away** — the sketch is the finished shape, pattern-routed from a
     rough-cut blank.
   - **Drill at each point and circle** — a drilling jig, a hole the drill's size at each
     point of the sketch and at each circle's centre.
5. For routing, choose what guides the router: one of the copy rings in your tool
   library, or a **Bearing bit**. Give the **Bit diameter**. A bit that does not pass
   through the ring's bore is refused.
6. Set the **Plate thickness** and the **Margin round the shape** — enough for the router
   base to sit flat all the way round.
7. Tick a fence on any of the work's four edges (**Fence on the left edge** and so on) to have a strip under the template
   that butts against that edge, so the template goes down in the same place every time.
8. Tick **Mirror it** for the other hand: a left and a right door from one drawing.
   Give it a **Label on the template** — what it is for — and tick **Engrave the label**
   to have the machine cut it into the plate's margin with a V-bit, in plain capitals, so
   the jig on the wall says what it is. The engraving is drawn and cut, not modelled: the
   plate measures the same either way.
9. Click **Save…**, and choose where to save the template.

The part on screen stays open. woodCAM says where the template was saved and offers to
open it; it is an ordinary part, so its drawing, cut sheet and DXF work as for any other.

## A paper template {#paper}

A paper template is not a part of its own: it belongs to the part it is glued on, and is a
row in that part's feature tree, so it follows the part when a size changes.

1. Select a sketch on the face the paper goes on — or pick a flat face in the view to
   print the whole face, every hole, groove and cut in it.
2. **Joinery › Make template**, or right-click the sketch or the face and choose
   **Make template**.
3. Choose **Paper** under **Material** (a face can only be paper), give it a **Label on
   the template** if you like, and click **Add and print**.
4. woodCAM adds it to the tree and offers to print it at once with **Print template 1:1**.

On the sheet, true size and seen from the side the paper is glued on:

- the part's outline, and every line of the sketch or edge of the face, as cut lines —
  saw or chisel to the line, the line itself has no kerf drawn beside it;
- each hole as a crosshair and a circle, with its size and depth: *Ø5 mm × 12 mm deep*;
- each groove, dado or rabbet as a hatched band with its width and depth;
- the ▲ corner and the two heavy reference edges: lay them on the part's own corner and
  edges, and the sheet is where the model says;
- ticks every 50 mm along the edges, to check the print's scale with a rule.

A sketch with nothing on it that prints — only construction lines — is marked failed in
the tree with the reason, and the rest of the part builds as before.

## Where the template's edge goes {#routing}

A copy ring rides the template and the bit turns inside it, so the cut stands back from
the template's edge by half the difference between the ring and the bit: a 30 mm ring
over a 12 mm bit puts the edge 9 mm out from the cut. The corners take the ring's radius,
not that 9 mm — the ring rolls round them — and the cut's corners take the bit's. woodCAM
works this out exactly, the way the router moves; a bearing bit is the same with the
bearing the bit's own size, so its template is the cut itself.

A router cannot do everything a sketch can. When the template is made, woodCAM tells you
what it will not cut as drawn, and the cut sheet says it again:

- *a corner left rounded* to the bit's radius, where the sketch has a sharp inside
  corner — square it with a chisel;
- *a neck narrower than the bit*, left uncut;
- *wood cut past the sketch*, where the copy ring is too big to follow a narrow part of
  the edge — an outside template always rounds the part's corners by the ring less the
  bit.

Some templates cannot be made, and are refused with the reason: an island inside an
opening (nothing would hold it), a shape smaller than the bit, a ring no bigger than the
bit, or an outside template with a fence — that template is the shape itself and is
screwed or taped to the blank.

## Print it full size {#print}

With a template open, or a part with a paper template, **Joinery › Print template 1:1**
asks which paper, then saves the template as a PDF at true size on it, to glue on stock and
cut by hand. It prints the paper template selected in the tree, or else the part's last;
right-click a paper template in the tree to print that one. The paper you
picked last is offered first; the first time it is A4, or Letter for a part in inches.

- Office paper: A4, A3, Letter, Legal, Tabloid.
- Plotter sheets: A2, A1, A0, ANSI C, D and E. A 1000 × 700 mm template is one A0
  sheet instead of a dozen of A4.
- Plotter rolls 24, 36 and 42 in wide: each page is the roll's width and only as long
  as the template needs, so a long side panel comes out as one strip. A page is never
  longer than 5080 mm, the most a PDF page holds; a longer template is cut into strips
  that overlap like sheets.

Each sheet is turned portrait or landscape, whichever takes fewer of them; the drawing on
it is never turned. The margin is 10 mm on office paper and 15 mm on plotter paper.

- Each sheet has its id — A1 at the top left, a letter for each column and a number
  for each row — and the sheets overlap by 10 mm.
- Lay neighbouring sheets so their alignment crosses sit on top of each other, then
  tape them.
- Measure the 100 mm bar on a sheet before cutting anything. Print at 100 %, never
  with "fit to page".

## On the cut sheet and in the DXF {#shop}

The template's cut sheet starts with what it is for — *Routing template — copy ring
30 mm, bit 12 mm, rout the inside away* — where it was made from, its fence and the
corners the router will leave round. Its DXF is drawn in the template's own coordinates:
the plate on `OUTLINE`, the edge the ring rides on `TEMPLATE` with its arcs kept as arcs,
the holes on `DRILL_…`, the fence on `FENCE` and what it is on `LABELS`. A laser or a CNC
cuts `OUTLINE` and `TEMPLATE`. An ellipse or a spline in the sketch reaches the DXF and the
G-code as arcs joined without a kink, none more than 0.01 mm from the curve.

Its G-code is planned on the plate alone, top up, origin at the plate's front-left corner:
the holes drilled, the opening profiled with the bit's radius allowed for, then the plate
cut out of the sheet with tabs. The fence strips are cut from other stock and glued on, and
an outside template has no tabs — screw the sheet down outside the shape.

## Copy rings in the tool library {#rings}

**Tool list › Copy rings** lists the rings you own, each by its outside diameter and its
bore. A new library starts with the common 17, 24, 27 and 30 mm rings — check their bores
against yours. Add your own with **Add a copy ring**.
