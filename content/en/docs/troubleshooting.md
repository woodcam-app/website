---
title: "Troubleshooting"
weight: 42
group: "Reference"
group_anchor: "reference"
group_weight: 4
description: "What to do when a feature fails, a file will not open, or woodCAM reports an internal error."
source: "docs/user/en/troubleshooting.md"
---
When something does not build, woodCAM keeps your work and says why. This page says where
to look first, and where each kind of problem is covered in detail. Press `F1` with a
failed feature selected to open the section for its reason directly.

## A feature failed {#failed-feature}

A failed feature is kept in the tree, marked ⚠ with its reason, and the rest of the part
is built without it. Nothing is lost: select it, change what the reason points at and
**Apply**, or `Ctrl Z` the change that broke it. The cut sheet and the drawings warn while
a feature is failed, so nobody cuts a board missing a step.

Where each kind of reason is explained:

- a fillet or a chamfer: [A fillet or chamfer fails](features.md#fillet-failed);
- an extrude, a cut or a revolve: [An extrude or a cut fails](features.md#extrude-failed);
- a profile that is open or crosses itself: [A profile that is not closed](sketching.md#profile-open);
- dimensions in conflict: [Dimensions that cannot all hold](sketching.md#sketch-conflict);
- a groove, a pocket, a hole or a line bore: [Woodworking operations](operations.md#troubleshooting);
- a pattern's copies: [When a copy does not fit](patterns.md#copy-failed);
- a parameter or an expression: [A field or a parameter is refused](parameters.md#expression-error);
- a face or a feature that is gone: [A feature lost what it refers to](features.md#reference-lost);
- a joint: [Joinery](joinery.md#troubleshooting);
- a mate: [Mates that do not hold](assemblies.md#mate-failed).

## A file will not open or save {#file}

- *not a woodCAM part file*, or *not a woodCAM assembly file*: the file is of another kind,
  or another program's. Open a part from the part window and an assembly from the assembly
  window.
- *made by a newer woodCAM*: the file was saved by a later version. Open it there, or
  update woodCAM.
- *damaged*: the file was cut short or changed by hand. If woodCAM closed without saving,
  the next start offers the copy it kept (see
  [If woodCAM closes without saving](getting-started.md#autosave)).
- *permission denied* or *no such file or folder*: the folder is read-only, the disk is
  full or gone, or the file was moved. Save somewhere else with **Save part as…**.

## Something went wrong inside woodCAM {#report}

A message that says woodCAM hit an internal error means a mistake in woodCAM, not in your
part. The document stays open and your last change is not applied. Save your work under a
new name, then report what you did just before, with the file if you can share it.
Say which version you have: **Help › About woodCAM** shows it.
