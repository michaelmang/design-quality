# Contributing

## Before opening a change

- Keep scenario fields task-anchored and testable.
- Add or update a CLI test when changing the format or command output.
- Preserve backwards compatibility when practical; document a migration when
  a breaking change is necessary.
- Do not represent a visual preference as validated evidence.

## Development

```bash
npm install
npm test
npm run lint
```

Validate the packaged skill with the skill validator supplied by your agent
environment before releasing a skill change.

## Pull requests

Describe the scenario or agent workflow your change improves, its expected
effect, and any compatibility implications.
