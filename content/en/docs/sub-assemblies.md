---
title: "Sub-assemblies"
weight: 18
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A drawer of its own file placed whole in a chest, moved and mated as one, and built twice in the shop output."
source: "docs/user/en/sub-assemblies.md"
---
A chest of drawers is a carcass and some drawers, and a drawer is an assembly of its own:
a front, two sides, a back and a bottom, mated and doweled together. Design the drawer once,
in its own `.wcasm` file, and place it in the chest as many times as the chest has
drawers. Each placed drawer is a *sub-assembly*.

## What a sub-assembly is {#what}

A sub-assembly is another assembly file placed whole. The chest keeps a link to the
drawer's file, as it does to a part's `.wcam` file: it does not hold a copy.

- Edit the drawer file and every chest that uses it follows: the next time each one is
  opened, or when you come **Back** to it, it shows the drawer as saved.
- The drawer's own mates, joints and hardware stay in the drawer file. The chest does not
  show them and does not solve them again: inside the chest the drawer is one rigid block.
- A sub-assembly can hold sub-assemblies of its own, at any depth.

## Place an assembly {#add}

In the assembly window, **Assemble › Add assembly…**, beside **Add part…**, places a whole
assembly from a `.wcasm` file. Like a part, it then follows the pointer, all its parts as one,
resting on the face under it; `R` turns it, a click sets it down, `Esc` leaves it beside
what is already placed. Then move or mate it. Place it again for a second drawer: both follow the one file.

Save the drawer file before you place it. The chest reads the file as it is on disk, not as
another window holds it.

## In the list {#list}

The drawer is one row in **Instances**: its name, and under it its file and how many parts
it holds. The ▸ before the name unfolds it to the parts inside, indented under it; ▾ folds
them away again.

- A click on the row, or on any part of the drawer in the view, picks the drawer. The view
  outlines all of its parts.
- A click on a part listed under the drawer picks the drawer too. Hover it: the tip says it
  moves, is fixed and is deleted with the drawer.
- The 📌 mark fixes or frees the drawer as a whole, and ghosting it ghosts all its parts.

## Move it as one {#move}

Everything you do to the drawer, or to a part inside it, is done to the whole drawer:

- **Move part** (`W`) slides or turns the whole drawer.
- **Delete** takes the whole drawer out, with the chest's mates and fittings that reach
  any part of it. The drawer file on disk is never deleted.
- Fixing and ghosting act on the whole drawer at once.

Each is one edit: one undo takes it back.

## Mate it in place {#mate}

Mate the drawer as you would a part: pick a face of a part inside it. A coincident mate
from the drawer's front onto the carcass's front edge, or from a drawer side onto its
runner, moves the whole drawer; the parts inside keep their places in it.

- A free drawer counts six degrees of freedom, like one part, not six for each of its
  parts.
- The chest's mates are the chest's: they are saved in the chest's file, and the drawer
  file does not know them.
- If the drawer file is changed so that the face a chest mate names is gone (the part was
  deleted from the drawer, say), that mate is marked as naming a part that is no longer
  there. Pick the faces again or delete the mate (see
  [Mates that do not hold](assemblies.md#mate-failed)).

## Open and come back {#open}

To change the drawer itself, pick it and choose **Open sub-assembly**: on the **Assemble**
tab, in the **Sub-assembly** group, or on a right-click on the drawer in the view or in the
list.

1. If the chest has unsaved changes, it is saved first. A chest never saved asks where to
   save it; **Cancel** leaves everything as it was.
2. The drawer file opens in the same window, to edit as any assembly: its parts, mates,
   joints and hardware.
3. Save the drawer, then choose **Back**, on the same tab, or the button at the top of
   the list that says *← Back to* and the chest's name. The chest comes back showing
   every drawer as it was just saved.

If the drawer has unsaved changes, **Back** asks first, as closing it would. A drawer
opened from the chest can itself open a sub-assembly of its own: each **Back** goes up one
level.

## A missing file {#missing}

When a drawer file was moved, renamed or deleted, the chest still opens. The drawer's row is
flagged, naming the file it cannot find, and draws nothing; the rest of the chest is drawn,
mated and cut as before. **Open sub-assembly** is greyed out on it.

Put the file back where it was, and the drawer is back the next time the chest is opened.
Or delete the flagged row and place the drawer again from where it is now.

## A file cannot contain itself {#loop}

**Add assembly…** refuses the chest's own file, and a file that would bring the chest back
inside itself: a drawer whose file places the chest, or places another file that places
the chest. The message names every file in the loop, such as
*chest.wcasm → drawer.wcasm → chest.wcasm*.

An assembly that contains itself has no end: the chest would hold a drawer holding a
chest, forever. A file that comes to contain itself anyway — a drawer file edited later to
place the chest — flags that row when the chest is opened, and the rest opens.

## In the shop output {#shop}

The shop output handles a sub-assembly as the shop does: one drawer built several times.

- **Cut sheet**, **Stock layout**, the buying list and the labels count every piece of
  every drawer: two drawers of one file are each drawer piece cut twice, beside the
  carcass's own pieces.
- **Assembly drawing** puts one balloon on the first drawer, and its bill of materials lists
  the carcass's parts, then one row *Drawer (sub-assembly)* with *Qty* 2, its own parts
  indented under it, each counted for one drawer. Banding still totals every copy.
- **Assembly guide** builds the drawer first, in a chapter of its own done ×2, then brings
  each drawer into the carcass by one step that names it.

See [Shop output](shop.md#assembly-drawing) and [The assembly guide](assembly-guide.md).

## Related pages {#related}

- [Assemblies](assemblies.md): placing parts, mates and moving parts.
- [Shop output](shop.md): the cut sheets, the stock layout and the bill of materials.
- [The assembly guide](assembly-guide.md): the steps as an illustrated manual.
