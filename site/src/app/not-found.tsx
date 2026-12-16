import Link from 'next/link';
import { docsConfig } from '@/content/source';
import { site } from '@/content/site';
import { Shell } from '@/components/Shell';

/** docs.json's 404 text; its one link, [the introduction](/), as a link. */
export default function NotFound() {
  const { title, description } = docsConfig().errors['404'];
  const parts = description.split(/(\[[^\]]+\]\([^)]+\))/);
  return (
    <Shell tab={site().tabs[0]!.tab} title={title}>
      <div className="max-w-[674px] pt-8">
        <div className="text-sm font-semibold text-primary">404</div>
        <h1 className="mt-2.5 font-display text-4xl font-semibold leading-10 text-fg">{title}</h1>
        <p className="mt-3 text-lg leading-7 text-text">
          {parts.map((p, i) => {
            const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(p);
            return m ? (
              <Link key={i} href={m[2]!} className="font-semibold text-fg underline decoration-primary underline-offset-4">
                {m[1]}
              </Link>
            ) : (
              p
            );
          })}
        </p>
      </div>
    </Shell>
  );
}
