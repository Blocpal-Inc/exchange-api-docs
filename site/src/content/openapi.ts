import { docsConfig, readSource } from './source.ts';
import YAML from 'yaml';

/**
 * The exchange's OpenAPI file (docs.json's `openapi.file`), read once: one
 * call's fields (query parameters, each answer's fields) in the order and
 * words the endpoint pages use, and an example of each answer made from its
 * schema when the file has none.
 */

// An OpenAPI schema or object, read from YAML: any shape.
type Node = Record<string, any>;

export interface Field {
  name: string;
  /** As shown: `string`, `enum<string>`, `object`, `object[]`, `integer<int64>`, `string | null`. */
  type: string;
  required: boolean;
  description?: string;
  example?: unknown;
  enum?: unknown[];
  default?: unknown;
  /** "Required range: 1 <= x <= 100". */
  limits: string[];
  /** Where it goes, when not the query string: `header`. */
  location?: string;
  /** An object's (or a list of objects') own fields. */
  children?: Field[];
}

export interface ResponseDoc {
  status: string;
  description: string;
  /** The answer's schema as shown: `object`, `object[]`, `string`. */
  type: string;
  fields: Field[];
  /** One made from the schema, for an object or a list; none for a bare string. */
  example?: unknown;
}

export interface Operation {
  method: string;
  path: string;
  summary: string;
  query: Field[];
  responses: ResponseDoc[];
}

let root: Node | null = null;
function spec(): Node {
  root ??= YAML.parse(readSource(docsConfig().openapi.file)) as Node;
  return root;
}

/** A `$ref` swapped for what it names, keeping keys written beside it (a description). */
function deref(node: unknown, seen: string[] = []): Node {
  if (!node || typeof node !== 'object') return (node ?? {}) as Node;
  const n = node as Node;
  if (typeof n.$ref !== 'string') return n;
  const ref = n.$ref as string;
  if (seen.includes(ref)) return {};
  const target = ref
    .replace(/^#\//, '')
    .split('/')
    .reduce<unknown>((at, key) => (at as Node | undefined)?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], spec());
  if (target === undefined) throw new Error(`OpenAPI: ${ref} names nothing`);
  const { $ref: _ref, ...beside } = n;
  return { ...deref(target, [...seen, ref]), ...beside };
}

/** A schema with its $ref read and its allOf folded into one object schema. */
function schemaOf(node: unknown): Node {
  const s = deref(node);
  if (!Array.isArray(s.allOf)) return s;
  const { allOf, ...rest } = s;
  const parts = (allOf as unknown[]).map((p) => schemaOf(p));
  return {
    type: 'object',
    ...rest,
    properties: Object.assign({}, ...parts.map((p) => p.properties ?? {}), rest.properties ?? {}),
    required: [...new Set([...parts.flatMap((p) => (p.required as string[]) ?? []), ...((rest.required as string[]) ?? [])])],
  };
}

function baseType(s: Node): string | undefined {
  if (Array.isArray(s.type)) return (s.type as string[]).find((t) => t !== 'null');
  if (s.type) return s.type as string;
  if (s.properties) return 'object';
  return undefined;
}
const nullable = (s: Node) => (Array.isArray(s.type) && (s.type as string[]).includes('null')) || s.nullable === true;

function typeLabel(s: Node): string {
  const base = baseType(s);
  let label: string;
  if (Array.isArray(s.enum)) label = `enum<${base ?? 'string'}>`;
  else if (base === 'array') {
    const items = schemaOf(s.items);
    label = baseType(items) === 'object' ? 'object[]' : `${typeLabel(items)}[]`;
  } else if ((base === 'string' || base === 'integer' || base === 'number') && s.format) label = `${base}<${s.format as string}>`;
  else label = base ?? 'any';
  return nullable(s) ? `${label} | null` : label;
}

function limitsOf(s: Node): string[] {
  const out: string[] = [];
  const range = (lo: unknown, hi: unknown, what: string, x: boolean) => {
    if (lo !== undefined && hi !== undefined) out.push(`Required ${what}: ${x ? `${lo} <= x <= ${hi}` : `${lo} - ${hi}`}`);
    else if (lo !== undefined) out.push(`Minimum ${what}: ${lo}`);
    else if (hi !== undefined) out.push(`Maximum ${what}: ${hi}`);
  };
  range(s.minLength, s.maxLength, 'string length', false);
  range(s.minimum, s.maximum, 'range', true);
  range(s.minItems, s.maxItems, 'array length', false);
  return out;
}

/** Required fields first, each group in the file's order. */
const requiredFirst = (fields: Field[]) => [...fields.filter((f) => f.required), ...fields.filter((f) => !f.required)];

function fieldsOf(schema: Node): Field[] {
  const s = schemaOf(schema);
  const own = baseType(s) === 'array' ? schemaOf(s.items) : s;
  const required = new Set((own.required as string[]) ?? []);
  return requiredFirst(Object.entries((own.properties ?? {}) as Node).map(([name, prop]) => fieldOf(name, prop, required.has(name))));
}

