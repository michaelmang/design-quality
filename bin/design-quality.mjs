#!/usr/bin/env node
import { access, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parse } from 'yaml';
import { z } from 'zod';

const maturity = z.enum(['hypothesis', 'experimental', 'supported']);
const scenarioSchema = z.object({
  title: z.string().min(1), context: z.string().min(1), goal: z.string().min(1),
  desiredOutcomes: z.array(z.string().min(1)).min(1), avoid: z.array(z.string().min(1)).min(1),
  assumption: z.string().min(1), evidence: z.string().min(1), maturity,
  principles: z.record(z.string(), z.number().min(0).max(100)).refine(value => Object.keys(value).length > 0, 'principles must not be empty'),
  components: z.object({ use: z.array(z.string().min(1)).min(1), avoid: z.array(z.string().min(1)) }),
  targets: z.array(z.enum(['figma', 'web', 'ios', 'android', 'flutter'])).min(1),
});
const modelSchema = z.object({ title: z.string().min(1), version: z.string().min(1), scenarios: z.record(z.string().regex(/^[a-z0-9-]+$/), scenarioSchema).refine(value => Object.keys(value).length > 0, 'scenarios must not be empty') });
const starter = `---\ntitle: Design quality model\nversion: "0.1"\nscenarios:\n  public-service-transaction:\n    title: Public-service transaction\n    context: A resident completes a consequential civic task.\n    goal: Build trust and comprehension while keeping completion clear.\n    desiredOutcomes: [Plain-language confidence]\n    avoid: [Ambiguous control states]\n    assumption: Moderate enclosure and strong hierarchy improve confidence.\n    evidence: Research hypothesis — validate with task-completion studies.\n    maturity: hypothesis\n    principles:\n      enclosure: 62\n      hierarchy-strength: 70\n      motion-energy: 18\n    components:\n      use: [Button, Text field, Alert]\n      avoid: [Detached component recreations]\n    targets: [figma, web]\n---\n\n# Design quality model\n\nRecord context, outcomes, constraints, and evidence here.\n`;

const help = `design-quality <command> [path] [options]\n\nCommands:\n  init [path]                 Create a starter DESIGN_QUALITY.MD\n  lint [path]                 Validate frontmatter\n  model [path]                List scenarios\n  plan [path] --scenario id [--component name] [--json]\n                               Emit an agent-ready design plan\n  tokens [path] --scenario id Emit DTCG-like principle and semantic tokens\n`;
const getOption = (args, name) => { const index = args.indexOf(name); return index === -1 ? undefined : args[index + 1]; };
const frontmatter = source => { const match = source.match(/^---\s*\n([\s\S]*?)\n---(?:\s*\n|$)/); if (!match) throw new Error('DESIGN_QUALITY.MD must begin with YAML frontmatter delimited by ---'); return parse(match[1]); };
async function load(path) { const parsed = modelSchema.safeParse(frontmatter(await readFile(resolve(path), 'utf8'))); if (!parsed.success) throw new Error(parsed.error.issues.map(issue => `${issue.path.join('.') || 'model'}: ${issue.message}`).join('\n')); return parsed.data; }
function semantic(principles) { const tier = (value, low, middle, high) => value < 34 ? low : value < 67 ? middle : high; return { 'space.containment': tier(principles.enclosure ?? 50, 'open', 'defined', 'contained'), 'space.rhythm': tier(principles['spatial-density'] ?? 50, 'generous', 'balanced', 'compact'), 'geometry.edge': tier(principles['edge-severity'] ?? 50, 'soft', 'balanced', 'severe'), 'type.hierarchy': tier(principles['hierarchy-strength'] ?? 50, 'quiet', 'clear', 'pronounced'), 'tone.temperature': tier(principles['chromatic-warmth'] ?? 50, 'cool', 'neutral', 'warm'), 'motion.energy': tier(principles['motion-energy'] ?? 50, 'still', 'restrained', 'energetic') }; }
function buildPlan(model, id, component) { const item = model.scenarios[id]; if (!item) throw new Error(`Unknown scenario: ${id}`); return { format: 'design-quality-plan/v0.1', scenario: { id, title: item.title, context: item.context, goal: item.goal, maturity: item.maturity, assumption: item.assumption, evidence: item.evidence }, generation: { component: component ?? item.components.use[0], targets: item.targets, useComponentInstances: item.components.use, useAutoLayout: item.targets.includes('figma'), bindVariables: item.targets.includes('figma'), avoid: item.components.avoid, accessibility: ['Preserve visible focus', 'Do not use color as the only state signal', 'Respect reduced motion'] }, principles: item.principles, semanticTokens: semantic(item.principles), review: { desiredOutcomes: item.desiredOutcomes, rejectIf: item.avoid, requestHumanReviewFor: ['New component creation', 'Constraint exceptions', 'Evidence promotion'] } }; }
const [command, candidatePath, ...args] = process.argv.slice(2);
const path = !candidatePath || candidatePath.startsWith('--') ? 'DESIGN_QUALITY.MD' : candidatePath;
try {
  if (!command || command === 'help' || command === '--help') { console.log(help); process.exit(0); }
  if (command === 'init') { const output = resolve(path); try { await access(output); throw new Error(`${output} already exists`); } catch (error) { if (String(error.message).includes('already exists')) throw error; } await writeFile(output, starter); console.log(`Created ${output}`); process.exit(0); }
  const model = await load(path);
  if (command === 'lint') { console.log(`${path}: valid (${Object.keys(model.scenarios).length} scenarios)`); process.exit(0); }
  if (command === 'model') { console.log(`${model.title} v${model.version}`); for (const [id, item] of Object.entries(model.scenarios)) console.log(`${id}\t${item.maturity}\t${item.title}`); process.exit(0); }
  const scenarioId = getOption(args, '--scenario'); if (!scenarioId) throw new Error('--scenario is required');
  if (command === 'plan') { const result = buildPlan(model, scenarioId, getOption(args, '--component')); console.log(args.includes('--json') ? JSON.stringify(result, null, 2) : `${result.scenario.title}\n\nGoal: ${result.scenario.goal}\nComponent: ${result.generation.component}\nTargets: ${result.generation.targets.join(', ')}\n\nUse: ${result.generation.useComponentInstances.join(', ')}\nAvoid: ${result.generation.avoid.join(', ')}\n\nReview: ${result.review.requestHumanReviewFor.join(', ')}`); process.exit(0); }
  if (command === 'tokens') { const item = model.scenarios[scenarioId]; if (!item) throw new Error(`Unknown scenario: ${scenarioId}`); console.log(JSON.stringify({ perception: Object.fromEntries(Object.entries(item.principles).map(([key, value]) => [key, { $value: value / 100, $type: 'number' }])), semantic: Object.fromEntries(Object.entries(semantic(item.principles)).map(([key, value]) => [key, { $value: value, $type: 'string' }])) }, null, 2)); process.exit(0); }
  throw new Error(`Unknown command: ${command}`);
} catch (error) { console.error(`design-quality: ${error.message}`); process.exit(1); }
