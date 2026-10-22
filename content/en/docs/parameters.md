---
title: "Parameters and expressions"
weight: 9
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "Sizes that follow a named value."
source: "docs/user/en/parameters.md"
---
Plywood sold as 18 mm is often 17.6. If every thickness, dado width and groove depth
says `thickness` instead of `18`, measuring the sheet and changing one number resizes
the whole part. That is what parameters are for.

## Add a parameter {#add}

1. **Shape › Parameters** opens the part's list of parameters.
2. Under **Add a parameter**, type a **Name** — a letter or `_` first, then letters,
   digits or `_`, and not a unit or a function such as `in` or `max`: `thickness`,
   `shelf_height`, `back_t` — and its value, `18 mm`, or an
   expression of other parameters: `thickness * 2`.
3. Click **Add**.

Each row shows the **Name**, the **Expression** as you typed it and the **Value** it
works out to. **Edit** changes a row — renaming a parameter renames it in every field that
uses it — and **Delete** removes it on a second click. A parameter still in use is not
deleted: the list says which features use it, so you can change those first.

## Use one in a field {#use}

Every length field in woodCAM takes an expression as well as a plain length: an extrude's
**Depth**, a groove's **Width**, a dimension typed in a sketch, a pattern's **Spacing**.
Type the parameter's name, or a calculation with it:

- `thickness`
- `thickness / 3`
- `(width - 2 * thickness) / 2`
- `shelf_height + 32`

The field shows an ƒ badge with the value it comes to, and the expression on hover. A
mistake — a name that does not exist, a length multiplied by a length — is said under
the field as you type, not after **Apply**.

From then on the field follows the parameter. Typing a plain number over it stops it
following; the field warns you before you apply. A calculation with no name in it,
`600 - 2*18`, follows nothing: it is worked out and kept as the length it comes to,
shown as `= 564 mm` beside the field, with no ƒ.

## What an expression can hold {#expressions}

- Numbers with or without a unit, fractions included: `18`, `18 mm`, `3/4"`, `1 1/2 in`,
  `6' 2"`.
- `+`, `-`, `*`, `/` and brackets.
- The functions `min`, `max`, `round`, `floor` and `ceil`: `max(thickness, 12 mm)`.

A bare number is a plain number while it is multiplied — `thickness * 2` is twice the
thickness — and a length where it has to be one, read in the units it was typed in. So
`thickness = 18`, typed in a part shown in millimetres, stays 18 mm if you switch the part
to inches later.

Inside a longer expression a hyphen is always a minus: `2-1/2` is one and a half. On its
own in a field, `1-1/2"` is still the tape's one and a half inches.

## When a parameter changes {#change}

Only the features whose values moved are rebuilt, with everything after them. A parameter
that cannot be worked out — it uses itself through another, divides by zero, names a
parameter that is gone — fails the features that use it, each saying which parameter, and
nothing else.

## Worked example: a side that follows its stock {#example}

1. New part. **Parameters**: add `thickness` = `18 mm` and `shelf_height` = `300 mm`.
2. A 720 × 300 rectangle on the Top plane, extruded with **Depth** `thickness`.
3. A **Dado** on the top face, fence against the end: **From the fence** `shelf_height`,
   **Width** `thickness`, **Depth** `thickness / 3`.
4. Your sheet measures 19 mm: **Edit** `thickness` to `19 mm`. The side becomes 19 mm
   thick and the dado 19 mm wide and 6.33 mm deep, with nothing else to touch.

![The side after thickness was changed to 19 mm: the board and its dado both follow](docs/img/en/parameters-side.svg)

## Troubleshooting {#troubleshooting}

### A field or a parameter is refused {#expression-error}

A field says as you type why it cannot read what you typed:

- *there is no parameter named* a name: it is misspelt, or the parameter was renamed or
  deleted. Names are case sensitive.
- *depends on itself*: two parameters use each other, directly or through a third. One of
  them has to be a plain value.
- *this needs a length, and it comes out as a plain number*: add a unit, `18 mm`, or
  multiply a length.
- *it divides by zero*: a parameter the expression divides by is 0.

A parameter that stops working after a change fails the features that use it, each
saying which parameter. Fix the parameter and every one of them builds again.

## Related pages {#related}

- [Sketching](sketching.md#dimension): dimensions typed as expressions.
- [Woodworking operations](operations.md): the fields a cut takes.
- [Getting started](getting-started.md#units): lengths in millimetres and inches.
