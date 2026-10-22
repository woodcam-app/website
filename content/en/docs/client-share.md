---
title: "Client presentation and reply"
weight: 35
group: "Assemblies and the shop"
group_anchor: "shop"
group_weight: 3
description: "One offline web page to e-mail to the client — the design in 3D, the quote, your terms — and their approval read back and kept."
source: "docs/user/en/client-share.md"
---
**Shop › Presentation** makes one web page you e-mail to your client: the design in 3D,
which they can turn, zoom and pull apart; its overall size; what it is made of and finished
with; your quote and your terms; and a short form where they approve it or say what to
change. **Shop › Client reply** reads their answer back into woodCAM.

Nothing is put online. The page is a single `.html` file with everything inside it — the
3D view, the photos of the boards, your logo — and it works offline, in any recent browser,
on a computer, a tablet or a phone. It sends nothing anywhere: the client e-mails you the
reply it writes.

## Make the presentation {#export}

1. Open the job — the assembly, or a part on its own — and click **Presentation** in the
   **Share** group of the **Shop** tab (or find it with `Ctrl K`).
2. Choose the **Page language** — your client's, which need not be yours. The quote is
   written in it too, « Total TTC » and all.
3. Choose how much of the quote to show (**Quote**):
   - **Every line, as the quote PDF**: the same lines, prices, margin, VAT and total as
     [Save quote](costing.md).
   - **Totals only**: the total before VAT, the VAT and the total, without line prices,
     hourly rates or margin.
   - **No quote**: the design alone, for comments before you price it.
4. Choose the **3D detail**. *Standard* is right for nearly everything; *Light* makes the
   smallest file for a large job, without the edge lines; *Full* sends exactly what the
   window draws.
5. Type who it is for and the **Quote number**, as for Save quote.
6. Fill in **Your details (kept for next time)** once — business name, address, the e-mail replies should go
   to, your terms, how many days a quote holds, and your logo. They are kept for the next
   presentation.
7. Click **Export…** and choose where to save. The dialog says how big the file is and its
   *reference*, a code like `WC1-3F9A2C71D0-2N9C-4598` that names this design and this
   total.

The quote is priced exactly as the [Cost panel](costing.md) prices it, with the labour
hours you typed there, so the page cannot show another total.

What the client sees: each part in its wood, painted parts in their paint, a part placed
on a [board photo](board-photos.md) in that photo, and the fittings in metal. For an
assembly, a slider pulls it apart as the window's exploded view does.

## What the client does {#reply}

The client opens the file, looks, and at the bottom types their name, picks *Approve* or
*Request changes*, writes any comments and clicks *Prepare my reply*. The page writes a
short reply — the reference, their decision, their name and comments, and a check code —
and offers *Send by e-mail*, which opens their mail program addressed to you, and *Copy
reply text* for webmail.

## Read the reply back {#import}

1. Open the same document and click **Client reply** in the **Share** group.
2. Paste the client's e-mail — the whole message is fine, quoted with `>` or not.
3. Click **Check**. woodCAM reads the reply and says whether it can be trusted:
   - *It matches*: the check code agrees with what it says, and it answers this design
     at this total.
   - *Edited*: a word or the decision was changed after the client sent it, or the
     reference was mistyped.
   - *Another design* or *another total*: the design or the quote changed since you
     exported the presentation. Export a new one and send it again.
4. Click **Record** to keep a matching reply. It is written into the document's own file at
   once — your unsaved edits are not saved with it — and listed under **Replies kept in
   this file**, newest first. The document must have been saved once.

The client's comments are shown in every case, so a reply about an older design is still
read; it is just not recorded as an approval of this one.

The check code catches slips and casual edits; it is not a signature. Who sent the reply
is the e-mail's to say.

## Size and privacy {#privacy}

A cabinet is a few hundred kilobytes; a whole kitchen at *Light* detail a few megabytes.
A board photo over 3 MB is left out, and its parts drawn as wood. The page holds no file
paths from your computer, no stock prices, no rates beyond what the quote you chose prints.
