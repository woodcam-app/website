---
title: "Getting started"
weight: 1
group: "Start here"
group_anchor: "start"
group_weight: 1
description: "The window, units, preferences, saving and getting your work back after a crash."
source: "docs/user/en/getting-started.md"
---
woodCAM is a desktop program: you draw a part, cut named joints into it, and it gives you
the cut sheet, the drawing and the CNC program. This page shows the window, how to start
and keep your work, and how to set woodCAM up for your shop.

## Installing and starting woodCAM {#install}

woodCAM is installed from the package made for your computer (on Linux a `.deb` package
or an AppImage). Once installed, start it from your applications menu like any other
program. It needs no network and no account: everything, this guide included, is on your
computer.

Only one woodCAM runs at a time. Starting it again brings the open window to the front
rather than opening a second copy that could overwrite your file.

## The welcome screen {#welcome}

The first thing woodCAM shows is the welcome screen, over a sample board.

![The welcome screen: ways to start on the left, recent files on the right](docs/img/en/getting-started-welcome.png)

- **New part**: an empty part, in the units and wood set in the Preferences.
- **New assembly**: an empty assembly to place parts in.
- **New cabinet…**: a base cabinet made from its outside sizes, with its parts and
  joints already in place.
- **Open part…** and **Open assembly…**: a `.wcam` part file or a `.wcasm` assembly file.
- **Sample board**: a 600 × 300 × 18 mm oak side panel with a dowel hole, to try things on.
- **Sample carcass**: two sides and a shelf, jointed, to try the assembly window on.
- **Recent** lists the parts and assemblies you opened or saved last. A file that has been
  moved or deleted is taken off the list, with a message saying so.

**Close** (or `Esc`) keeps the sample board on screen. Untick **Show at start** to go
straight to the window next time; the same choice is in the Preferences.

## The window {#window}

![The part window with the sample board](docs/img/en/getting-started-window.png)

- *Top left*: the **File** and **Help** menus, **Undo** and **Redo**, and the part's name.
  A dot after the name means there are changes not saved yet.
- *Tabs*: the tools, in the order you work — **Sketch**, **Shape**, **Joinery**,
  **Assemble**, **Shop**. Each tab's buttons are grouped by what they do.
- **Features**, on the left: the part's history, one row per step, in order. A step that
  failed shows a ⚠ and the reason on its row.
- *The view*, in the middle: the part, drawn in its wood.
- *The panel* on the right: the part's **Material**, **Grain** and **Finish** when
  nothing is selected, a feature's values when one is, and the form of the command you
  are running. **Can run on this** lists the commands that apply to what you picked.
- *The status bar* at the bottom: what woodCAM just did, a hint for what to do next, and
  the `mm` / `in` switch.

A greyed-out button says why when you hover it: "Pick the flat face to groove in the view".
That is woodCAM telling you what the command needs, not that it is broken.

### Moving around the part {#navigate}

- Drag with the left button to turn the part, drag with the middle button to slide it,
  and turn the wheel to zoom.
- Click a face, an edge or a corner to pick it. Right-click it for the commands it can take.
- The view buttons at the bottom left, or the keys, show the part square on: `0` iso,
  `1` top, `2` bottom, `3` front, `4` back, `5` left, `6` right, and `Z` frames the whole
  part.
- **Tape** (`M`), pinned at the right of the tabs, measures an area, a length, a diameter,
  or the distance between two picks. Two picks also read ΔX, ΔY and ΔZ, drawn as red,
  green and blue legs beside the line, each with its length written on it, and, for two parallel flat faces, the
  **Perpendicular** gap square to them. Two holes or dowels, picked by their bores or
  their rims, are measured centre to centre: the line runs axis to axis and the tag
  reads their spacing. Hold `Ctrl` to read rim to rim instead, the "Gap" of wood left
  between them. Its **mm** / **in** buttons read it in either unit
  without changing the document's.
- **Recent**, at the top left of the view, opens the files worked on last, Parts and
  Assemblies apart, newest first, the one on screen marked. A click opens one, asking
  first if there are unsaved changes. Click **Recent** again to fold it away; it stays
  as you left it.

### The backdrop and the room {#presentation}

The **View** tab changes the colour behind the model, stands it in a furnished room and
renders it as a photographic still: see [Showing your work](presentation.md).

### Finding a command {#search}

Press `Ctrl K` (or click **Search commands**) and type a few letters of what you want:
`dado`, `fillet`, `cut sheet`. The list says where the command lives and, when it cannot
run yet, what it needs. English names work in every language. Most commands also have a
letter shortcut, shown on their button: `S` New sketch, `E` Extrude, `G` Groove, and so on.

`Ctrl Z` undoes and `Ctrl Shift Z` redoes, as far back as your session goes.
`Ctrl N` starts a new document and `Ctrl O` opens one: a small window asks whether
you mean a part or an assembly, from either window.

## What the part is made of {#material}

