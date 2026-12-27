---
title: "JST PH 2.0 mm Connectors and 2-Pin Cable Pinouts"
description: "Identify a JST PH connector, read a two-pin drawing from either side and specify the contacts, wire and opposite end for a custom cable."
pubDate: 2025-01-15
category: Technical Guides
heroImage: /images/blog/blog-connector-selection.webp
---

<div class="leading-relaxed text-text-secondary [&_h2]:mt-12 [&_h2]:mb-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-text-primary [&_h3]:mt-7 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-text-primary [&_p]:mb-4 [&_strong]:text-text-primary [&_ol]:list-decimal [&_ul]:list-disc [&_ol]:pl-6 [&_ul]:pl-6 [&_li]:mb-2 [&_ol]:mb-5 [&_ul]:mb-5 [&_a]:text-accent-cyan [&_a]:underline [&_a]:underline-offset-4">

JST PH is a wire-to-board connector family with **2.0 mm pitch**. On a two-position housing, measure between the centers of the cavities. The outside width includes the plastic walls. For a replacement cable, check the board header and the housing profile as well as the spacing.

## How do I read a 2-pin JST PH pinout?

Find the viewing direction on the drawing first. The mating face points toward the board header. The wires enter from the other side. If you turn the housing around while keeping the same edge up, the two cavities trade places on the page.

<figure id="pinout" class="scroll-mt-28 my-7 border border-border bg-bg-secondary p-4 md:p-7">
  <figcaption class="font-bold text-text-primary text-lg">Two views of the same housing</figcaption>
  <div class="grid sm:grid-cols-2 gap-5 mt-5 mb-4">
    <div class="text-center">
      <div class="text-text-primary mb-2">Mating face</div>
      <div class="font-mono text-xs uppercase tracking-wider">Reference edge up ↑</div>
      <div class="mx-auto mt-2 max-w-56 grid grid-cols-2 gap-2 p-3 bg-bg-primary border-t-4 border-slate-400 font-mono text-xl font-bold">
        <span class="py-2 border border-accent-cyan text-accent-cyan">A</span>
        <span class="py-2 border border-amber-300 text-amber-300">B</span>
      </div>
    </div>
    <div class="text-center">
      <div class="text-text-primary mb-2">Wire entry</div>
      <div class="font-mono text-xs uppercase tracking-wider">Reference edge up ↑</div>
      <div class="mx-auto mt-2 max-w-56 grid grid-cols-2 gap-2 p-3 bg-bg-primary border-t-4 border-slate-400 font-mono text-xl font-bold">
        <span class="py-2 border border-amber-300 text-amber-300">B</span>
        <span class="py-2 border border-accent-cyan text-accent-cyan">A</span>
      </div>
    </div>
  </div>
  <div class="text-sm">A and B track the same two cavities in both views. The letters and colors are illustrative. They carry no pin number or polarity assignment.</div>
</figure>

**Which pin is positive?** A housing alone cannot tell you. Use the equipment schematic and the specified connector drawing to identify each circuit. Mark the reference edge and pin 1 on the drawing you send. If the available documents disagree, resolve the discrepancy with the equipment designer before use.

## Which parts go into a PH cable?

- **Board header.** Identify the mating part and the direction the cable approaches the board. Check clearance for the housing and the wire bend inside the enclosure.
- **Wire-side housing.** Specify the number of positions, including unused cavities. If the family is uncertain, [compare PH, XH and EH housings](/compatibility/jst-compatible/) before choosing the contacts.
- **Crimp contacts.** Select the contact for the housing, conductor size and insulation outside diameter. Record its part number separately from the housing number.

## What wire size fits the crimp contact?

Start with the contact part number. In the [JST PH contact table](https://www.jst.com/wp-content/uploads/2025/06/ePH.pdf#page=2), read the conductor and insulation limits across the same row. Two wires with the same AWG can have different insulation thicknesses. Check both against the wire data sheet.

The [AWG conversion chart](/technical-resources/wire-gauge-chart/) helps compare conductor sizes. For strip length, crimp tooling and acceptance limits, use the application instructions for the selected terminal. Check the [manufacturer’s PH specifications](https://www.jst.com/products/crimp-style-connectors-wire-to-board-type/ph-connector/) for the conditions behind electrical ratings.

## Loose leads or a populated housing?

Choose [pre-crimped leads](/products/pre-crimped-wire-assembly/) if your team will load the housing. For a ready-to-mate cable, specify the populated housing at one end and describe the other end separately. A cut end, a stripped end and a second populated housing each require different instructions.

## What should the sample drawing show?

1. Label both ends and mark the viewing direction for each connector.
2. Give each conductor a wire ID and map its starting cavity to its destination. Include the circuit name, wire specification and color.
3. Dimension the finished length between labeled points and give a tolerance. Include any branch lengths and end preparation.
4. Compare the sample with the intended mating part and check the circuit map against the released drawing. Record any corrections under a new revision.

Use the [blank wire list and filling instructions](/blog/wire-harness-design-guide/#wire-list) to keep the mapping with your drawing. For an assembled cable, see [how to specify a two-pin PH cable](/products/jst-compatible-wire-assembly/#ph-cable).

</div>
