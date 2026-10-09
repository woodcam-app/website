---
title: "Showing your work"
weight: 29
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The backdrop colour, the room preview and a rendered still to save as PNG."
source: "docs/user/en/presentation.md"
---
The **View** tab is for looking at a part or an assembly, not for changing it: the colour
behind it, a furnished room to stand it in, and a photographic still of it in that room.
None of it changes the model — the cut sheet, the drawings and the G-code stay as they
are — but what you choose is saved with the document, and `Ctrl Z` takes back a backdrop,
a room or a move in the room like any other change.

## The backdrop {#backdrop}

**View › Backdrop colour** opens your computer's colour chooser and puts the colour you
choose behind the model. The view follows the chooser while it is open; the document takes
the colour once you have chosen. **Default backdrop** puts the dark grey back.

![The sample board on a light backdrop](docs/img/en/presentation-backdrop.png)

- Each part and each assembly keeps its own backdrop, saved with it, so a file opens on
  the backdrop it was left on. A file from before there was a choice opens on the grey.
- Choosing a colour marks the document as changed, like any other change you save, and
  is one step of the history: `Ctrl Z` puts the colour before it back, `Ctrl Shift Z`
  the new one again. However long you spent in the chooser, it is one step.
- On a light backdrop the sketch and the tape draw in deeper colours, so they still stand
  out.
- It does not change what **File › Save image** makes: that is white or transparent, as
  you choose there.

## The room {#room}

**View › Room preview** stands the part or the assembly in a furnished room, lit, on a
floor and with its shadow, to see it at home. The bar across the top of the view chooses
the room:

- **Living room**: a parquet floor.
- **Kitchen**: a tiled floor.
- **Workshop**: a concrete floor.

![Room preview on the sample board: the room bar across the top of the view](docs/img/en/presentation-room.png)

### Placing it in the room {#room-place}

- Drag the model to move it about the floor. It stays on the floor and inside the room,
  and near a wall it goes flush against it, so a cabinet backs onto the wall without a
  sliver of floor behind it.
- `Shift` + drag turns it about the vertical, in 15° steps.
- Drag empty floor or wall, or turn the wheel, to look round the room as you look round
  the part.

### What is saved {#room-saved}

The room you choose and where the piece stands are saved with the document. Each is a
step of the history: `Ctrl Z` takes back the last room you chose or the last drag — the
whole drag, not a bit of it — and the view follows, in the room or out of it. A document
always opens in the CAD view all the same: the room is only preselected, so the next
**Room preview** goes back into the same room with the piece where you left it.

### Leaving the room {#room-leave}

The room is for looking: while it shows, the other commands, the tree and the properties
wait, and nothing is picked. A command that cannot run there says “Leave the room preview
first (Esc)”. **Exit room**, `Esc` or **Room preview** again gives the CAD view back
exactly as it was. Room preview does not start while a sketch is open.

## Rendering a still {#render}

**Render**, in the room bar or on the **View** tab, path-traces the room view into a
photographic still: light bouncing off the walls and the floor, soft shadows, the grain
of the wood. It works in the room only; outside it the button says to open **Room
preview** first.

1. Put the view where you want it, then click **Render**. The panel says “Preparing the
   render…” with the seconds counted while the path tracer is built, a second or two with
   a graphics card. On a computer drawing without one, building it can take up to about a
   minute and the window does not respond meanwhile: the panel says so before it starts,
   and a **Stop** clicked then acts once the window is back.
2. The image then appears over the view and gets cleaner with every sample, and the panel
   counts them. It starts grainy; that is normal.
3. Click **Stop** when it looks clean enough. It stops by itself at 1024 samples.
4. **Save PNG** asks where and saves the image. **Size** chooses how big: as on screen, or
   one of the sizes **File › Save image** offers, up to 4K. Changing the size starts the
   render again at that size.

**Close** or `Esc` puts the live view back. Moving the camera — a drag or the wheel —
cancels the render, since the image would no longer show what is on screen, and so do
leaving the room and choosing another one.

A render is heavy work for the graphics card. If the card gives up on it (its driver
resets, or its memory runs out at a large size), the panel says so and the live view is
shown instead; nothing else is lost. Try again, or at a smaller size.

## Section view {#section}

**View › Section** cuts the view by a plane, to see inside a part or an assembly: how deep
a dado runs, a back sitting in its groove, a shelf on its pins. The bar across the top of
the view sets the plane:

- The `X`, `Y` and `Z` buttons put it square to that axis, through the middle of the
  model. Across X you keep what is below the plane's X and look from the right, across Y
  what is behind it, from the front, across Z what is below it, from above — the way a
  section on a drawing along that axis is seen, so a cabinet cut across Z at mid-height is
  looked down into.
- **Face** puts it on the face you picked in the view, going into the material. Pick the
  face first.
- Drag the slider to move the plane through the model; the bar says where it is. **Flip**
  keeps the other side.

Where the plane cuts a solid, the cut is filled in a darker shade of that part's wood, so a
board reads as solid and a groove as a groove. It is a way of looking, like the explode
slider: nothing is saved and nothing is changed. **Close section** or `Esc` shows the whole
model again. For a section to print, with its hatching, see
[section views](shop.md#sections) on the drawings.
