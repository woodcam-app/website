---
title: "Configurations"
weight: 10
group: "Modelling"
group_anchor: "modelling"
group_weight: 2
description: "One part or assembly in several sizes, from a table."
source: "docs/user/en/configurations.md"
---
A bookcase is wanted 600, 900 and 1200 wide. Rather than three files that drift apart,
draw it once with its sizes as [parameters](parameters.md), and give it a table: one row
per size, each setting the parameters and leaving out the features that size does not
have. The part *is* one row at a time, and switching rows rebuilds only what the new
values reach.

## A part's configurations {#part}

1. Give the part the [parameters](parameters.md) its sizes depend on — `width`,
   `shelves` — and use them in its fields.
2. **Shape › Configurations** opens the table.
3. **Add a column…** adds a parameter the table sets, or a feature it can leave out:
   a shelf that only the tall version has.
4. **Add a configuration** adds a row, set as the part is now. The first one made is the
   one the part is in.
5. Type each row's values in its cells, as you would in a length field: `900 mm`,
   `width - 36 mm`. Tick a feature's box to leave it out of that row.

**The part is** switches the part to another row. Rename a row by typing over its name;
**Delete** removes it on a second click. While a row is active, a parameter you change in
**Shape › Parameters** or a feature you suppress in the tree changes that row too, so
switching back never undoes your work without a word.

## An assembly's configurations {#assembly}

Each part placed in an assembly can be in any of its part's configurations: right-click
the instance and pick one, or **As its part file has it**. Two instances in the same
configuration are one part on the cut list; one in another configuration is a line of its
own.

**Assemble › Configurations** gives the assembly a table of its own: its columns are the
assembly's parameters and the instances whose configuration it picks, its rows the sizes
of the whole piece. **The assembly is** switches the piece; only the parts whose
configuration changed are rebuilt. A part embedded in the assembly rather than kept in a
file has one configuration there: save it as a part file to use its others. An instance a
switch could not change is named in the status bar, and the rest switch.

## Shop output {#shop}

The cut list, the drawings and the labels name the configuration: "Bookcase – 900 wide".

## A spreadsheet {#csv}

**Save as CSV…** writes the table for a spreadsheet; **Load a CSV…** reads one back and
replaces the table whole, or refuses it, saying which line does not read. The first
column is the configuration's name, then one column per parameter, then one per feature
left out — headed `Suppress` and the feature's name, a cell `x` to leave it out — or, for
an assembly, one per instance, a cell naming its part's configuration. Commas or
semicolons both read.
