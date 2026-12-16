import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { docPage, headingsOf } from '@/content/source';
import { pageAt, site } from '@/content/site';
import { EndpointPage } from '@/components/Endpoint';
import { MdxBody } from '@/components/mdx';
import { PageHead, PrevNext } from '@/components/PageHead';
import { Shell } from '@/components/Shell';
import { Toc } from '@/components/Toc';

export const dynamicParams = false;

type Props = { params: Promise<{ slug?: string[] }> };

const hrefOf = (slug: string[] | undefined) => `/${(slug ?? []).join('/')}`;

export function generateStaticParams() {
  return site().pages.map((p) => ({ slug: p.href === '/' ? [] : p.href.slice(1).split('/') }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pageAt(hrefOf((await params).slug));
  if (!page) return {};
  return { title: page.href === '/' ? { absolute: 'BlocPalX API documentation' } : page.title, description: page.description };
}

export default async function Page({ params }: Props) {
  const page = pageAt(hrefOf((await params).slug));
  if (!page) notFound();

  const doc = docPage(page.name);
  if (doc.openapi) {
    return (
      <Shell tab={page.tab} current={page.href} group={page.group} title={page.title}>
        <EndpointPage page={page} />
      </Shell>
    );
  }
  return (
    <Shell tab={page.tab} current={page.href} group={page.group} title={page.title}>
      <div className="flex gap-[72px] 2xl:gap-[92px]">
        <article className="min-w-0 max-w-[760px] flex-1">
          <PageHead page={page} />
          <div className="prose mt-8">
            <MdxBody body={doc.body} format={doc.format} />
          </div>
          <PrevNext page={page} />
        </article>
        <aside className="scroll-quiet sticky top-[154px] hidden max-h-[calc(100dvh-170px)] w-[240px] shrink-0 self-start overflow-y-auto xl:block">
          <Toc headings={headingsOf(doc.body)} />
        </aside>
      </div>
    </Shell>
  );
}
