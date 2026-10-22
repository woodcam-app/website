---
title: "Saw sequence"
weight: 30
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The stock layout cut by cut — track saw, then table saw, rips before crosscuts — with the fence list."
source: "docs/user/en/saw-sequence.md"
---
**Shop › Saw sequence** turns the stock layout into the order you cut it in: every cut on
every sheet numbered, which saw makes it, whether it is a rip or a crosscut, where to set
the fence, and which pieces it sets free. It is the stock layout seen from the saw, so it
always matches the layout drawn beside it.

## Open it {#open}

Click **Saw sequence** on the **Shop** tab, beside **Stock layout**, or find it with
`Ctrl K`. It opens the stock layout panel on the saw's view; the **Saw sequence** button in
the panel's header switches between the two, and reads **Stock layout** while the saw's view
is shown. Everything you set in the panel — the stock, the **Kerf** — sets both, as does
the edge trim of the Preferences.

Beside the kerf, **Blade** lists the saw blades of your [tool library](cnc.md#tool-library):
pick the blade that makes the cuts and the kerf becomes its kerf. **Kerf as typed** keeps
the value you typed.

## The order {#order}

![The bookcase's sheets with their cuts numbered, and the fence list](docs/img/en/saw-sequence.svg)

The cuts follow the way a small shop breaks down sheet goods:

- *Track saw first.* A piece whose sides are both longer than 600 mm is too big to handle
  at the table saw; it is cut on the floor with the track saw. Once a piece has a side of
  600 mm or less it goes to the table saw: rips against the fence, crosscuts on the sled
  against its stop. All the track saw's cuts come before any of the table saw's.
- *Rips first, widest first, then crosscuts.* A rip runs along the sheet's length, with
  its grain; a crosscut runs across it. Of the cuts that can be made, rips go before
  crosscuts, and the widest setting before a narrower one.
- *One fence setting, every sheet.* Once the fence is set, every cut at that setting is
  made — on every sheet, and on what each of those cuts leaves — before it is moved again.
- *The trim comes off like any other cut.* The first cuts on a sheet take the trim off
  its edges; on the drawing they are dashed.

Every cut runs right across the piece it is made in. A layout that cannot be cut that way
has no saw sequence: the panel says which sheet, rather than give an order that would ruin
it.

## The fence setting {#fence}

The layout measures from one corner of the sheet, and the edge on that side — the factory
edge, until the trim takes it off — is the one that rides the fence, or that the track is
measured from. The setting is the distance from the fence to the *near* face of the blade,
which is the width of the piece between them: that piece is the one you keep, and the kerf
falls in what is left. Check the setting with a rule against the blade's tooth, not the
blade's centre.

## Reading the sheet {#reading}

On each sheet the cuts are lines across the piece they are made in, with their number in a
disc at the middle: blue for the track saw, red for the table saw, dashed for a trim. The
pieces are drawn faintly with their names, so a number can be matched to what it frees.

The *fence list* under the sheets has one row for each time the fence is set, in order:
the saw, rip or crosscut, the setting, the sheets, the cut numbers and the pieces those
cuts set free. Work down the list; when a row is done, every piece it names is loose.

**Save as PDF** in the panel prints the stock layout's pages, the buying list, then the saw
sequence: each sheet on its own A4 page at the layout's scale, then the fence list.

## Related pages {#related}

- [Shop output](shop.md#stock-layout): the stock layout the sequence is cut from.
- [Part labels](labels.md): a label for each piece as it comes off the saw.
- [CNC: tools and G-code](cnc.md#tool-library): the tool library and its saw blades.
