---
title: "Shop floor on a phone"
weight: 34
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "The job shared with the shop's phones — each label's QR code opens its part's page — and every piece ticked off stage by stage."
source: "docs/user/en/shop-floor.md"
---
**Shop › Shop floor** shares the job with the phones in your shop. Scan the QR code on a
piece's label and the phone opens that part: its drawing, its size, wood and grain, its
operations in the cut sheet's words, its drilling steps, the sheet or board it comes from
and the assembly steps it goes into. On the same page the bench ticks off each piece as it
is cut, machined, banded, finished and assembled, and the office sees how far the job is.

Nothing leaves the shop: the phones talk to woodCAM on your computer over the shop's own
network, with no account and no internet. Nothing is shared until you turn it on.

## Turn it on {#share}

1. Open the job — the assembly, or a part on its own — and click **Shop floor** on the
   **Shop** tab (or find it with `Ctrl K`).
2. Click **Share on the shop network**. woodCAM makes the phone pages, which takes a moment
   on a large job, and the bar turns green: *ON*, with the job's link and its QR code.
3. Scan the QR code with a phone on the same network (the shop's Wi-Fi), or type the link.
   The phone shows the job and every part.

While sharing is on, the **Shop floor** button on the ribbon stays pressed, in both
windows, so you can see it is on with the window closed.

The phone pages are a copy of the design as it was when you shared it; each page says when
it was made and, when the job is released to the shop, which release
([revision changes](shop.md#revisions)). After changing the design, click **Update the
phone pages**: the ticks are kept.

## Labels that open on a phone {#labels}

[Print the labels](labels.md) *while sharing is on* and each label's QR code opens its own
piece's page on a phone, that piece outlined. Printed with sharing off, the codes keep the
`woodcam://` link that opens the file on a computer.

The link stays the same from one day to the next, even after woodCAM or the computer is
restarted, so labels printed on Monday still open on Wednesday — as long as sharing is on
and the computer keeps its address on the network. Ask whoever runs the network to give
the shop computer a fixed address.

## Ticking the work {#progress}

On a part's page each piece has a row of buttons: *Cut*, *Machined*, *Edge-banded*
(only for a part with bands), *Sanded / finished* and *Assembled*. Tap one to tick it,
tap it again to take the tick off.

On the computer, the **Progress** table of the Shop floor window lists every part, each
stage counted over its pieces (`1/2` is one of two pieces), with the job's total above.
Click a part to see its pieces and tick them from the desk. The table follows the phones
while the window is open.

The ticks are kept in a file beside the job's, `Kitchen.wcasm.progress.json` beside
`Kitchen.wcasm`, so they stay with the job when you copy its folder. Save a new job before
ticking: a job never saved keeps its ticks only until woodCAM closes. If that file is ever
damaged, the job still opens and shares as usual with no ticks, and the damaged file is
kept beside it as `….progress.json.damaged`.

## Turn it off {#stop}

- **Stop sharing** closes the connection at once: every phone page stops answering. The
  ticks are kept; share again later and the same link works.
- **New link…** makes a new secret link. Every QR code printed so far and every link a
  phone kept stop working — use it when a link went somewhere it should not. Print the
  labels again afterwards.

Closing woodCAM stops sharing too.

## Safety {#safety}

- Only phones on the same network can reach the pages, and only with the link: it carries
  a long random secret, and a request without it is refused.
- The pages show the job and nothing else; no file on the computer can be opened through
  them. The only thing a phone can change is a tick.
- woodCAM listens on the computer's address in the shop network only (a `192.168.…`,
  `10.…` or `172.16–31.…` address). A computer not on such a network is told so and
  nothing is shared.

## Related pages {#related}

- [Part labels](labels.md): the labels whose codes open the pages.
- [Stock layout](stock.md): the sheet or board each piece comes from.
- [The drilling guide](drilling-guide.md) and [the assembly guide](assembly-guide.md):
  the steps the pages show.
