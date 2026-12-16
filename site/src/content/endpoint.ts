import { docPage, headingsOf } from './source.ts';
import { olderAddresses, operation, server, type Field, type Operation } from './openapi.ts';
import type { SitePage } from './site.ts';

/**
 * An endpoint page: its call from the OpenAPI file (the address, the query
 * parameters, the answer's fields) and its own Markdown, which adds what
 * the file doesn't say. In that Markdown:
 *   - the text before the first `##` (the weight, how the call behaves)
 *     shows under the address;
 *   - `## Parameters` may hold a `Name | Description` table, words for the
 *     file's parameters, and notes after it;
 *   - each `## Response …` gives example answers (its code blocks, named
 *     by the heading: `## Response FULL`) and notes;
 *   - any other `##` section shows at the end, as it is.
 * The file decides which parameters there are: a table row for one it
 * doesn't have is left out.
 */

export interface ResponseExample {
  name: string;
  code: string;
  lang: string;
}

export interface EndpointNotes {
  intro: string;
  descriptions: Map<string, string>;
  paramNotes: string;
  examples: ResponseExample[];
  responseNotes: string;
  more: string;
}

export interface Endpoint {
  op: Operation;
  /** NONE, MARKET_DATA, USER_STREAM, TRADE or USER_DATA. */
  security: string;
  /** TRADE and USER_DATA: signed with the secret key. */
  signed: boolean;
  /** What a request needs beside its parameters: the API key, and for a signed call the time and signature. */
  auth: Field[];
  /** The file's query parameters, without the ones `auth` shows. */
  query: Field[];
  /** The same call at its older address. */
  older: string[];
  notes: EndpointNotes;
  server: string;
}

const SECURITY = ['NONE', 'MARKET_DATA', 'USER_STREAM', 'TRADE', 'USER_DATA'];
const KEYED = new Set(['MARKET_DATA', 'USER_STREAM', 'TRADE', 'USER_DATA']);
const SIGNED = new Set(['TRADE', 'USER_DATA']);

/** The page's text cut at each `## ` heading outside code: the part before the first, then each heading with its text. */
function sections(body: string): { heading: string | null; text: string }[] {
  const out: { heading: string | null; text: string }[] = [{ heading: null, text: '' }];
  let fenced = false;
  for (const line of body.split('\n')) {
    if (line.trim().startsWith('```')) fenced = !fenced;
    const h = !fenced && /^##\s+(.+?)\s*#*$/.exec(line);
    if (h) out.push({ heading: h[1]!, text: '' });
    else out[out.length - 1]!.text += `${line}\n`;
  }
  return out;
}

const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/** The first table whose first column is "Name": each row's name and last cell; the text without it. */
function nameTable(text: string): { descriptions: Map<string, string>; rest: string } {
  const lines = text.split('\n');
  const start = lines.findIndex((l, i) => /^\|?\s*Name\s*\|/i.test(l) && /^[\s|:-]+$/.test(lines[i + 1] ?? '') && lines[i + 1]!.includes('-'));
  const descriptions = new Map<string, string>();
  if (start < 0) return { descriptions, rest: text };
  let end = start + 2;
  for (; end < lines.length && lines[end]!.includes('|'); end++) {
    const c = cells(lines[end]!);
    const name = c[0]!.replace(/`/g, '');
    const words = c.length > 1 ? c[c.length - 1]! : '';
    if (name && words && words.toUpperCase() !== 'NO' && words.toUpperCase() !== 'YES') descriptions.set(name, words);
  }
  return { descriptions, rest: [...lines.slice(0, start), ...lines.slice(end)].join('\n') };
}

/** Code blocks out of a Response section: the examples, and the text around them. */
function codeBlocks(text: string): { blocks: { code: string; lang: string }[]; rest: string } {
  const blocks: { code: string; lang: string }[] = [];
  const rest = text.replace(/^```(\w*)[^\n]*\n([\s\S]*?)^```\s*$/gm, (_m, lang: string, code: string) => {
    blocks.push({ code: code.replace(/\n$/, ''), lang: lang || 'json' });
    return '';
  });
  return { blocks, rest };
}

const tidy = (md: string) => md.replace(/\n{3,}/g, '\n\n').trim();

export function notesOf(body: string): EndpointNotes {
  const notes: EndpointNotes = { intro: '', descriptions: new Map(), paramNotes: '', examples: [], responseNotes: '', more: '' };
  for (const s of sections(body)) {
    if (s.heading === null) {
      // an old page's first block, the call's address, is shown from the file instead
      notes.intro = tidy(s.text.replace(/^\s*```[^\n]*\n\s*(GET|POST|PUT|DELETE)\s+\/[^\n]*\n```\s*/, ''));
    } else if (/^Parameters$/i.test(s.heading)) {
      const { descriptions, rest } = nameTable(s.text);
      notes.descriptions = descriptions;
      notes.paramNotes = tidy(rest.replace(/^\s*NONE\s*$/m, ''));
    } else if (/^Response\b/i.test(s.heading)) {
      const name = s.heading.replace(/^Response\b\s*/i, '').trim() || 'Example';
      const { blocks, rest } = codeBlocks(s.text);
      blocks.forEach((b, i) => notes.examples.push({ name: blocks.length > 1 ? `${name} ${i + 1}` : name, ...b }));
      notes.responseNotes = tidy(`${notes.responseNotes}\n\n${rest}`);
    } else {
      notes.more = tidy(`${notes.more}\n\n## ${s.heading}\n${s.text}`);
    }
  }
  return notes;
}

