---
title: "Joinery"
weight: 12
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "Dowels, mortise and tenon, pocket screws, biscuits, Dominos, dovetails, and carcass hardware."
source: "docs/user/en/joinery.md"
---
A joint is between two parts, so it is made where both parts are: in an assembly. Each
joint cuts both parts — dowel holes in each, a tenon on one and its mortise in the other —
and the cut sheet, the drawing and the G-code of each part carry that work. This page
covers the six joints and the carcass hardware.

## Before a joint: an assembly {#assembly}

- From a part, **Assemble › Add to assembly** starts an assembly with the part placed in
  it. **File › New assembly** starts an empty one; **Add part…** places a `.wcam` file,
  **Add open part** a copy of the part being drawn.
- **File › New cabinet…** builds a whole base cabinet from its sizes — sides, bottom, top,
  shelves and back, dowelled (or joined with Dominos or biscuits), grooved for the back,
  line-bored and edge banded — ready for the shop.
- The **Sample carcass** on the welcome screen is two sides and a shelf, already placed.

A joint holds a **coincident mate**: two faces that touch, such as a shelf's end against a
side. You can make the mate first with **Mates**, or pick the two faces in the joint's own
form and the mate is made with the joint, in one step.

## Add a joint {#add}

1. In the assembly window, on **Assemble › Join**, click the joint: **Dowels**,
   **Mortise & tenon**, **Pocket screws**, **Biscuits**, **Dominos** or **Dovetails**.
2. **Holds**: choose a mate from the list, or leave **Two faces picked in the view** and
   click the first face, then the face it touches.
3. Set its values (below), and optionally a **Name** and **Glue at assembly**.
4. The form says what it will make — "Will make 3 dowels Ø8×30 mm" — or why it will not
   cut. Click **Add joint**.

![The Dowels form beside the sample carcass](docs/img/en/joinery-dowel-form.png)

The joint appears in the **Joints** list. Click it to change it; its ✕ deletes it on a
second click. A joint the parts cannot take is kept and marked "not cut", with the
reason, and the parts are drawn without it until you fix it. **Suppressed** keeps a joint
without cutting it.

## The joints {#kinds}

### Dowels {#dowels}

The everyday carcass joint: a shelf, a bottom or a top to a side. A row of dowels along
the long way of the contact, the outer ones **From the ends** in. **Diameter**
(8 mm to start), **Dowel length** (30), **Depth in first part** (12; the second part is
drilled the rest), and **Layout**: **This many** dowels, or **This far apart**.

The cut sheet lists each hole from the marks, named after the joint:

![The cabinet's left side: its dowel holes listed from the marked end and edge](docs/img/en/joinery-dowels-cut-sheet.svg)

### Mortise & tenon {#mortise-tenon}

For frames, legs and rails. Draw the rail the length that shows, shoulder to shoulder, and
mate its end to the leg: the joint adds the tenon to that end and cuts the mortise in the
leg. **Tenon thickness** (10), **Tenon width** (40), **Tenon length** (25), **Mortise
clearance** (2 mm deeper than the tenon, for glue), and **Tenon on** — which part of the
mate carries it. The cut sheet sizes the rail's blank with its tenons and says where the
shoulders go.

### Pocket screws {#pocket-screws}

A face frame, a rail to a leg, a quick carcass. Angled holes drilled in one part only
(**Drilled in**), from its low or high face (**From its**), with the jig's **Jig angle**
(15°), **Screw length** (32), **Counterbore** (9.5) and **Pilot** (3.5). The cut sheet
sets them out for the jig and totals the screws to have to hand.

### Biscuits {#biscuits}

Aligning panels and light carcass joints. Matching plate-joiner slots in both parts:
**Biscuit** size #0, #10 or #20, **From the ends**, and how many or how far apart.

### Dominos {#dominos}

Loose tenons cut with a Domino joiner: **Domino** size from 4×20 to 10×50, **From the
ends**, the layout, and **Extra length, second part** — the tool's wide setting, which
lets the parts slide into line.

### Dovetails {#dovetails}

Two boards at a corner, end against face: a drawer, a box, a carcass top. The board whose
end is butted gets the tails, the one it butts against the pins. **Style**: **Through** or
**Half-blind** (with the **Lap over the tails**); **Layout**: **This many** tails or **As
many this wide**; **Pin width, narrow end** and **Slope** (`1:6`, `1:8` or degrees). The cut
sheet gives the baseline to scribe and the layout, "through dovetails, 4 tails 1:6".

## Glue {#glue}

**Glue at assembly** tells the assembly guide whether this joint is glued: **As the
joint's kind**, **Glue**, **Dry fit, no glue**, or **Never glue: it comes apart** for a
knock-down piece.

## Carcass hardware {#hardware}

**Assemble › Add hardware** fits a **35 mm cup hinge**, a **Drawer slide**, a **Cam
lock**, a **Confirmat screw**, a **Wood screw** or a **Shelf pin**. Click where it goes —
the door's back near its hinge edge, the side's inside near its front — and, for all but a
shelf pin, then the face of the second part: the carcass side a hinge plate screws to, the
drawer box a slide carries. The form snaps the position to the usual lines (a hinge cup
4 mm from the edge and 100 mm from the end, shelf pins on the System 32 line) and keeps the
numbers editable. The holes are drilled in both parts, and the fittings are listed under
**Hardware to order**.

## Troubleshooting {#troubleshooting}

A joint that cannot be cut is kept, marked failed in the joint list with its reason, and
the parts are drawn without it:

- *the faces do not touch*: the joint needs the two parts mated face to face. Add a
  coincident mate and **Solve**, then the joint cuts.
- *too thick* or *too long* for a part: the dowel, the tenon or the Domino does not fit
  the board it goes into. Make it smaller or shorter.
- *a face it names is gone*: a change to one of the parts removed the face the joint was
  set on. Delete the joint and add it again.

Suppressing a joint keeps it without cutting it while you fix the parts.

## Related pages {#related}

- [Woodworking operations](operations.md): the cuts a single part takes.
- [Edge banding](edge-banding.md): banded panels on the cut sheet.
- [Examples](examples.md#cabinet): the default cabinet, exploded, with its bill of
  materials.
- [Assemblies](assemblies.md#mates): mates, and checking the parts do not overlap.
- [The cabinet generator](cabinet.md): the carcass, joints and all, from its sizes.
- [CNC: tools and G-code](cnc.md#joints): the joints' holes and mortises in the programs.
