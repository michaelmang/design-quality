---
title: Operations console design quality
version: "0.1"
scenarios:
  operations-console:
    title: High-density operational console
    context: An operator scans changing information under time pressure.
    goal: Maximize scan speed, state distinction, and error prevention.
    desiredOutcomes: [Fast visual scanning, Unambiguous state changes, High information locality]
    avoid: [Soft toy-like geometry, Ambient motion, Low-contrast boundaries]
    assumption: High density and hierarchy with low motion reduce decision latency without reducing target clarity.
    evidence: Operational hypothesis — validate with time-to-detection and error-rate studies.
    maturity: experimental
    principles:
      spatial-density: 74
      hierarchy-strength: 76
      edge-severity: 78
      angularity: 72
      motion-energy: 16
    components:
      use: [Navigation item, Card, Alert]
      avoid: [Decorative overlays, Low-priority motion]
    targets: [figma, web]
---

# Operations console

Use this model as a starting point for an operational interface, then validate
the listed assumption with representative users and real monitoring tasks.
