---
title: "The bed generator"
weight: 22
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A bed around an EU or US mattress, side rails on brackets or bed bolts, slats or a platform, and a headboard."
source: "docs/user/en/bed.md"
---
**File › New bed…** builds a whole bed around a mattress: four posts, the rails between
them, what the mattress lies on, and a headboard if you want one, with the joints and the
hardware that hold them. The side rails come off the posts, so the bed goes through a
door in pieces. What it makes is an ordinary assembly of ordinary parts, and the hardware
is named — a **Bed bolt** or a **Bed rail bracket** — so the bill of materials orders it
and the cut sheets drill for it.

## The New bed dialog {#dialog}

| Field | What it sets | To start |
|---|---|---|
| **Name** | the assembly's name | Bed |
| **Mattress** | an EU size (90 × 190 to 200 × 200 cm), a US one (Twin to California King) or **Custom size** | EU 160 × 200 cm, or US Queen in inches |
| **Mattress width**, **Mattress length** | the mattress's size (shown for a custom size; a preset's size is copied in when you choose it) | 1600, 2000 mm |
| **Room around the mattress** | the gap left all round, to the posts | 5 mm |
| **Posts and rails** | the wood of the posts, rails and headboard | oak |
| **Post** | the posts' square section | 70 mm |
| **Foot posts' height**, **Head posts' height** | from the floor to each post's top | 500, 1000 mm |
| **Rails' top off the floor**, **Rail height**, **Rail thickness**, **Rail set back** | where the rails' top edges are, their size, and how far their outside faces stand in from the posts' | 380, 160, 30, 10 mm |
| **Side rails held by** | **Hook-in bed rail brackets** or **Bed bolts and barrel nuts** ([The side rails come apart](#rails)) | Hook-in bed rail brackets |
| **Mattress lies on** | **Slats on cleats** or **A platform on cleats** | Slats on cleats |
| **Cleats, slats and beam** | the wood of the cleats, slats, centre beam and its legs | pine |
| **Mattress sunk below the rails** | from the rails' tops down to the slats' (or platform's) top | 30 mm |
| **Slat width**, **Slat thickness**, **Most room between slats** | the slats' size, and the most room left between two (shown with slats) | 70, 20, 60 mm |
| **Platform thickness**, **Platform** | the platform's stock and its sheet (shown with a platform) | 18 mm, birch plywood |
| **Headboard** | a headboard between the head posts | ticked |
| **Headboard style** | **Slatted** or **Panel** (shown with a headboard) | Slatted |

Each field is checked as you type: one out of range is marked in red with the reason — a
rail set so far in that the post has no room for its hardware and the end rail's tenon,
posts lower than the rails, a rail too narrow for its cleat, too little room under the
rails, a head post too short for a headboard — and **Create** waits until every field is
right. The **Cut list** under the fields gives every part's size, tenons included; the view
behind the dialog shows the bed once you stop typing. **Create** opens it as a new, unsaved
assembly, asking first if the assembly on screen has unsaved work.

## What it builds {#builds}

- *The frame is sized around the mattress*: the opening between the posts' inside faces is
  the mattress and **Room around the mattress** all round, so a post never stands in a
  corner of the mattress. A 160 × 200 cm mattress with 70 mm posts makes a 1750 × 2150 mm
  bed.
- *Four posts*, each a part of its own — a right and a left at each end, as a shop makes
  them, since the side rail meets one face and the end rail the next, mirrored from one
  side to the other.
- *The foot rail and the head rail*, across between the posts, glued in with a mortise and
  tenon at each end: each end of the bed is one piece. The tenon is kept short of the side
  rail's hardware in the same post.
- *Two side rails*, one part made twice, butting the posts and held by brackets or bed bolts.
- *A cleat* glued and screwed along the inside of each side rail, stopping just short of
  the posts.
- *Slats* across the bed on the cleats, spread evenly no more than **Most room between
  slats** apart, a screw through each end into its cleat; or *a platform* lying on the
  cleats, in two halves meeting on the centre beam when the bed is wider than a sheet.
- *A centre beam*, when the span between the side rails is more than a metre, from the foot
  rail to the head rail under the middle of the slats, hooked to each by a bed rail bracket
  and standing on two legs doweled under it.
- *A headboard*, if ticked: a rail between the head posts 40 mm under their tops, tenoned
  into them, and between it and the head rail either upright slats doweled at both ends or
  a 12 mm birch plywood panel floating in a groove along each rail.

Every piece is grounded where it is placed. The contacts that carry something are mated:
the end rails' joints, the side rails against the posts (never glued: the hardware holds
them), and the slats, platform and beam resting on what carries them, never glued.

## The side rails come apart {#rails}

- **Hook-in bed rail brackets**: a pair of 100 mm steel plates at each end of each side
  rail, one mortised flush into the post's face with two slots, the other into the rail's
  end with two hooks that drop into them. The cut sheets drill two pilots for each plate
  and, behind the post's plate, a 12 mm hole for each hook. The rail lifts off with no
  tools.
- **Bed bolts and barrel nuts**: an M10 bed bolt through each post from its outside face
  into the end of the rail, its head in a 25 mm counterbore, drawn up by a barrel nut in a
  20 mm bore from the rail's inside face, above the cleat. The bolt is the shortest sold
  that reaches 80 mm into the rail: 150 mm for a 70 mm post. A 17 mm spanner takes it
  apart.

The two plates' shallow mortises are left to the router and a template: the cut sheets
drill the holes, not the recesses.

Both are hardware you can also fit by hand with **Add hardware** on any post and rail: a
**Bed bolt** asks for the post's outside face, then the rail's end, and bores its barrel
nut from the rail's underside; a **Bed rail bracket** asks for the post's face the rail
butts against, then the rail's end.

## In the shop {#shop}

The cut sheets name every operation: the mortises in the posts, the tenons on the end and
headboard rails, the headboard's dowel holes or panel grooves, the bracket pilots and hook
holes or the bolt's counterbored hole, its hole in the rail's end and the barrel nut's
bore. The stock layout nests the frame on boards and the platform on sheets. The bill of
materials orders the brackets in pairs of plates or the bed bolts with their nuts, and the
screws for the cleats and slats ([Shop output](shop.md)). The assembly guide glues up the
foot end and the head end first, then puts the side rails with their cleats between them,
then the beam and the slats; its tool list asks for a spanner when there are bed bolts.
**Checks** finds no slat or platform sagging under the shop's shelf load
([Woodworking checks](checks.md)).

## Related pages {#related}

- [The table generator](table.md): the same dialog for a top on four legs.
- [Joinery](joinery.md): mortises and tenons, and dowels, on their own.
- [Assemblies](assemblies.md): hardware fitted by hand.
