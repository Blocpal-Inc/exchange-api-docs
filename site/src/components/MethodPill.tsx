/** The small pill before an endpoint's name: GET green, POST blue, PUT amber, DELETE red. */
const TONES: Record<string, { rest: string; active: string }> = {
  GET: { rest: 'bg-get-wash text-get-ink', active: 'bg-get-ink text-bg' },
  POST: { rest: 'bg-post-wash text-post-ink', active: 'bg-post-ink text-bg' },
  PUT: { rest: 'bg-put-wash text-put-ink', active: 'bg-put-ink text-bg' },
  DELETE: { rest: 'bg-del-wash text-del-ink', active: 'bg-del-ink text-bg' },
};

export function MethodPill({ method, active = false, className = '' }: { method: string; active?: boolean; className?: string }) {
  const tone = TONES[method] ?? TONES.POST!;
  return (
    <span
      className={`inline-flex h-[15px] items-center rounded-[4px] px-1 font-sans text-[9px] font-bold uppercase leading-none tracking-[0.02em] ${active ? tone.active : tone.rest} ${className}`}
    >
      {method === 'DELETE' ? 'DEL' : method}
    </span>
  );
}
