---
title: "Matching grain"
weight: 32
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "A drawer bank or a door pair cut side by side from one sheet or board, in order, bracketed and numbered 1/n on the layout and the labels."
source: "docs/user/en/grain-matching.md"
---
A bank of drawer fronts cut one above the other from the same sheet reads, once hung, as
one panel with gaps in it: the figure of the veneer runs from the top drawer down to the
bottom one. Cut wherever the layout found room, the same fronts look like three unrelated
boards. **Shop › Match grain** keeps a run of parts together: cut side by side from one
sheet or board, in order, their grain all one way, and numbered so they go back in the
order they came out.

## Make a group {#make}

Open an assembly, pick one of the parts in the view or the list, and click **Match grain**
on the **Shop** tab, beside **Print labels**, or find it with `Ctrl K`. The window lists
the groups the assembly already has, then the parts you can tick; the part you picked is
ticked already.

- **Group** says what kind of run it is, which sets the order the parts are cut in:
  - **Drawer bank**: top to bottom, read off where the fronts sit in the assembly.
  - **Door pair**: left to right.
  - **Custom**: in the order you tick the parts.
- **Name** is what the stock layout and the labels call the group. It starts as the
  group's kind; change it when an assembly has two of a kind ("Left bank", "Right bank").

Tick at least two parts and click **Match grain**. Making a group under a name already used
replaces that group, and a part already in another group moves to the new one. **Remove**
beside a group takes it off; its parts are laid out like any others again. Each change is
one step that `Ctrl Z` takes back. The groups are saved with the assembly.

Deleting a part takes it out of its group; a group left with a single part goes too.

## On the stock layout {#layout}

![The bookcase's two shelves matched: side by side on one sheet, bracketed and numbered](docs/img/en/grain-matching.svg)

The **Stock layout** lays a group as one block: its pieces side by side, one saw kerf
apart, in the group's order, with their grain the way the stock's runs. On a sheet they are
stacked across it — the fronts one above the other, as they hang — and on a solid board,
too narrow for a stack, they run end to end along the same board. The block is framed by a
dashed blue bracket, and each piece says its place in the run: "Drawer bank 2/3".

The **Saw sequence** cuts the block like any other piece: first the cuts that free the
block from the sheet, then the kerfs between its pieces. The bracket and the numbers are
on the saw's sheet too, so the pieces can be marked as they come off.

A group whose pieces, side by side, fit no stock you listed is *not split* to make them
fit: its pieces are listed at the top of the layout with the reason, and nothing of it is
placed. Make the group smaller, or list a larger sheet. A group whose parts are not all of
one material and thickness cannot share a sheet, and is said so the same way.

**Nest for CNC** keeps a group together on one sheet the same way, its parts one bit's
spacing apart instead of a kerf.

## On the labels {#labels}

**Print labels** adds each grouped piece's place to its label, before the job's name:
"Drawer bank 2/3". Stick the labels on as the pieces come off the saw and the bank goes
together in the order its grain was cut.

Book-matching — opening the two leaves of a resawn board like a book — is not something
the layout does; mark those leaves by hand.

## Related pages {#related}

- [Shop output](shop.md#stock-layout): the stock layout the groups are laid out on.
- [Saw sequence](saw-sequence.md): the layout cut by cut, with the fence list.
- [Part labels](labels.md): a label for each piece as it comes off the saw.
- [Nesting for the CNC](nesting.md): a whole assembly's sheet parts nested for the router.
- [Board photos](board-photos.md): a group placed end to end on the photo of a real board,
  where you choose the figure it runs through.
