/**
 * Brings in a new copy of the exchange's OpenAPI file, made from the
 * exchange's code: the one source of every endpoint page's address,
 * parameters and answer fields.
 *
 *   node scripts/take-spec.ts <the exported exchange-api-spec.yaml>
 *
 * It writes the file docs.json's `openapi.file` names, without the calls
 * `openapi.leftOut` keeps off the site and without the schemas and tags
 * only those calls used, so the public copy holds only what the docs show.
 * Commit the result: the push to master publishes the pages it changes.
 *
 * Plain Node (24 strips the types).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import { docsConfig, SOURCE_DIR } from '../src/content/source.ts';

type Node = Record<string, any>;

const from = process.argv[2];
if (!from) {
  console.error('Give the exported OpenAPI file: node scripts/take-spec.ts <file>');
  process.exit(1);
}

const cfg = docsConfig().openapi;
const spec = YAML.parse(readFileSync(path.resolve(from), 'utf8')) as Node;
if (!spec?.openapi || !spec.paths) {
  console.error(`${from} isn't an OpenAPI file (no openapi or paths)`);
  process.exit(1);
}

const tagsUsed = () => new Set(Object.values(spec.paths as Node).flatMap((item: Node) => Object.values(item).flatMap((op: Node) => (op?.tags as string[]) ?? [])));
const before = tagsUsed();

for (const ref of cfg.leftOut ?? []) {
  const [method, p] = ref.split(' ') as [string, string];
  if (!spec.paths[p]?.[method.toLowerCase()]) {
    console.warn(`docs.json leaves out ${ref}, which this file doesn't have`);
    continue;
  }
  delete spec.paths[p][method.toLowerCase()];
  if (!Object.keys(spec.paths[p]).length) delete spec.paths[p];
}

// the schemas the remaining calls reach, through every $ref
const schemas = (spec.components?.schemas ?? {}) as Node;
const reached = new Set<string>();
const walk = (n: unknown): void => {
  if (Array.isArray(n)) return n.forEach(walk);
  if (!n || typeof n !== 'object') return;
  const ref = (n as Node).$ref;
  if (typeof ref === 'string' && ref.startsWith('#/components/schemas/')) {
    const name = ref.slice('#/components/schemas/'.length);
    if (!reached.has(name)) {
      reached.add(name);
      walk(schemas[name]);
    }
  }
  Object.values(n as Node).forEach(walk);
};
walk(spec.paths);
for (const name of Object.keys(schemas)) if (!reached.has(name)) delete schemas[name];

// tags only the left-out calls carried
const after = tagsUsed();
if (Array.isArray(spec.tags)) spec.tags = (spec.tags as Node[]).filter((t) => !before.has(t.name) || after.has(t.name));

const doc = new YAML.Document(spec);
doc.commentBefore = ' The BlocPalX exchange API, as its code describes it. Replace it with\n node site/scripts/take-spec.ts <file> (see README.md), never by hand.';
writeFileSync(path.join(SOURCE_DIR, cfg.file), doc.toString({ lineWidth: 0 }));

const calls = Object.values(spec.paths as Node).reduce((n: number, item: Node) => n + Object.keys(item).length, 0);
console.log(`${cfg.file}: ${calls} calls, ${reached.size} schemas.`);
