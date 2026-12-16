import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { endpointOf, SECTION_IDS, type Endpoint } from '@/content/endpoint';
import type { Field } from '@/content/openapi';
import type { SitePage } from '@/content/site';
import { exampleRequest, LANGUAGES, snippet, type LanguageId } from '@/content/snippets';
import { highlight } from '@/lib/highlight';
import { RequestPanel, ResponsePanel, type CodeText } from './ApiPanels';
import { MdxBody } from './mdx';
import { PageHead, PrevNext } from './PageHead';

const chip = 'inline-flex items-center rounded-md px-1.5 py-px font-mono text-xs leading-5';

/** `code` in the file's and the pages' words, as code. */
function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split('`').map((part, i) =>
        i % 2 ? (
          <code key={i} className="rounded-md bg-wash px-1.5 py-0.5 font-mono text-[0.85em] text-fg">
            {part}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function FieldRow({ field }: { field: Field }) {
  return (
    <div className="pb-6 pt-[26px]">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="font-mono text-sm font-semibold text-primary">{field.name}</span>
        <span className={`${chip} bg-wash text-muted`}>{field.type}</span>
        {field.location && <span className={`${chip} bg-wash text-muted`}>{field.location}</span>}
        {field.required && <span className={`${chip} bg-del-wash text-del-ink`}>required</span>}
        {field.default !== undefined && <span className={`${chip} bg-wash text-muted`}>default: {String(field.default)}</span>}
      </div>
      {field.limits.map((l) => {
        const cut = l.indexOf(': ');
        return (
          <div key={l} className="mt-1 text-sm leading-6 text-text">
            {l.slice(0, cut + 1)} <code className={`${chip} bg-wash text-fg`}>{l.slice(cut + 2)}</code>
          </div>
        );
      })}
      {field.description && (
        <p className="mt-3 text-[15px] leading-6 text-text">
          <Inline text={field.description} />
        </p>
      )}
      {field.enum && (
        <div className="mt-3 text-sm leading-6 text-text">
          One of:{' '}
          {field.enum.map((v, i) => (
            <span key={String(v)}>
              {i > 0 && ', '}
              <code className={`${chip} bg-wash text-fg`}>{String(v)}</code>
            </span>
          ))}
        </div>
      )}
      {field.children && field.children.length > 0 && (
        <details className="group mt-4 rounded-xl border border-line">
          <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-xl px-4 py-2.5 text-sm text-text transition-colors duration-150 hover:text-fg [&::-webkit-details-marker]:hidden">
            <ChevronRight aria-hidden className="size-3.5 text-faint transition-transform duration-200 ease-out group-open:rotate-90" strokeWidth={2} />
            <span className="group-open:hidden">Show its fields</span>
            <span className="hidden group-open:inline">Hide its fields</span>
          </summary>
          <div className="border-t border-line px-4">
            <FieldList fields={field.children} />
          </div>
        </details>
      )}
    </div>
  );
}

function FieldList({ fields }: { fields: Field[] }) {
  return (
    <div className="divide-y divide-line-soft">
      {fields.map((f) => (
        <FieldRow key={f.name} field={f} />
      ))}
    </div>
  );
}

function Section({ id, title, aside, children }: { id: string; title: string; aside?: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-14">
      <div className="flex items-end justify-between gap-4 border-b border-line pb-[9px]">
        <h2 className="text-lg font-semibold leading-7 text-fg">{title}</h2>
        {aside && <span className="font-mono text-xs text-muted">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

/** Notes from the page's own Markdown, as the guides set their text. */
async function Notes({ md, className = '' }: { md: string; className?: string }) {
  if (!md) return null;
  return (
    <div className={`prose ${className}`}>
      <MdxBody body={md} format="md" />
    </div>
  );
}

const TONE: Record<string, string> = {
  GET: 'bg-get-wash text-get-ink',
  POST: 'bg-post-wash text-post-ink',
  PUT: 'bg-put-wash text-put-ink',
  DELETE: 'bg-del-wash text-del-ink',
};

function MethodBar({ method, path }: { method: string; path: string }) {
  return (
    <div className="flex h-12 items-center gap-2 rounded-2xl border border-line px-2">
      <span className={`shrink-0 rounded-md px-1.5 py-0.5 text-sm font-bold ${TONE[method] ?? TONE.POST}`}>{method}</span>
      <span className="scroll-quiet flex min-w-0 items-center gap-1 overflow-x-auto whitespace-nowrap font-mono text-[13px] font-medium text-fg">
        {path
          .split('/')
          .filter(Boolean)
          .map((p, i) => (
            <span key={i} className="flex items-center gap-1">
              <span className="text-faint">/</span>
              {p}
            </span>
          ))}
      </span>
    </div>
  );
}

/** What the security type asks of a request, in one line, with the guide that explains signing. */
function SecurityLine({ e }: { e: Endpoint }) {
  return (
    <p className="mt-4 text-[15px] leading-6 text-text">
      Security type <code className={`${chip} bg-wash text-fg`}>{e.security}</code>:{' '}
      {e.signed ? 'send your API key, and sign the request with your secret key. ' : 'send your API key. '}
      <Link href="/docs/authentication#endpoint-security-type" className="font-medium text-primary underline decoration-primary/30 underline-offset-4 transition-colors duration-150 hover:decoration-primary">
        {e.signed ? 'How to sign a request' : 'About API keys'}
      </Link>
    </p>
  );
}

async function requestCode(e: Endpoint): Promise<Record<LanguageId, CodeText>> {
  const req = exampleRequest(e);
  const entries = await Promise.all(
    LANGUAGES.map(async (l) => {
      const code = snippet(l.id, req);
      return [l.id, { code, html: await highlight(code, l.grammar) }] as const;
    }),
  );
  return Object.fromEntries(entries) as Record<LanguageId, CodeText>;
}

/** The page's own example answers, else the one the file's schema makes. */
async function responseCode(e: Endpoint): Promise<({ name: string } & CodeText)[]> {
  const own = e.notes.examples;
  const made = e.op.responses.find((r) => r.status === '200' && r.example !== undefined);
  const list = own.length ? own : made ? [{ name: 'Example', code: JSON.stringify(made.example, null, 2), lang: 'json' }] : [];
  return Promise.all(list.map(async (x) => ({ name: x.name, code: x.code, html: await highlight(x.code, x.lang) })));
}

/**
 * An endpoint's page: the head, the call's address, the request and answer
 * panels (beside the page from 1280px, under the address below that), then
 * what a request needs, its parameters and its answer's fields, each with
 * the page's own notes.
 */
export async function EndpointPage({ page }: { page: SitePage }) {
  const e = endpointOf(page);
  const [request, examples] = await Promise.all([requestCode(e), responseCode(e)]);
  const answer = e.op.responses.find((r) => r.status === '200');
  const panel = 'max-h-[420px] xl:max-h-[calc((100dvh-200px)/2)]';

  return (
    <div className="grid grid-cols-1 [grid-template-areas:'head'_'bar'_'panels'_'body'] xl:grid-cols-[minmax(0,530fr)_minmax(0,447fr)] xl:grid-rows-[auto_auto_1fr] xl:gap-x-[52px] xl:[grid-template-areas:'head_panels'_'bar_panels'_'body_panels']">
      <div className="[grid-area:head]">
        <PageHead page={page} />
      </div>
      <div className="mt-6 [grid-area:bar]">
        <MethodBar method={e.op.method} path={e.op.path} />
        {e.older.length > 0 && (
          <p className="mt-2.5 text-sm leading-6 text-muted">
            Also at {e.older.map((ref) => <code key={ref} className={`${chip} bg-wash text-fg`}>{ref.split(' ')[1]}</code>)}, its older address.
          </p>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-6 [grid-area:panels] xl:sticky xl:top-[152px] xl:mt-0 xl:max-h-[calc(100dvh-176px)] xl:self-start">
        <RequestPanel title={page.title} code={request} className={panel} />
        {examples.length > 0 && <ResponsePanel examples={examples} className={panel} />}
      </div>
      <div className="min-w-0 [grid-area:body]">
        <Notes md={e.notes.intro} className="mt-8" />
        {e.auth.length > 0 && (
          <Section id={SECTION_IDS.auth} title="Authorization">
            <SecurityLine e={e} />
            <FieldList fields={e.auth} />
          </Section>
        )}
        {(e.query.length > 0 || e.notes.paramNotes) && (
          <Section id={SECTION_IDS.query} title="Query parameters">
            <FieldList fields={e.query} />
            <Notes md={e.notes.paramNotes} className="mt-4" />
          </Section>
        )}
        <Section id={SECTION_IDS.response} title="Response" aside="200 application/json">
          {answer && answer.fields.length > 0 ? (
            <FieldList fields={answer.fields} />
          ) : (
            !e.notes.responseNotes && (
              <p className="mt-4 text-[15px] leading-6 text-text">
                {examples.length ? 'As in the example.' : <>The answer is a <code className={`${chip} bg-wash text-fg`}>{answer?.type ?? 'any'}</code>.</>}
              </p>
            )
          )}
          <Notes md={e.notes.responseNotes} className="mt-4" />
        </Section>
        <Notes md={e.notes.more} className="mt-14" />
        <PrevNext page={page} />
      </div>
    </div>
  );
}
