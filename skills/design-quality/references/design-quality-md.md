# DESIGN_QUALITY.MD contract

The document begins with YAML frontmatter containing `title`, `version`, and
one or more `scenarios`. Each scenario requires `title`, `context`, `goal`,
`desiredOutcomes`, `avoid`, `assumption`, `evidence`, `maturity`,
`principles`, `components`, and `targets`.

```yaml
maturity: hypothesis | experimental | supported
principles: { enclosure: 62 }
components:
  use: [Button]
  avoid: [Detached component recreations]
targets: [figma, web]
```

Run `design-quality lint DESIGN_QUALITY.MD` before planning. Use
`design-quality plan DESIGN_QUALITY.MD --scenario <id> --json` for an agent
handoff and `design-quality tokens DESIGN_QUALITY.MD --scenario <id>` for
DTCG-like output.
