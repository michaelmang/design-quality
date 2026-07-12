# Design Quality

Design Quality is an open format, CLI, and agent skill for making the domain
intent behind AI-generated design work explicit. It sits above Figma variables,
design tokens, and platform exporters: it records **why** a design should make
certain trade-offs before an agent creates the corresponding artifacts.

```text
Domain scenario
  → desired outcomes and constraints
  → perceptual principles
  → semantic/design tokens
  → Figma, web, native, or agent output
```

## Why

Figma files and token repositories describe selected values. They rarely state
the task context, undesirable outcomes, confidence level, or design hypothesis
that led to those values. `DESIGN_QUALITY.MD` makes that policy versioned,
reviewable, testable, and available to agents.

This project does not replace Figma, Style Dictionary, or a component library.
It provides the policy contract that can drive them.

## Install

```bash
npm install -g design-quality
npx skills add <owner>/design-quality/skills/design-quality
```

Until published, clone this directory and run the local commands below.

## Quick start

```bash
design-quality init DESIGN_QUALITY.MD
design-quality lint DESIGN_QUALITY.MD
design-quality model DESIGN_QUALITY.MD
design-quality plan DESIGN_QUALITY.MD \
  --scenario public-service-transaction \
  --component Dialog \
  --json
design-quality tokens DESIGN_QUALITY.MD --scenario public-service-transaction
```

The starter model is intentionally a hypothesis. Replace its context, outcomes,
constraints, evidence, and component policy with your own before treating it as
an agent contract.

## AI Figma workflow

Ask an agent:

```text
Use $design-quality to validate DESIGN_QUALITY.MD and plan a Figma proposal
for the public-service-transaction scenario using Dialog and Text field.
```

The skill validates the model, resolves the selected scenario, and creates a
structured plan. A Figma-capable agent should then:

1. Use approved component instances rather than detached look-alikes.
2. Bind values to Variables and modes.
3. Use auto-layout and named variants.
4. Preserve the `avoid` list and accessibility requirements.
5. Ask for review before creating exceptions or promoting a hypothesis.

## Commands

| Command | Purpose |
|---|---|
| `design-quality init [path]` | Create a starter model. |
| `design-quality lint [path]` | Validate frontmatter. |
| `design-quality model [path]` | List scenarios and maturity. |
| `design-quality plan [path] --scenario id` | Emit an agent-ready generation plan. |
| `design-quality tokens [path] --scenario id` | Emit DTCG-like principle and semantic tokens. |

## Model design

Use scenario names that express a task context, such as “high-density
operational console,” not aesthetic labels like “cozy.” A model should include:

- task context and goal;
- desired outcomes and unwanted outcomes;
- a falsifiable assumption;
- current evidence and maturity;
- normalized principles; and
- an approved component policy.

Read [SPECIFICATION.md](SPECIFICATION.md) for the full format. See
[examples/operations-console/DESIGN_QUALITY.MD](examples/operations-console/DESIGN_QUALITY.MD)
for a second scenario.

## Repository layout

```text
DESIGN_QUALITY.MD       Starter model
SPECIFICATION.md        Open-format contract
bin/                    CLI
skills/design-quality/  Portable agent skill
examples/               Additional models
test/                   CLI smoke tests
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep the format domain-first: do not
promote a visual preference, implementation tactic, or tool limitation into a
quality principle without an explicit task rationale.

## Publishing

This directory is self-contained. To release it as a GitHub repository, move
or copy `design-quality/` into its own repository, preserve the included
`package-lock.json`, then publish the CLI when the package name is available:

```bash
npm publish
```

The GitHub Actions workflow runs the CLI test suite and starter-model lint on
pushes and pull requests. Publish `skills/design-quality/` beside the package
so users can install the agent skill from the same repository.

## License

MIT. See [LICENSE](LICENSE).