const AUTH = {
  key: {
    name: 'X-MBX-APIKEY',
    type: 'string',
    required: true,
    location: 'header',
    description: 'Your API key.',
    limits: [],
  },
  timestamp: {
    name: 'timestamp',
    type: 'integer',
    required: true,
    description: 'When you sent the request, in milliseconds since 1 January 1970 (UTC).',
    limits: [],
  },
  recvWindow: {
    name: 'recvWindow',
    type: 'integer',
    required: false,
    default: 5000,
    description: 'How many milliseconds after `timestamp` the request may still be carried out. At most 60000.',
    limits: [],
  },
  signature: {
    name: 'signature',
    type: 'string',
    required: true,
    description: 'HMAC SHA256 of the query string and body, keyed with your secret key. Send it last.',
    limits: [],
  },
} satisfies Record<string, Field>;

const built = new Map<string, Endpoint>();

export function endpointOf(page: SitePage): Endpoint {
  const cached = built.get(page.name);
  if (cached) return cached;
  const doc = docPage(page.name);
  if (!doc.openapi) throw new Error(`${doc.file} names no openapi call`);
  const security = doc.security ?? 'NONE';
  if (!SECURITY.includes(security)) throw new Error(`${doc.file}: security is one of ${SECURITY.join(', ')}, not ${security}`);
  const signed = SIGNED.has(security);
  const op = operation(doc.openapi);
  const notes = notesOf(doc.body);

  const own = new Set(signed ? ['timestamp', 'recvWindow', 'signature'] : []);
  const query = op.query
    .filter((f) => !own.has(f.name))
    .map((f) => (f.description || !notes.descriptions.has(f.name) ? f : { ...f, description: notes.descriptions.get(f.name) }));
  const auth: Field[] = [...(KEYED.has(security) ? [AUTH.key] : []), ...(signed ? [AUTH.timestamp, AUTH.recvWindow, AUTH.signature] : [])];

  const endpoint: Endpoint = { op, security, signed, auth, query, older: olderAddresses(doc.openapi), notes, server: server() };
  built.set(page.name, endpoint);
  return endpoint;
}

/** The parts of the page that link to themselves, for the link check and the copy. */
export const SECTION_IDS = { auth: 'authorization', query: 'parameters', response: 'response' } as const;

/** Every anchor an endpoint page has: its sections and its notes' own headings. */
export function endpointAnchors(page: SitePage): string[] {
  const e = endpointOf(page);
  const ids: string[] = [];
  if (e.auth.length) ids.push(SECTION_IDS.auth);
  if (e.query.length || e.notes.paramNotes) ids.push(SECTION_IDS.query);
  ids.push(SECTION_IDS.response);
  for (const part of [e.notes.intro, e.notes.paramNotes, e.notes.responseNotes, e.notes.more]) ids.push(...headingsOf(part).map((h) => h.id));
  return ids;
}
