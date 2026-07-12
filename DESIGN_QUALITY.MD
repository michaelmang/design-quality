---
title: Public-service design quality
version: "0.1"
scenarios:
  public-service-transaction:
    title: Public-service transaction
    context: A resident completes a consequential civic task.
    goal: Build trust and comprehension while keeping completion clear.
    desiredOutcomes:
      - Plain-language confidence
      - Low-friction completion
      - Visible accessibility affordances
    avoid:
      - Bureaucratic coldness
      - Decorative distraction
      - Ambiguous control states
    assumption: Moderate enclosure and strong hierarchy improve confidence without making the flow feel bureaucratic.
    evidence: Research hypothesis — validate with task-completion and comprehension studies.
    maturity: hypothesis
    principles:
      enclosure: 62
      spatial-density: 44
      hierarchy-strength: 70
      edge-severity: 48
      chromatic-warmth: 48
      motion-energy: 18
    components:
      use: [Button, Text field, Alert, Dialog]
      avoid: [Detached component recreations, Color-only state communication]
    targets: [figma, web]
---

# Design quality model

This model is a policy contract for AI-assisted design work. The frontmatter
is machine-readable; this body records the human judgment around it.

## Generation policy

- Use existing component instances, variables, modes, and auto-layout in Figma.
- Treat scenario assumptions as hypotheses until evidence changes their maturity.
- Propose an exception instead of silently overriding a listed constraint.
- Preserve visible focus, contrast, target size, and reduced-motion support.