**Shape › Material**, or a right-click on the part or on empty space, or a click on the
part's own row at the top of **Features**, shows the part in the panel with its
**Material**: every choice as a swatch, grouped **Solid wood**, **Sheet goods**,
**Plastic** and **Metal**, with the part's own marked. Click another to change it.

The change is one step, undone with `Ctrl Z`. The view draws the new material — grain for
wood, a flat or metallic surface for plastic and metal — and the cut sheet, the bill of
materials and the stock layout name it. Each material has a weight, which the assembly
guide uses to say when a part takes two people to lift. MDF, HDF, particleboard, OSB,
melamine-faced board, HPL, plastics and metals have no grain, so the cut sheet lets them be
laid out either way round.

## Millimetres or inches {#units}

The `mm` / `in` switch at the bottom right changes how the part's lengths are shown.
It never changes the part: an 18 mm board is the same board in either.

You can type a length either way in any field, whatever the switch shows:

| You type | It means |
|---|---|
| `18` | 18 mm in a part shown in mm, 18 inches in a part shown in inches |
| `18 mm`, `1.8 cm` | always millimetres |
| `3/4`, `3/4"`, `1 1/2"`, `1-1/2"` | inches, written as on a tape |
| `6' 2"` | feet and inches |
| `0,75` | a decimal comma works too |
| `3/4+1/8`, `(3/4)/2`, `12 + 39`, `600 - 2*18` | the sum worked out: 7/8", 3/8", 51 mm, 564 mm |

A sum is kept as the length it comes to, and the field shows it beside the text,
`= 7/8"`. Its bare numbers read as `18` alone does, in the part's units. `1-1/2"` alone
is still an inch and a half, not a subtraction. To make a field follow a parameter,
type its name: see [Parameters](parameters.md).

Inches are shown as fractions — to 1/64" on screen, to 1/32" on the cut sheet — and a
length that does not fall on a fraction says so: `scant 23/32"` is a little under,
`strong 23/32"` a little over. On the cut sheet an 18 mm panel is a scant 23/32", so a
dado cut for true 23/32" plywood would be a quarter of a millimetre loose on it.

## Preferences {#preferences}

**File › Preferences…** (`Ctrl ,`) sets:

- **Units** and **Wood** for new parts and assemblies. Parts already open keep theirs.
- **Snapping**: whether the sketch cursor sticks to corners, middles and edges, and how
  close it has to come (**Snap radius**, in screen pixels).
- **Autosave**: how often unsaved work is copied aside (every minute unless you choose
  otherwise), or **Off**.
- **At start**: whether the welcome screen opens.
- **Language**: English or French, or **Automatic** to follow your computer. The guide
  follows it too.
- **CNC router**: its rapid rate, acceleration and tool-change time, for run times.
- **Costing**: the currency, the CNC and labour rates, margin, VAT and how sheets are
  billed, for the [Cost panel and quotes](costing.md#rates).
- **Wood movement**: the driest and dampest the wood gets where the work will live, for
  the [woodworking checks](checks.md#moisture).
- **Shelf sag**: what a shelf carries unless it has its own load, for the
  [shelf sag check](checks.md#shelf-load).

## Saving, opening and renaming {#save}

- **File › Save part** (`Ctrl S`) saves to the part's file; the first time, it asks where.
- **File › Save part as…** (`Ctrl Shift S`) saves a copy under another name.
- **File › Open part…** opens a `.wcam` file — or a `.wcasm`, or a STEP file from
  another CAD program ([Files from other CAD programs](import.md)) — and
  **File › Open recent** the files you used last.

If the part on screen has unsaved changes, woodCAM asks before anything replaces it.

To rename the part, click its name at the top left, or press `F2`, type the new name and
press `Enter` (`Esc` keeps the old one). That renames the part itself — the name on its cut
sheet and drawings. Its file keeps its name until **Save part as…**, which offers the new
one.

A part whose file is damaged, or whose feature cannot be built by this version, still
opens: what cannot be built is marked failed, and the rest is there to fix.

## If woodCAM closes without saving {#autosave}

While you work, woodCAM copies any part or assembly with unsaved changes aside, at the
interval set in the Preferences. After a normal session nothing is left over. If woodCAM
was closed by a crash, a kill or a power cut, the next start asks, for each document it
kept, and says how long ago its copy was taken — *taken 3 minutes ago* — so you know how
much work it holds:

- **Restore** opens the copy, marked unsaved. Your file on disk is not touched until you
  save, and saving writes to the file the document had.
- **Discard** throws the copy away.
- **Later** leaves it where it is, to be offered again at the next start.

Nothing is thrown away without your answer. A copy that cannot be read is moved into a
`corrupt` folder beside the others and named in a message; the rest still open. With the
interval at a minute, the default, a crash costs at most about a minute of work.

## Where to go next {#next}

- [Your first part](first-part.md): a cabinet side from sketch to groove, step by step.
- [Sketching](sketching.md): every drawing tool, snapping and dimensions.
- [Features](features.md): turning a sketch into wood, and what to do when a step fails.
- [The cabinet generator](cabinet.md): a whole cabinet from its sizes, then to the shop.
