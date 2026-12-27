---
title: "Wire Harness Design Guide and From-To List Template"
description: "Download a blank CSV wire list and review ten harness design decisions, from connector and wire selection to branch lengths, test records and revision control."
pubDate: 2025-01-10
category: Design & Engineering
heroImage: /images/blog/blog-wire-harness-design.webp
---

<div class="leading-relaxed text-text-secondary [&_h2]:mt-12 [&_h2]:mb-5 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-text-primary [&_h3]:mt-7 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-text-primary [&_p]:mb-4 [&_strong]:text-text-primary [&_ol]:list-decimal [&_ul]:list-disc [&_ol]:pl-6 [&_ul]:pl-6 [&_li]:mb-2 [&_ol]:mb-5 [&_ul]:mb-5 [&_a]:text-accent-cyan [&_a]:underline [&_a]:underline-offset-4">

A harness drawing shows how the cable fits. A from-to list tells the assembler where each wire starts and ends. Use one row per wire segment and keep the wire list on the same revision as the drawing.

<div class="my-8 border border-accent-cyan/40 bg-bg-secondary p-5 md:p-7">
  <strong class="block text-xl text-text-primary mb-2">Wire harness from-to list template</strong>
  <div class="mb-5">18 blank fields for endpoints, wire IDs, contacts, lengths, tolerances and markers. Open the CSV in Excel or your preferred spreadsheet editor.</div>
  <a id="wire-list" class="inline-block scroll-mt-32 bg-accent-cyan px-5 py-3 font-bold !text-bg-primary !no-underline hover:bg-accent-green" href="/downloads/trycay-wire-list.csv" download="trycay-wire-list.csv">Download wire list (CSV)</a>
</div>

## 1. Connector Selection

### Compatibility vs. Cost
While proprietary connectors offer unique features, industry-standard families like JST PH/XH, Molex Micro-Fit, and TE AMP series provide:
- Better availability
- Lower costs through competition
- Multiple sourcing options
- Proven reliability

### Current and Voltage Requirements
Record the operating conditions and identify the limits for the complete wire, contact and housing combination. Include transients and temperature conditions in the engineering review.

## 2. Wire Gauge Selection

### Conductor size and insulation diameter

Use the [AWG to mm and mm² chart](/technical-resources/wire-gauge-chart/) for nominal solid conductor dimensions. For stranded wire, obtain the actual construction and finished outside diameter from the wire data sheet. Check both against the terminal specification.

### Electrical requirements

Document the circuit load, run length, ambient temperature, bundling and permitted voltage drop for engineering review. Use the applicable wire, terminal and equipment specifications for the intended installation. A gauge conversion alone cannot establish a safe operating current.

## 3. Cable Length and Routing

### Minimize Length
Shorter cables reduce:
- Material costs
- Signal degradation
- Voltage drop
- Assembly time

### Service Loops
Include service loops for:
- Assembly flexibility
- Field serviceability
- Strain relief
- Thermal expansion

## 4. Strain Relief

### Why It Matters
Proper strain relief prevents:
- Terminal pull-out
- Wire breakage at crimp point
- Premature failure
- Warranty returns

### Implementation Methods
- Overmolded strain relief (most robust)
- Cable clamps and ties
- Heat shrink tubing
- Zip tie anchor points

## 5. Shielding Considerations

### When to Shield
Shielding is necessary for:
- High-speed signals (>100kHz)
- Sensitive analog circuits
- EMI-sensitive environments
- Automotive applications

### Shield Types
- **Foil Shield**: Excellent coverage, less durable
- **Braid Shield**: Better durability, 85-95% coverage
- **Foil + Braid**: Maximum protection, higher cost

## 6. Environmental Protection

### Temperature Range
Consider:
- Operating temperature extremes
- Storage temperature requirements
- Temperature cycling effects
- Local heat sources

### Moisture Protection
Options include:
- Sealed connectors (IP67 and higher)
- Conformal coating on PCBs
- Potting/encapsulation
- Desiccants in packaging

## 7. Assembly Process Design

### Manual vs. Automated
- **Low Volume**: Manual assembly justified
- **High Volume**: Design for automated assembly
- **Medium Volume**: Hybrid approach often optimal

### Assembly Time Optimization
Reduce time by:
- Minimizing connector types
- Using color-coded wires
- Optimizing wire routing
- Providing clear documentation

## 8. Testing Requirements

### 100% Testing Recommended
- Continuity testing (minimum)
- Hi-pot testing (when applicable)
- Insulation resistance testing
- Visual inspection

### Test Point Access
Design includes:
- Easy access to all circuits
- Built-in test points where practical
- Connector mating for test equipment

## 9. Documentation

### How to fill in the from-to list

<a class="inline-block my-3 border border-accent-cyan px-4 py-2 font-bold !no-underline hover:bg-accent-cyan/10" href="/downloads/trycay-wire-list.csv" download="trycay-wire-list.csv">Download the blank wire list (CSV)</a>

1. Set connector, cavity and wire ID columns to text before importing so leading zeros survive. Identify both ends, including the terminal strip level where applicable.
2. For a splice, use its reference as the end of one segment and the start of each outgoing segment. Give each segment a unique wire ID.
3. Specify the contact at each end, wire construction, gauge, color and marker text. Identify whether length means cut length or finished length. Mark the measurement points on the drawing.
4. Compare the list with the connector views and approved schematic. Identify spare cavities on the pin map and resolve duplicate IDs or missing endpoints before release.

For a cabinet build, see [PLC terminal mapping and breakout dimensions](/applications/industrial-control/). Include the wire list in the [first sample inspection](/blog/quality-testing-guide/).

### Essential Documents
- Assembly drawings with dimensions
- Bill of Materials (BOM) with approved vendors
- Wire run list with color codes
- Test procedures
- Quality requirements

### Revision Control
Implement proper:
- Document versioning
- Change notification process
- Approval workflows
- Archive system

## 10. Design for Cost

### Material Cost Optimization
- Balance performance vs. price
- Consider total landed cost
- Evaluate standard vs. custom solutions
- Account for tooling costs

### Assembly Cost Reduction
Strategies include:
- Reducing part count
- Simplifying assembly sequence
- Using common components
- Minimizing special handling

## Common Design Mistakes

### 1. Insufficient Current Capacity
**Result**: Overheating, premature failure
**Fix**: Always design with safety margin

### 2. Inadequate Strain Relief
**Result**: Terminal pull-out, wire breakage
**Fix**: Include strain relief in design

### 3. Poor Connector Selection
**Result**: Supply issues, high costs
**Fix**: Use industry-standard families

### 4. Ignoring Assembly Process
**Result**: High production costs, quality issues
**Fix**: Design for manufacturability from start

### 5. Incomplete Documentation
**Result**: Manufacturing errors, delays
**Fix**: Comprehensive, clear documentation

## Design Review Checklist

Before releasing to production, verify:
- [ ] All connectors specified and available
- [ ] Wire gauges appropriate for current
- [ ] Strain relief designed in
- [ ] Environmental requirements met
- [ ] Assembly process defined
- [ ] Testing procedures established
- [ ] Documentation complete and accurate
- [ ] Cost targets met
- [ ] Prototype tested and validated

## Conclusion

Successful wire harness design requires balancing electrical requirements, mechanical constraints, manufacturability, and cost. Working with an experienced manufacturer early in the design process can prevent costly revisions and ensure smooth transition to production.

## Next Steps

- Review your current designs against these factors
- Consult with manufacturing partners early
- Prototype and test before production commitment
- Plan for documentation and change control

For assistance with your wire harness design, contact our engineering team for a free design review.

</div>