function fieldOf(name: string, node: unknown, required: boolean, description?: string): Field {
  const s = schemaOf(node);
  const field: Field = { name, type: typeLabel(s), required, limits: limitsOf(s) };
  const text = description ?? (s.description as string | undefined);
  if (text?.trim()) field.description = text.trim();
  if (s.example !== undefined) field.example = s.example;
  if (Array.isArray(s.enum)) field.enum = s.enum as unknown[];
  if (s.default !== undefined) field.default = s.default;
  const own = baseType(s) === 'array' ? schemaOf(s.items) : s;
  if (own.properties) field.children = fieldsOf(own);
  return field;
}

/** An example of a schema: its own example, else one made from its fields and types. */
function exampleOf(node: unknown, depth = 0): unknown {
  const s = schemaOf(node);
  if (s.example !== undefined) return s.example;
  if (s.default !== undefined) return s.default;
  if (Array.isArray(s.enum)) return s.enum[0];
  const alt = (s.oneOf ?? s.anyOf) as unknown[] | undefined;
  if (alt?.length) return exampleOf(alt[0], depth);
  if (depth > 8) return null;
  switch (baseType(s)) {
    case 'object': {
      if (!s.properties && s.additionalProperties) return { '<key>': exampleOf(s.additionalProperties === true ? {} : s.additionalProperties, depth + 1) };
      const required = new Set((s.required as string[]) ?? []);
      const props = Object.entries((s.properties ?? {}) as Node);
      const ordered = [...props.filter(([k]) => required.has(k)), ...props.filter(([k]) => !required.has(k))];
      return Object.fromEntries(ordered.map(([k, v]) => [k, exampleOf(v, depth + 1)]));
    }
    case 'array':
      return [exampleOf(s.items, depth + 1)];
    case 'integer':
    case 'number':
      return 0;
    case 'boolean':
      return true;
    case 'string':
      return '<string>';
    default:
      return null;
  }
}

/** Whether an answer's schema is worth an example: an object or a list, not a bare string. */
function structured(node: unknown): boolean {
  const s = schemaOf(node);
  const base = baseType(s);
  return base === 'object' || (base === 'array' && structured(s.items));
}

/** Every call in the file, `METHOD /path`. */
export function allCalls(): string[] {
  return Object.entries((spec().paths ?? {}) as Node).flatMap(([p, item]) =>
    Object.keys(item as Node)
      .filter((m) => ['get', 'post', 'put', 'delete', 'patch'].includes(m))
      .map((m) => `${m.toUpperCase()} ${p}`),
  );
}

/**
 * The same call at its older address, which the exchange still answers:
 * `GET /api/v1/depth` for `GET /api/v3/depth`.
 */
export function olderAddresses(ref: string): string[] {
  const [method, p] = ref.split(' ') as [string, string];
  const v1 = /^\/api\/v3\//.test(p) ? `${method} ${p.replace('/api/v3/', '/api/v1/')}` : null;
  return v1 && allCalls().includes(v1) ? [v1] : [];
}

/** Where the examples send their requests: docs.json's server, which must be one the file lists. */
export function server(): string {
  const want = docsConfig().openapi.server.replace(/\/$/, '');
  const listed = ((spec().servers ?? []) as Node[]).map((s) => String(s.url).replace(/\/$/, ''));
  if (!listed.includes(want)) throw new Error(`docs.json's openapi.server ${want} isn't one of the file's servers (${listed.join(', ')})`);
  return want;
}

/** `GET /api/v3/depth` in the OpenAPI file. */
export function operation(ref: string): Operation {
  const root = spec();
  const [method, path] = ref.split(' ') as [string, string];
  const item = deref(root.paths?.[path]);
  const op = item[method.toLowerCase()] as Node | undefined;
  if (!op) throw new Error(`A page names ${ref}, which ${docsConfig().openapi.file} doesn't have`);

  const params = [...((item.parameters as unknown[]) ?? []), ...((op.parameters as unknown[]) ?? [])].map((p) => deref(p));
  const query = params
    .filter((p) => p.in === 'query')
    .map((p) => fieldOf(p.name as string, p.schema ?? {}, p.required === true, p.description as string | undefined));

  const responses = Object.entries((op.responses ?? {}) as Node)
    .sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }))
    .map(([status, raw]): ResponseDoc => {
      const res = deref(raw);
      const content = (res.content ?? {}) as Node;
      const media = (content['application/json'] ?? Object.values(content)[0]) as Node | undefined;
      const schema = media?.schema;
      return {
        status,
        description: String(res.description ?? '').trim(),
        type: schema ? typeLabel(schemaOf(schema)) : 'any',
        fields: schema ? fieldsOf(schema) : [],
        ...(media?.example !== undefined ? { example: media.example } : schema && structured(schema) ? { example: exampleOf(schema) } : {}),
      };
    });

  return { method: method.toUpperCase(), path, summary: String(op.summary ?? ref), query: requiredFirst(query), responses };
}
