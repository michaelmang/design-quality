---
name: design-quality
description: Plan, validate, and govern AI-generated design work from a portable DESIGN_QUALITY.MD domain-scenario model. Use when Codex needs to create, update, audit, or hand off AI-generated Figma or multi-platform design work; translate product/task context into a structured design proposal; reconcile components and variables with design policy; or generate DTCG-like principle and semantic tokens.
---

# Design Quality

Use `DESIGN_QUALITY.MD` as the policy source for an AI design workflow. It
records task context, desired outcomes, negative constraints, normalized
principles, evidence, and maturity. Design tools remain the editable artifact.

## Workflow

1. Locate `DESIGN_QUALITY.MD`. If absent, run `design-quality init
   DESIGN_QUALITY.MD`, then ask the user to refine the starter scenario.
2. Run `design-quality lint DESIGN_QUALITY.MD`. Fix schema failures before
   generating a proposal.
3. Select a scenario explicitly. Do not infer one from visual taste.
4. Run `design-quality plan DESIGN_QUALITY.MD --scenario <id> --component
   <name> --json`. Treat this plan as the generation contract.
5. For Figma, use approved component instances, variables, modes, and
   auto-layout. Bind values instead of recreating detached look-alikes.
6. Preserve the `avoid` list and accessibility requirements. Propose a
   documented exception instead of silently overriding a constraint.
7. Run `design-quality tokens DESIGN_QUALITY.MD --scenario <id>` when a token
   pipeline or platform adapter needs DTCG-like data.
8. Report the scenario, maturity, evidence status, components used, bindings,
   and exceptions requiring human review.

## Rules

- Treat `hypothesis` and `experimental` scenarios as claims awaiting evidence.
- Generate a structured proposal, not a decorative mockup.
- Keep content, component structure, state variants, and layout semantics
  separate from perceptual principles.
- Preserve focus, contrast, target-size, and reduced-motion requirements.
- Do not infer evidence solely from a visual artifact.

## Resource

Read [references/design-quality-md.md](references/design-quality-md.md) when
authoring or repairing a model.
