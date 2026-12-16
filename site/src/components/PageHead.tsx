import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { smartQuotes } from '@/content/source';
import { markdownHref, neighbours, type SitePage } from '@/content/site';
import { withBase } from '@/lib/base';
import { CopyPage } from './CopyPage';

/** The group in orange, the title, Copy page beside it (under the description on phones), the description. */
export function PageHead({ page }: { page: SitePage }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 [grid-template-areas:'group_group'_'title_title'_'desc_desc'_'copy_copy'] sm:[grid-template-areas:'group_group'_'title_copy'_'desc_desc']">
      <div className="text-sm font-semibold leading-5 text-primary [grid-area:group]">{page.group}</div>
      <h1 className="mt-2.5 font-display text-[30px] font-semibold leading-10 text-fg [grid-area:title] sm:text-[38px] sm:leading-[44px]">{page.title}</h1>
      <div className="mt-4 [grid-area:copy] sm:mt-[13px]">
        <CopyPage markdown={withBase(markdownHref(page.href))} />
      </div>
      {page.description && <p className="mt-2 text-lg leading-7 text-text [grid-area:desc]">{smartQuotes(page.description)}</p>}
    </div>
  );
}

export function PrevNext({ page }: { page: SitePage }) {
  const { prev, next } = neighbours(page);
  return (
    <nav aria-label="Previous and next pages" className="mt-16 flex items-center justify-between gap-6 text-sm font-semibold text-text">
      {prev ? (
        <Link href={prev.href} className="group flex items-center gap-2 transition-colors duration-150 hover:text-fg">
          <ChevronLeft aria-hidden className="size-4 text-faint transition-transform duration-200 ease-out group-hover:-translate-x-0.5" strokeWidth={2} />
          {prev.title}
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} className="group flex items-center gap-2 text-right transition-colors duration-150 hover:text-fg">
          {next.title}
          <ChevronRight aria-hidden className="size-4 text-faint transition-transform duration-200 ease-out group-hover:translate-x-0.5" strokeWidth={2} />
        </Link>
      )}
    </nav>
  );
}
