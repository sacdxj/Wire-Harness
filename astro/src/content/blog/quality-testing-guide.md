---
title: "Wire Harness Quality Inspection Checklist for First Samples"
description: "Check a harness sample against the drawing, from connector and pinout to crimp records and continuity. Use the example inspection record to document issues."
pubDate: 2025-01-05
category: Quality & Testing
heroImage: /images/blog/blog-quality-testing-guide.webp
---

## Wire harness inspection checklist

Start with the approved drawing and a sample ID. Record each result against a drawing note or an agreed inspection requirement. A missing requirement needs clarification before you can mark the item as passed.

1. **Confirm the revision.** Match the sample label, drawing revision and bill of materials. Record any approved substitutions.
2. **Check both ends.** Compare housing and terminal part numbers, connector orientation, keying and lock engagement with the drawing.
3. **Trace each wire.** Mark the viewing side and pin 1 at each connector. Check wire gauge, color, occupied cavities and intentionally empty positions against the pin map.
4. **Measure the branches.** Use the specified reference points for overall length, breakouts and sleeves. Record the actual measurements and tolerances.
5. **Review the crimps.** Match the terminal and wire combination to the applicable specification. Review the [crimp inspection criteria](/technical-resources/crimp-quality-standards/) and the required measurement records.
6. **Compare the electrical report with the pin map.** Check for missing connections and unexpected paths. Record the report ID and any exceptions before releasing the sample.

### Example inspection record

A four-position housing can have three wires and still match the drawing. If the drawing leaves cavity 3 empty, a wire in that position needs review even if all three wires show continuity.

- **Sample and revision** — Record the sample ID, drawing number and revision.
- **Requirement** — End A, cavity 3 empty, viewed from the mating face.
- **Observation** — Cavity 3 occupied. Cavity 4 empty.
- **Disposition** — Hold for pin map review. Attach a photo and record the correction and reinspection result.

Use one record per discrepancy. The example illustrates a possible finding. Set acceptance limits from the approved documents for the particular assembly.
## Electrical Testing

### 1. Continuity Testing

#### Purpose
Verifies that all intended electrical connections are complete and there are no open circuits.

#### Methods
- **Point-to-Point Testing**: Each circuit tested individually
- **Automated Test Equipment**: Computer-controlled testers check all circuits
- **Manual Testing**: Used for low volumes or complex configurations

#### Pass Criteria
- Each path meets the resistance limit in the approved test specification
- All circuits show continuity
- No open circuits detected

#### Best Practices
- Test at both ends of harness
- Verify tester calibration regularly
- Document test results for each harness
- Use test fixtures that simulate actual mating

### 2. Insulation Resistance Testing

#### Purpose
Ensures insulation between conductors and between conductors and shield/ground is adequate.

#### Records to review

Check the required circuit pairs, test conditions and acceptance limit against the approved procedure. Record the measured values and the report ID.

#### Common Issues
- Contamination during assembly
- Insulation damage
- Moisture ingress
- Inadequate creepage/clearance

### 3. Hi-Pot (Dielectric Withstand) Testing

#### Purpose
Verifies insulation can withstand overvoltage conditions without breakdown.

#### Review of the test report

Where the approved test plan requires dielectric testing, confirm the assembly revision, circuit grouping, specified limits and recorded result. Use the applicable qualified procedure for that assembly.

## Mechanical Testing

### 1. Pull Test Verification

#### Purpose
Confirms crimp terminations meet pull-out force requirements.

#### Evidence to review

Match the measured pull force to the specification for the exact terminal, conductor and crimp combination. Record the sample count, failure mode and method used. Use the sampling plan agreed for the lot.

### 2. Mating Force Testing

#### Purpose
Ensures connectors can be mated and unmated within specified force ranges.

#### Test Method
- Measure force required to mate connectors
- Measure force required to unmated
- Verify within manufacturer specification

#### Why It Matters
- Too high: Difficult assembly, potential damage
- Too low: Poor retention, intermittent connections
- Inconsistent: Quality variation issue

### 3. Vibration and Flex Testing

#### Purpose
Simulates real-world conditions to verify reliability.

#### Evidence to review

Compare the fixture, motion profile, duration and post-test checks with the validation plan. Record any intermittent connections and identify the affected circuits.
## Visual Inspection

### Critical Inspection Points

#### 1. Connector Orientation
- Verify correct connector types
- Check keying and polarization
- Ensure proper mating orientation

#### 2. Wire Routing
- Check against drawing/specification
- Verify strain relief installation
- Look for sharp bends or kinks

#### 3. Termination Quality
- Verify crimp position in housing
- Check for proper seating
- Inspect for damage

#### 4. Labeling and Marking
- Verify correct labels/tags
- Check legibility
- Confirm proper placement

## Specialized Testing

### 1. Shield Effectiveness

#### When Required
- High-speed data cables
- Sensitive analog signals
- EMI-critical applications

#### Test Methods
- Transfer impedance testing
- Shield resistance measurement
- EMI/EMC testing

### 2. Environmental Stress Testing

#### Types
- Thermal cycling
- Humidity exposure
- Salt spray (marine applications)
- Dust ingress (IP rating verification)

#### Implementation
- Design validation: Extensive testing
- Production: Periodic verification
- Process changes: Re-validation required

## Test Documentation

### Essential Records
- Test procedures and specifications
- Calibration records for test equipment
- Individual test results for each harness
- Statistical process control data
- Failure analysis reports

### Traceability
Maintain records for:
- Wire lot numbers
- Connector batch numbers
- Operator who performed testing
- Date and time of testing
- Test equipment used

## Common Test Failures and Solutions

### 1. Intermittent Connections
**Cause**: Poor crimp, damaged terminal, contaminated contact
**Solution**: Improve crimp process, inspect for damage, ensure clean assembly environment

### 2. Short Circuits
**Cause**: Insulation damage, inadequate spacing, contamination
**Solution**: Improve handling, verify spacing, clean assembly area

### 3. High Resistance
**Cause**: Poor crimp, wrong terminal/wire combination, oxidation
**Solution**: Verify crimp tooling, check terminal compatibility, ensure proper storage

### 4. Continuity Test Failures
**Cause**: Open circuit, wrong wiring, missed connection
**Solution**: Verify wiring against drawing, improve assembly documentation, implement in-process checks

## Implementing a Quality Testing Program

### Phase 1: Define Requirements
- Determine applicable tests
- Establish pass/fail criteria
- Document test procedures
- Train personnel

### Phase 2: Acquire Equipment
- Purchase or fabricate test fixtures
- Calibrate all test equipment
- Verify equipment meets requirements
- Document equipment capabilities

### Phase 3: Validate Process
- Perform First Article Inspection
- Verify test procedures work
- Train all operators
- Document validation results

### Phase 4: Ongoing Monitoring
- Perform regular testing
- Monitor test results statistically
- Perform periodic audits
- Continuously improve process

## Before releasing the sample

Close each discrepancy against the same drawing revision used for inspection. Attach any approved deviation, the revised pin map and the reinspection record to the sample ID. Keep unresolved items open for review.
