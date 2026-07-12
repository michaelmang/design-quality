# DESIGN_QUALITY.MD specification

`DESIGN_QUALITY.MD` is a Markdown document with required YAML frontmatter and
an optional Markdown body. It describes the domain policy that should govern
AI-generated design work.

## Root model

```yaml
title: <string>
version: <string>
scenarios:
  <scenario-id>: <Scenario>
```

At least one scenario is required. Scenario IDs use lowercase letters,
numbers, and hyphens.

## Scenario

```yaml
title: <string>
context: <string>
goal: <string>
desiredOutcomes: [<string>, ...]
avoid: [<string>, ...]
assumption: <string>
evidence: <string>
maturity: hypothesis | experimental | supported
principles:
  <principle-id>: <number 0..100>
components:
  use: [<component-name>, ...]
  avoid: [<string>, ...]
targets: [figma, web, ios, android, flutter]
```

The frontmatter must state what is being optimized and what must not happen.
`assumption` records a testable rationale rather than a claim of fact.
`evidence` records the current basis for confidence. The Markdown body is for
scope, risks, research references, design-review notes, and open questions.

## Maturity

| Level | Meaning |
|---|---|
| `hypothesis` | Plausible but not yet validated in the stated context. |
| `experimental` | Being actively evaluated with a defined feedback loop. |
| `supported` | Supported by relevant evidence and still open to revision. |

## Agent contract

An agent must select a scenario explicitly, validate the model, use the
approved component list, preserve the avoid list, and report exceptions. It
must not infer evidence from visual appearance alone.
