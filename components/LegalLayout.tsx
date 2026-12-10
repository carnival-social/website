import type { LegalDocument } from "@/content/legal";

const slug = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Paragraphs that start with "•" are grouped into one bulleted list.
function Body({ paragraphs }: { paragraphs: string[] }) {
  const out: React.ReactNode[] = [];
  let bullets: string[] = [];
  const flush = (key: number) => {
    if (!bullets.length) return;
    out.push(
      <ul key={`ul-${key}`} className="list-disc space-y-2 pl-5 marker:text-primary-light">
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>,
    );
    bullets = [];
  };
  paragraphs.forEach((p, i) => {
    if (p.startsWith("•")) bullets.push(p.replace(/^•\s*/, ""));
    else {
      flush(i);
      out.push(<p key={i}>{p}</p>);
    }
  });
  flush(paragraphs.length);
  return <div className="mt-3 space-y-4 leading-relaxed text-ink-2">{out}</div>;
}

export function LegalLayout({ doc }: { doc: LegalDocument }) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:grid md:grid-cols-[240px_1fr] md:gap-14">
      <aside className="hidden md:block">
        <nav aria-label="Contents" className="sticky top-24">
          <p className="text-xs font-semibold uppercase tracking-widest text-ink-3">Contents</p>
          <ul className="mt-4 space-y-2 border-l border-line">
            {doc.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${slug(s.heading)}`} className="-ml-px block border-l border-transparent py-0.5 pl-4 text-sm text-ink-3 hover:border-primary-light hover:text-ink">
                  {s.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      <article className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{doc.title}</h1>
        <p className="mt-6 leading-relaxed text-ink-2">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.heading} id={slug(s.heading)} className="mt-10 scroll-mt-24">
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            <Body paragraphs={s.paragraphs} />
          </section>
        ))}
      </article>
    </div>
  );
}
