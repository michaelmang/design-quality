import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cli = resolve(root, 'bin/design-quality.mjs');
const model = resolve(root, 'DESIGN_QUALITY.MD');
const run = (...args) => execFileSync(process.execPath, [cli, ...args], { encoding: 'utf8' });

assert.match(run('lint', model), /valid \(1 scenarios\)/);
assert.match(run('model', model), /public-service-transaction/);
const plan = JSON.parse(run('plan', model, '--scenario', 'public-service-transaction', '--component', 'Dialog', '--json'));
assert.equal(plan.generation.component, 'Dialog');
assert.equal(plan.generation.targets[0], 'figma');
const tokens = JSON.parse(run('tokens', model, '--scenario', 'public-service-transaction'));
assert.equal(tokens.perception.enclosure.$value, 0.62);
