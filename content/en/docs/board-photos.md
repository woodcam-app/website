---
title: "Board photos"
weight: 33
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A real board photographed and calibrated by its corners, its defects marked on the picture, and parts placed on its figure for the layout to cut there and the 3D view to show."
source: "docs/user/en/board-photos.md"
---
A door is only as good as the board it comes from. With a photo of the real board, you
choose where each part comes out of it — the cathedral in the middle of the panel, the
sapwood streak in the offcut, three drawer fronts one after another so the figure runs
down the bank — and the stock layout cuts it there. The 3D view then shows each part with
the piece of the photo it got, so your client sees the actual wood before you cut it.

Photos belong to [rough boards on hand](shop.md#rough-lumber): the boards in your shop,
measured, with their defects. A slab, or one figured sheet, is entered as a board on hand
of its size. Nothing here is automatic: you click the corners, you mark the defects, you
place the parts.

## Take the photo {#take}

Lay the board flat and photograph all of it from above, in even light, the whole board in
the frame. A slight angle does not matter: woodCAM straightens it. Avoid a wide-angle lens
right up close, whose curved edges no flattening can straighten.

## Calibrate it {#calibrate}

In the stock layout, with **Rough lumber** on, click **Photo…** beside the board under
**Rough boards on hand**. On **New photo**, click **Choose photo…** and open the picture.
Then click the board's four corners, in this order — the hint under the picture says which
one is next:

1. the end the board is measured from, on its near edge;
2. the far end, on the same edge;
3. the far end, on the far edge;
4. the first end, on the far edge.

Corner 1 is where the board's defects are measured from, so marks already on the board
stay where they were. **Clear corners** starts again.

Check **Length** and **Width**: they start as the board's measured size, and the photo is
scaled to them. Click **Rectify**: the board comes back flat and to scale, at most two
pixels a millimetre and 4096 pixels long. If its edges look straight, click **Save photo**.
A size you changed is saved on the board too, as if you had measured it again.

The photo is kept beside the shop's stock file, in a `board-photos` folder — never in a
part or an assembly, which stay small. Taking the board out of stock deletes its photo.
**Remove photo** takes it away and leaves the board, its defects and the parts placed on
it.

## Mark the defects {#defects}

On **Defects**, pick the **Kind** — knot, check, split, wane or other — and drag a
rectangle over the defect on the photo. It is saved with the board, as if you had typed it
in the board's form, and the layout cuts round it. Click a defect to select it and
**Remove selected defect** to take it off. The shaded margins are the end and edge trims
the saw takes off before anything is laid out. **Zoom** makes a long board tall enough to
work on; the photo scrolls sideways.

## Place the parts {#place}

Open the assembly's stock layout (**Shop › Stock layout** in the assembly window), click
**Photo…** on the board and choose **Place parts**. The list beside the photo has every
part of the board's wood that the board is thick enough to mill, and where each is now.

- **Place** puts the part in the middle of the board. Drag its outline to the figure you
  want. The solid outline is the finished part; the dashed one is the rough blank sawn
  round it, longer by the snipe and wider by the jointing. Both turn *red* where the
  stock layout would refuse the spot: off the board or into its trim, on a defect, or
  less than a saw kerf from another part. The line under the photo says which.
- The grain always runs along the board. **Turn end for end** swaps the part's ends — the
  arrow beside its name points from its start — for figure that leans one way. A part
  never turns across the board or at an angle: the saw could not free it with straight
  cuts.
- **Take off** puts the part back with the others the layout places itself.
- A part in a [grain group](grain-matching.md) shows its place in the group. **Place the
  group** lays every part of the group from the selected one end to end along the board,
  in the group's order, a kerf between their blanks, so the figure runs from one to the
  next — a drawer bank picked off one plank.

Each change is saved with the assembly as one step `Ctrl Z` takes back.

## What the shop gets {#shop}

With **Rough lumber** on, each placed part's blank is laid out exactly where you put it,
and that board is kept for the parts placed on it: nothing else is packed onto it. The
saw sequence frees them with straight cuts; what is left of the board, clear of defects,
is offered as offcuts as usual. The **Milling list** marks the parts whose spot was picked
on the photo, and each [label](labels.md) says the board the part comes from, so the piece
with the figure you chose is the one that goes on the door.

A placement the layout cannot cut — the board used up or taken out of stock, another
wood, a spot on a defect or too close to another part, or parts no straight cut can
separate — is not used: that part is laid out like any other, and a line under the layout
says which and why. With **Rough lumber** off, boards on hand are not in the rack, and
the layout says the placements wait for it.

## In 3D {#3d}

In the assembly window, every placed part shows its piece of the photo on its two broad
faces, turned as you placed it. Its edges and end grain keep woodCAM's own wood, which a
photo of one face cannot show. A painted part stays painted.

## Related pages {#related}

- [Shop output: rough lumber](shop.md#rough-lumber)
- [Matching grain](grain-matching.md)
- [Part labels](labels.md)
