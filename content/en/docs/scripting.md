---
title: "Scripts"
weight: 11
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "A part or a generator's assembly built by a short program, run as one step to undo."
source: "docs/user/en/scripting.md"
---
Some parts are easier to say than to draw: a pegboard of 77 holes on a 32 mm grid, a shelf
whose sizes are three parameters, a bookcase with as many shelves as fit at 300 mm. A
script says it in a few lines of [Rhai](https://rhai.rs/book/), a small language built
into woodCAM, and builds it with the same operations as the forms.

## The Script panel {#panel}

1. **Shape › Script** opens the panel over the right of the view.
2. Type a script, or pick one under **Open a script…**: the samples that come with woodCAM,
   the scripts saved in this part, and your own.
3. Click **Run**, or press Ctrl+Enter in the editor.

The part, the feature tree and the shop panels follow at once. What the script printed
shows under the editor. **Undo** takes the whole run back in one step, however many
features it added.

## A first script {#first}

```
set_parameter("thickness", 19);
let s = sketch("top");
rectangle(s, 0, 0, 800, 250);
extrude(s, "thickness");
print(volume());
```

This adds a parameter `thickness`, a sketch on the top plane with an 800 × 250 rectangle,
and an extrude whose depth is the parameter. Change `thickness` in the Parameters panel
afterwards and the board follows, as it would had you typed `thickness` in the Extrude
form.

## Numbers and lengths {#lengths}

- A number is millimetres, whatever units the part shows: `extrude(s, 18)` is 18 mm deep.
- A length given as text is read as a form's field reads it: `"thickness * 2"` follows a
  parameter, `"3/4 in"` is three quarters of an inch.
- Positions and sizes in a sketch are numbers only. To use a parameter there, read it:
  `parameter("thickness")`.

## What a script can do {#functions}

Parameters:

- `set_parameter(name, value)` adds a parameter, or changes the one of that name.
- `parameter(name)` gives its value in millimetres; `parameters()` all of them, by name.
- `remove_parameter(name)`.

Sketches, on the `"top"`, `"front"` or `"side"` plane:

- `sketch(plane)` starts one and gives it back, to draw in.
- `rectangle(s, x, y, width, height)`, `circle(s, x, y, radius)`,
  `line(s, x1, y1, x2, y2)`, `polyline(s, [[x, y], …], closed)`.

Features, of a sketch or a list of sketches:

- `extrude(s, depth)`, or `extrude(s, depth, true)` the other way.
- `cut(s)` through everything, `cut(s, depth)`, `cut(s, depth, true)`.
- `pocket(s, depth)`, or `pocket(s, depth, corner_radius)`.
- `suppress(feature, true)` or `false`; `feature(name)` finds one by its name in the tree.
- `features()` lists them, each with its `id`, `name`, `kind`, `status` and `error`;
  `failed(feature)` says whether one failed to build.
- `volume()` is the part's volume in mm³; `name_part(name)` renames the part.

`print(…)` writes a line under the editor. The rest of the language — `let`, `if`,
`for x in range(0, 10)`, functions of your own with `fn` — is Rhai's.

## Generators {#generators}

`cabinet()`, `bookcase()`, `kitchen()`, `bed()`, `chair()` and `table()` make a new
assembly, as the New dialogs do. Give them the dialog's fields by name; the rest keep their
defaults:

```
cabinet(#{ name: "Drawer base", width: 450, drawer_count: 3, face_frame: true });
```

Drawers, doors and a face frame are the cabinet's own settings: `drawer_count`,
`door_count`, `face_frame`. A name the dialog does not have stops the script, so a typo
is not quietly left at its default. A script makes one assembly. When it has run, click
**Open the assembly it made**: woodCAM asks about unsaved work in the assembly on screen
first, as New does.

## Generators of your own {#own-generators}

A script that starts with `generator(…)` is a generator of your own: like New cabinet, it
asks for sizes in a form and makes an assembly of boards, joined and drilled. The sample
**Finger-joint box (generator)** is one:

```
let p = generator("Finger-joint box", [
    length("length", 300, 120, 1200),
    length("thickness", 12, 6, 25),
    count("dividers", 0, 0, 6),
    wood("wood", "Maple"),
]);
let side = board("Side", p.length, 150, p.thickness, #{ wood: p.wood });
groove(side, "bottom", "front", 6, 6, p.thickness / 2);
let front = place(side, "Front", [0, 0, 0], [90, 0, 0]);
```

As soon as the script is opened or typed, its parameters show as a form under the
editor, and **Run** becomes **Generate**. Lengths are typed in the units the window
shows, `16 in` or `400 mm` alike; a value out of its range is marked on its field, and
nothing is made until every value is right. When it has run, click **Open the assembly
it made**.

What a generator makes is an ordinary assembly: move, edit, join and price it as any
other. It keeps the script and the values it was made with, saved in its file.

### Parameters {#params}

`generator(title, [ … ])` takes the assembly's name and its parameters, in the order the
form shows them, and gives back their values by name: `p.length`, `p.wood`.

- `length(name, default, min, max)`: millimetres. The default and the range may be text
  with a unit: `length("width", "24 in", "6 in", "48 in")`.
- `number(name, default, min, max)`: a plain number, an angle or a ratio.
- `count(name, default, min, max)`: a whole number.
- `choice(name, default, ["a", "b"])`, `flag(name, true)`, `wood(name, "Oak")`.

The range is optional: `length("overhang", 20)`. A name is letters, digits and `_`; the
form shows `rod_diameter` as "Rod diameter".

### Boards and woodworking operations {#boards}

- `board(name, length, width, thickness)` makes a part: a board lying flat, its length
  along X, its width along Y and its thickness up Z, from the origin. Its thickness is the
  part's `thickness` parameter. A map of options may follow: `#{ wood: "Walnut", grain:
  "width" }`.
- `outline(name, [[x, y], …], thickness)` makes a board of any straight-sided shape.

Each operation is the form's, named as the shop output names it:

- `groove(part, face, fence, offset, width, depth)`, and with two more lengths, stopped
  short of each end: `groove(…, start, end)`.
- `dado(part, face, fence, offset, width, depth)`: a groove across the grain, set up on
  the table saw.
- `rabbet(part, face, fence, width, depth)`, stopped the same way as a groove.
- `hole(part, face, [x, y, z], diameter, depth)`: the depth a length or `"through"`; a
  sixth argument names the bit, `"forstner"`, `"twist"`, `"auger"`, `"hole_saw"` or the
  default `"brad_point"`. The centre is a point of the board, in its own frame.
- `holes(part, face, [[x, y, z], …], diameter, depth)`: one hole, copied to every point.
- `line_bore(part, face, fence)`: two rows of shelf-pin holes, 5 mm on a 32 mm pitch, 37
  mm from the front edge; a map changes any of `rows` (`"front"` for one row), `setback`,
  `pitch`, `diameter`, `depth`, `first`, `last` and `bit`.
- `set_wood(part, "Cherry")`, `rename_part(part, name)`.

### Faces {#faces}

A face is named in the board's own frame: `"top"` and `"bottom"` (its thickness),
`"front"` and `"back"` (its width), `"left"` and `"right"` (its ends). Each names the
outermost flat face looking that way, so a grooved top is still the top. The fence is the
face the operation is measured from, as the fence of the machine runs against it.

### Placing and joining {#placing}

- `place(part, name, [x, y, z])` puts an instance of the part in the assembly, its lowest
  corner at that point, and gives it back. `place(part, name, [x, y, z], [rx, ry, rz])`
  turns it first, in degrees about X, then Y, then Z: `[90, 0, 0]` stands a board on its
  edge. A placed piece is fixed where it is put.
- `mate(a, face_a, b, face_b)` holds two faces against each other.
- `join(a, face_a, b, face_b, joint)` holds them with a joint, cut into both parts as the
  Join tab cuts it: the first is the board butted into, the second the board whose end
  is butted. The joints are `box_joint()`, `box_joint(finger)`,
  `box_joint(finger, cutter)`, `dowels(diameter, length, count)`, `dominos("5x30",
  count)`, `biscuits(10, count)`, `pocket_screws(screw_length, count)` and
  `dovetails(count, pin_width)`.

### Hardware {#hardware}

`hardware(instance, face, edge, kind, setback, along)` fits hardware on a face, set out
from an edge face, and with two more arguments, `other, other_face`, into the part it
fixes. The kinds are `screw(diameter, length)`, `shelf_pin(diameter)`, `cam_lock()`,
`confirmat()`, `wall_hanger()` and `wall_anchor()`. The bill of materials counts them.

## Macros {#macros}

In the assembly window, **Assemble › Script** opens the same panel. There a script that
is not a generator is a macro: it runs on the assembly on screen, as one step that one
**Undo** takes back. The samples **Shelf pins on every side (macro)**, **Cut list per
material (macro)** and **Rename parts by position (macro)** are ones.

A macro has everything a generator has — it can add boards and place them — and reads
the assembly:

- `assembly_name()`.
- `parts()`: each part with its `id`, `name`, `material`, `size` (longest first, in mm),
  `count` of instances and whether it is `embedded` in the assembly.
- `instances()`: each with its `id`, `name`, `part`, and its `min` and `max` corners in
  the assembly.
- `cut_list()`: a row a part, with `name`, `material`, `count`, `length`, `width` and
  `thickness`, sorted by material.
- `facing(instance, "right")`: the face of the instance's part that looks that way in the
  assembly, to work a part from where it stands.
- `rename_instance(instance, name)`.

Only a part stored in the assembly can be worked: one kept in its own file is that file's
to change, so open it to work it.

## Files a script hands back {#files}

A script never writes a file. `save_text(name, text)` hands back text — a CSV, a list —
named `….csv`, `.txt`, `.tsv`, `.md`, `.json`, `.svg` or `.html`. When the run ends, the
panel shows a Save button for each; the file is written only where you choose in the
save dialog, and not at all if you cancel. `fmt_mm(value, places)` writes a number with
that many decimals.

## Regenerate {#regenerate}

Open **Script** in the window of an assembly a generator made: the panel opens on its
script, with its form filled with the values it was made with. Change them and click
**Regenerate**: the assembly is made again in place, keeping its name, its units and its
backdrop. What you changed by hand in its pieces since is not kept, because the pieces
are made anew; **Undo** brings the assembly back as it was.

## Saving scripts {#saving}

- **Save in the part** keeps the script in the part's file, for whoever opens it next. It
  is an edit like any other: it marks the part changed, and Undo takes it back.
- **Save in my scripts** keeps it in your scripts folder, a `.rhai` file per script beside
  your preferences, offered in every part.
- **Delete** removes the script open in the editor from where it was saved. A sample cannot
  be deleted; save it under a name of your own to change it.

A name is at most 64 characters, does not start with a dot, and holds none of
`/ \ : * ? " < > |`, so it is a file name on every system.

## When a script stops {#stops}

A script stops at a mistake of its own — a misspelt name, a missing bracket — or when an
operation refuses what it was given, as the form would: an extrude of a sketch that is
not there, a depth that does not read. The panel says at which line and column it stopped and why, and
the part is exactly as it was before the run: nothing the script made before that line
stays.

A feature that is added but fails to build does not stop the script. It shows in the tree
marked failed, with its reason, like one you added yourself; `failed(feature)` lets a
script check.

## What a script cannot do {#sandbox}

A script reaches the part, or the assembly, and nothing else: it cannot read or write
files, reach the network or start programs; the only text that leaves it is what it hands
back to be saved, and you choose where (see [Files a script hands back](#files)). A macro or
a generator that stops leaves the assembly exactly as it was. A script that runs too long — more than 30 seconds, or a loop
that does not end — is stopped, and the part is left as it was.
